#!/usr/bin/env python3
"""Dimensionless 1-D field-recoil propulsion benchmark.

A falsifiable research toy model, not a mana parameter set, canon law,
physical prediction, or executable spell. Requires Python 3 and NumPy.
"""
from __future__ import annotations

import argparse
import json
from dataclasses import asdict, dataclass
from typing import Any

import numpy as np


@dataclass(frozen=True)
class Model:
    cells: int = 1024
    dx: float = 0.05
    dt: float = 0.01
    duration: float = 20.0
    wave_speed: float = 1.0
    mass_parameter: float = 0.1
    body_mass: float = 1.0
    coupling: float = 0.2
    coupling_width: float = 0.4
    packet_amplitude: float = 0.5
    packet_width: float = 1.0
    packet_offset: float = 7.0
    direction: int = 1


def _validate(m: Model) -> None:
    if m.cells < 128 or m.dx <= 0 or m.dt <= 0 or m.duration <= 0:
        raise ValueError("Grid size, spacing, time step and duration must be positive")
    if m.wave_speed <= 0 or m.body_mass <= 0 or m.coupling_width <= 0 or m.packet_width <= 0:
        raise ValueError("Wave speed, body mass and widths must be positive")
    if m.mass_parameter < 0 or m.coupling < 0 or m.packet_amplitude < 0:
        raise ValueError("Mass parameter, coupling and amplitude must be non-negative")
    if m.direction not in (-1, 1):
        raise ValueError("direction must be -1 or +1")
    if m.dt * m.wave_speed / m.dx > 0.5:
        raise ValueError("Explicit leapfrog stability guard: require c_M*dt/dx <= 0.5")
    if not np.isclose(m.duration / m.dt, round(m.duration / m.dt), rtol=0, atol=1e-10):
        raise ValueError("duration must be an integer multiple of dt")
    half_length = m.cells * m.dx / 2
    packet_start = -m.direction * m.packet_offset
    packet_end = packet_start + m.direction * m.wave_speed * m.duration
    packet_extent = max(abs(packet_start), abs(packet_end)) + 4 * m.packet_width
    if packet_extent >= half_length:
        raise ValueError("Periodic domain too small to keep packet away from wraparound")


