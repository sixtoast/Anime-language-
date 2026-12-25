#!/usr/bin/env python3
"""Dimensionless 1-D spectral field/body recoil with an explicit sponge ledger.

Research benchmark only. The sponge-terminated periodic spectral box approximates
an open domain; the sponge is an explicit absorber account, not physical mana.
"""
from __future__ import annotations

import argparse
import json
from dataclasses import asdict, dataclass
from typing import Any

import numpy as np


@dataclass(frozen=True)
class Model:
    cells: int = 1600
    dx: float = 0.1
    dt: float = 0.02
    duration: float = 60.0
    wave_speed: float = 1.0
    mass_parameter: float = 0.1
    body_mass: float = 1.0
    coupling: float = 0.2
    coupling_width: float = 0.4
    packet_amplitude: float = 0.5
    packet_width: float = 1.0
    packet_offset: float = 7.0
    direction: int = 1
    profile: str = "gaussian"
    sponge_start: float = 30.0
    sponge_width: float = 20.0
    sponge_strength: float = 1.5


def _validate(m: Model) -> None:
    if m.cells < 256 or m.dx <= 0 or m.dt <= 0 or m.duration <= 0:
        raise ValueError("Grid size, spacing, time step and duration must be positive")
    if min(m.wave_speed, m.body_mass, m.coupling_width, m.packet_width,
           m.sponge_width, m.sponge_strength) <= 0:
        raise ValueError("Speeds, masses, widths and sponge strength must be positive")
    if m.mass_parameter < 0 or m.coupling < 0 or m.packet_amplitude < 0:
        raise ValueError("Mass parameter, coupling and amplitude must be non-negative")
    if m.direction not in (-1, 1):
        raise ValueError("direction must be -1 or +1")
    if m.profile not in {"gaussian", "derivative", "two_lobe", "skew", "chirp"}:
        raise ValueError("unsupported packet profile")
    if m.wave_speed * m.dt / m.dx > 0.25:
        raise ValueError("RK4 spectral stability guard: require c_M*dt/dx <= 0.25")
    if not np.isclose(m.duration / m.dt, round(m.duration / m.dt), rtol=0, atol=1e-9):
        raise ValueError("duration must be an integer multiple of dt")
    half = m.cells * m.dx / 2
    if m.sponge_start <= m.packet_offset + 4*m.packet_width:
        raise ValueError("initial packet must begin inside the undamped interior")
    if m.sponge_start <= 4*m.coupling_width:
        raise ValueError("sponge must remain separated from the body interaction region")
    if m.sponge_start + m.sponge_width >= half - 4*m.dx:
        raise ValueError("sponge must end before the computational boundary")


def run(m: Model = Model()) -> dict[str, Any]:
    _validate(m)
    x = (np.arange(m.cells) - m.cells // 2) * m.dx
    k = 2 * np.pi * np.fft.fftfreq(m.cells, d=m.dx)

    def derivative(a: np.ndarray, order: int = 1) -> np.ndarray:
        return np.fft.ifft((1j*k)**order * np.fft.fft(a)).real

    z = (x + m.direction*m.packet_offset) / m.packet_width
    if m.profile == "gaussian":
        phi = m.packet_amplitude * np.exp(-0.5*z*z)
    elif m.profile == "derivative":
        phi = m.packet_amplitude * z * np.exp(-0.5*z*z)
    elif m.profile == "two_lobe":
        phi = m.packet_amplitude * (
            np.exp(-0.5*((z+1.2)/0.55)**2)
            - 0.7*np.exp(-0.5*((z-1.0)/0.8)**2)
        )
    elif m.profile == "skew":
        phi = m.packet_amplitude * np.exp(-0.5*z*z) * (1 + 0.35*z)
    else:
        phi = m.packet_amplitude * np.exp(-0.5*z*z) * np.cos(2*z)
    pi = -m.direction*m.wave_speed*derivative(phi)

    ramp = np.clip((np.abs(x)-m.sponge_start)/m.sponge_width, 0.0, 1.0)
    eta = m.sponge_strength * ramp*ramp*(3.0-2.0*ramp)

    def window(position: float) -> np.ndarray:
        q = (x-position)/m.coupling_width
        return np.exp(-0.5*q*q)/(np.sqrt(2*np.pi)*m.coupling_width)

    def body_force(field: np.ndarray, position: float) -> float:
        return float(m.coupling*np.sum(derivative(window(position))*field)*m.dx)

    position = 0.0
    momentum = 0.0

    def rhs(state: tuple[np.ndarray, np.ndarray, float, float]):
        field, conjugate, body_x, body_p = state
        return (
            conjugate,
            m.wave_speed**2*derivative(field, 2)
            - m.mass_parameter**2*field
            - m.coupling*window(body_x)
            - eta*conjugate,
            body_p/m.body_mass,
            body_force(field, body_x),
        )

    state = (phi, pi, position, momentum)

    def diagnostics(state):
        field, conjugate, body_x, body_p = state
        grad = derivative(field)
        field_energy = float(np.sum(
            0.5*conjugate**2
            + 0.5*m.wave_speed**2*grad**2
            + 0.5*m.mass_parameter**2*field**2
        )*m.dx)
        interaction = float(m.coupling*np.sum(window(body_x)*field)*m.dx)
        field_momentum = float(-np.sum(conjugate*grad)*m.dx)
        body_energy = body_p**2/(2*m.body_mass)
        return {
            "field_energy": field_energy,
            "interaction_energy": interaction,
            "body_kinetic_energy": body_energy,
            "total_energy": field_energy+interaction+body_energy,
            "field_momentum": field_momentum,
            "body_momentum": body_p,
            "total_momentum": field_momentum+body_p,
        }

    initial = diagnostics(state)
    absorber_energy = 0.0
    absorber_momentum = 0.0
    trajectory = []
    steps = round(m.duration/m.dt)
    sample_every = max(1, round(1.0/m.dt))

    for step in range(steps):
        k1 = rhs(state)
        s2 = (state[0]+0.5*m.dt*k1[0], state[1]+0.5*m.dt*k1[1],
              state[2]+0.5*m.dt*k1[2], state[3]+0.5*m.dt*k1[3])
        k2 = rhs(s2)
        s3 = (state[0]+0.5*m.dt*k2[0], state[1]+0.5*m.dt*k2[1],
              state[2]+0.5*m.dt*k2[2], state[3]+0.5*m.dt*k2[3])
        k3 = rhs(s3)
        s4 = (state[0]+m.dt*k3[0], state[1]+m.dt*k3[1],
              state[2]+m.dt*k3[2], state[3]+m.dt*k3[3])
        k4 = rhs(s4)
        new_state = tuple(state[j] + m.dt*(
            k1[j]+2*k2[j]+2*k3[j]+k4[j]
        )/6 for j in range(4))

        mid_pi = 0.5*(state[1]+new_state[1])
        mid_phi = 0.5*(state[0]+new_state[0])
        absorber_energy += m.dt*float(np.sum(eta*mid_pi**2)*m.dx)
        absorber_momentum += m.dt*float(
            -np.sum(eta*mid_pi*derivative(mid_phi))*m.dx
        )
        state = new_state
        if (step+1) % sample_every == 0 or step+1 == steps:
            d = diagnostics(state)
            trajectory.append({
                "time": (step+1)*m.dt,
                "body_position": state[2],
                "body_momentum": state[3],
                "field_momentum": d["field_momentum"],
            })

    final = diagnostics(state)
    edge = np.abs(x) >= (m.cells*m.dx/2 - 4*m.dx)
    edge_field_max = float(np.max(np.abs(state[0][edge])))
    energy_residual = final["total_energy"]-initial["total_energy"]+absorber_energy
    momentum_residual = final["total_momentum"]-initial["total_momentum"]+absorber_momentum
    near = np.abs(x-state[2]) <= 4*m.coupling_width
    grad = derivative(state[0])
    density = (0.5*state[1]**2 + 0.5*m.wave_speed**2*grad**2
               + 0.5*m.mass_parameter**2*state[0]**2)
    return {
        "model": asdict(m),
        "units": "dimensionless; no SI or mana conversion",
        "initial": initial,
        "final": final,
        "absorber": {
            "energy_received": absorber_energy,
            "momentum_received": absorber_momentum,
            "role": "explicit numerical absorber ledger; not a physical mana sink",
        },
        "changes": {
            "body_position": state[2],
            "body_momentum": state[3]-initial["body_momentum"],
            "field_momentum": final["field_momentum"]-initial["field_momentum"],
            "energy_ledger_residual": energy_residual,
            "momentum_ledger_residual": momentum_residual,
            "relative_energy_ledger_residual": energy_residual/max(abs(initial["total_energy"]),1e-30),
            "edge_field_max": edge_field_max,
            "near_field_energy_at_end": float(np.sum(density[near])*m.dx),
            "far_field_energy_at_end": float(np.sum(density[~near])*m.dx),
        },
        "trajectory": trajectory,
        "interpretation": {
            "physical_status": "dimensionless toy model only; no mana validation",
            "boundary_status": "sponge-terminated spectral box; wraparound is a numerical risk checked by edge and absorber diagnostics",
            "propulsion_status": "not accepted unless body momentum remains directed after the outgoing packet is absorbed and residual near-field exchange is bounded",
        },
    }


def profile_suite() -> dict[str, Any]:
    rows = []
    for profile in ("gaussian", "derivative", "two_lobe", "skew", "chirp"):
        result = run(Model(profile=profile))
        rows.append({
            "profile": profile,
            "body_momentum_at_end": result["final"]["body_momentum"],
            "body_displacement": result["changes"]["body_position"],
            "absorber_momentum": result["absorber"]["momentum_received"],
            "momentum_ledger_residual": result["changes"]["momentum_ledger_residual"],
        })
    return {"purpose": "initial-profile sensitivity; not an optimisation or propulsion claim",
            "results": rows}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--profiles", action="store_true")
    parser.add_argument("--dx", type=float, default=0.1)
    parser.add_argument("--dt", type=float, default=0.02)
    parser.add_argument("--duration", type=float, default=60.0)
    parser.add_argument("--direction", type=int, choices=(-1,1), default=1)
    parser.add_argument("--profile", choices=("gaussian","derivative","two_lobe","skew","chirp"), default="gaussian")
    args = parser.parse_args()
    result = profile_suite() if args.profiles else run(Model(
        cells=round(160/args.dx), dx=args.dx, dt=args.dt, duration=args.duration,
        direction=args.direction, profile=args.profile
    ))
    print(json.dumps(result, indent=2, sort_keys=True))


if __name__ == "__main__":
    main()