def run(m: Model = Model()) -> dict[str, Any]:
    _validate(m)
    n, dx = m.cells, m.dx
    length = n * dx
    x = (np.arange(n) - n // 2) * dx
    c2, mu2, mass, coupling = m.wave_speed**2, m.mass_parameter**2, m.body_mass, m.coupling

    def periodic(z: np.ndarray) -> np.ndarray:
        return (z + length / 2) % length - length / 2

    def grad_central(a: np.ndarray) -> np.ndarray:
        return (np.roll(a, -1) - np.roll(a, 1)) / (2 * dx)

    def grad_forward(a: np.ndarray) -> np.ndarray:
        return (np.roll(a, -1) - a) / dx

    def laplacian(a: np.ndarray) -> np.ndarray:
        return (np.roll(a, -1) - 2 * a + np.roll(a, 1)) / dx**2

    def window(z: np.ndarray) -> np.ndarray:
        z = periodic(z)
        w = m.coupling_width
        return np.exp(-0.5 * (z / w) ** 2) / (np.sqrt(2 * np.pi) * w)

    def window_derivative(z: np.ndarray) -> np.ndarray:
        z = periodic(z)
        w = m.coupling_width
        return -z / w**2 * window(z)

    packet_centre = -m.direction * m.packet_offset
    phi = m.packet_amplitude * np.exp(-0.5 * ((x - packet_centre) / m.packet_width) ** 2)
    pi = -m.direction * m.wave_speed * grad_central(phi)
    body_x, body_p = 0.0, 0.0

    def field_acceleration(field: np.ndarray, body_position: float) -> np.ndarray:
        return c2 * laplacian(field) - mu2 * field - coupling * window(x - body_position)

    def body_force(field: np.ndarray, body_position: float) -> float:
        return float(coupling * np.sum(window_derivative(x - body_position) * field) * dx)

    def diagnostics() -> dict[str, float]:
        dphi = grad_central(phi)
        field_energy = float(np.sum(
            0.5 * pi**2 + 0.5 * c2 * grad_forward(phi)**2 + 0.5 * mu2 * phi**2
        ) * dx)
        interaction_energy = float(coupling * np.sum(window(x - body_x) * phi) * dx)
        body_energy = float(body_p**2 / (2 * mass))
        # For (+---), P^x = integral T^(0x) dx = -integral pi*d_x(phi) dx.
        field_momentum = float(-np.sum(pi * dphi) * dx)
        return {
            "field_energy": field_energy,
            "interaction_energy": interaction_energy,
            "body_kinetic_energy": body_energy,
            "total_energy": field_energy + interaction_energy + body_energy,
            "field_momentum": field_momentum,
            "body_momentum": body_p,
            "total_momentum": field_momentum + body_p,
        }

    initial = diagnostics()
    trajectory = [{"time": 0.0, "body_position": body_x, "body_momentum": body_p}]
    steps = round(m.duration / m.dt)
    sample_every = max(1, round(1.0 / m.dt))
    for step in range(steps):
        pi += 0.5 * m.dt * field_acceleration(phi, body_x)
        body_p += 0.5 * m.dt * body_force(phi, body_x)
        phi += m.dt * pi
        body_x += m.dt * body_p / mass
        pi += 0.5 * m.dt * field_acceleration(phi, body_x)
        body_p += 0.5 * m.dt * body_force(phi, body_x)
        if (step + 1) % sample_every == 0 or step + 1 == steps:
            trajectory.append({
                "time": (step + 1) * m.dt,
                "body_position": body_x,
                "body_momentum": body_p,
                "body_force": body_force(phi, body_x),
            })

    final = diagnostics()
    energy_residual = final["total_energy"] - initial["total_energy"]
    momentum_residual = final["total_momentum"] - initial["total_momentum"]
    return {
        "model": asdict(m),
        "units": "dimensionless; no conversion to SI or mana units",
        "initial": initial,
        "final": final,
        "trajectory": trajectory,
        "changes": {
            "body_position": body_x,
            "body_momentum": body_p - initial["body_momentum"],
            "field_momentum": final["field_momentum"] - initial["field_momentum"],
            "total_energy_residual": energy_residual,
            "relative_energy_residual": energy_residual / max(abs(initial["total_energy"]), 1e-30),
            "total_momentum_residual": momentum_residual,
        },
        "interpretation": {
            "recoil_direction": "body impulse is opposite the initial packet direction"
                if body_p * m.direction < 0 else "no accepted directional recoil",
            "momentum_balance": "diagnostic only; residual must converge under refinement",
            "physical_status": "dimensionless toy-model result; not a mana prediction or validation",
        },
    }


def convergence_suite() -> dict[str, Any]:
    rows = []
    for dx in (0.1, 0.05, 0.025):
        model = Model(cells=round(51.2 / dx), dx=dx, dt=0.2 * dx, duration=20.0)
        result = run(model)
        rows.append({
            "dx": dx,
            "dt": model.dt,
            "body_momentum_change": result["changes"]["body_momentum"],
            "field_momentum_change": result["changes"]["field_momentum"],
            "momentum_residual": result["changes"]["total_momentum_residual"],
            "relative_energy_residual": result["changes"]["relative_energy_residual"],
            "body_position_change": result["changes"]["body_position"],
        })
    long_model = Model(cells=2048, dx=0.05, dt=0.01, duration=40.0)
    long_result = run(long_model)
    samples = {round(item["time"]): item for item in long_result["trajectory"]}
    long_run = {
        "body_momentum_t10": samples[10]["body_momentum"],
        "body_momentum_t20": samples[20]["body_momentum"],
        "body_momentum_t40": samples[40]["body_momentum"],
        "body_position_t10": samples[10]["body_position"],
        "body_position_t20": samples[20]["body_position"],
        "body_position_t40": samples[40]["body_position"],
        "relative_energy_residual": long_result["changes"]["relative_energy_residual"],
        "total_momentum_residual": long_result["changes"]["total_momentum_residual"],
        "finding": "body momentum reverses sign during extended coupled evolution; short-run recoil is transient, not a settled propulsion stroke",
    }
    return {
        "purpose": "spatial refinement with fixed CFL ratio and fixed dimensionless physical setup",
        "results": rows,
        "long_run_diagnostic": long_run,
        "status": "diagnostic only; no mana parameters or SI conversion",
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--convergence", action="store_true", help="run the dx refinement suite")
    parser.add_argument("--direction", type=int, choices=(-1, 1), default=1)
    parser.add_argument("--dx", type=float, default=0.05)
    parser.add_argument("--dt", type=float, default=0.01)
    parser.add_argument("--duration", type=float, default=20.0)
    parser.add_argument("--output", choices=("json", "pretty"), default="pretty")
    args = parser.parse_args()
    result = convergence_suite() if args.convergence else run(
        Model(dx=args.dx, cells=round(51.2 / args.dx), dt=args.dt,
              duration=args.duration, direction=args.direction)
    )
    print(json.dumps(result, indent=2 if args.output == "pretty" else None, sort_keys=True))


if __name__ == "__main__":
    main()
