#!/usr/bin/env python3
"""Reproducible 3-D finite-volume thermal reference model for Phase 8DU.

The plate is modelled as one quarter-domain using symmetry about the two
mid-planes. A finite, lumped water reservoir is coupled to every exposed
plate face through a uniform Robin conductance. The heater is a constant
inward flux on a centred 10 mm x 10 mm patch on the upper face; the quarter
model therefore applies 2.5 W over the corresponding 5 mm x 5 mm patch.

This is an engineering screening model, not an experimentally validated
apparatus or a magical coupling law. Requires Python 3, NumPy and SciPy.
"""
from __future__ import annotations

import argparse
import json
from dataclasses import asdict, dataclass
from typing import Any

import numpy as np
from scipy import sparse
from scipy.sparse.linalg import splu


@dataclass(frozen=True)
class Model:
    nx: int = 40
    ny: int = 40
    nz: int = 10
    dt_s: float = 0.05
    duration_s: float = 60.0
    k_w_mk: float = 152.0
    cp_j_kgk: float = 879.0
    rho_kg_m3: float = 2710.0
    h_w_m2k: float = 403.2258064516129
    water_mass_kg: float = 0.25
    water_cp_j_kgk: float = 4180.8
    initial_target_k: float = 300.0
    initial_reservoir_k: float = 300.0
    patch_side_m: float = 0.005
    quarter_power_w: float = 2.5


def _assemble(model: Model):
    lx = ly = 0.025
    lz = 0.006
    nx, ny, nz = model.nx, model.ny, model.nz
    dx, dy, dz = lx / nx, ly / ny, lz / nz
    n = nx * ny * nz
    cell_volume = dx * dy * dz
    cell_capacity = model.rho_kg_m3 * model.cp_j_kgk * cell_volume
    reservoir_capacity = model.water_mass_kg * model.water_cp_j_kgk

    def idx(i: int, j: int, k: int) -> int:
        return (k * ny + j) * nx + i

    rows: list[int] = []
    cols: list[int] = []
    vals: list[float] = []
    diagonal = np.zeros(n, dtype=float)
    boundary_faces: list[tuple[int, float, str]] = []
    neighbours = (
        (-1, 0, 0, "x"), (1, 0, 0, "x"),
        (0, -1, 0, "y"), (0, 1, 0, "y"),
        (0, 0, -1, "z"), (0, 0, 1, "z"),
    )

    for k in range(nz):
        for j in range(ny):
            for i in range(nx):
                p = idx(i, j, k)
                for di, dj, dk, axis in neighbours:
                    ii, jj, kk = i + di, j + dj, k + dk
                    if axis == "x":
                        area, distance = dy * dz, dx
                    elif axis == "y":
                        area, distance = dx * dz, dy
                    else:
                        area, distance = dx * dy, dz
                    if 0 <= ii < nx and 0 <= jj < ny and 0 <= kk < nz:
                        q = idx(ii, jj, kk)
                        conductance = model.k_w_mk * area / distance
                        diagonal[p] += conductance
                        rows.append(p)
                        cols.append(q)
                        vals.append(-conductance)
                    else:
                        # Negative x/y faces are symmetry planes (zero flux).
                        if (axis == "x" and di < 0) or (axis == "y" and dj < 0):
                            continue
                        conductance = model.h_w_m2k * area
                        diagonal[p] += conductance
                        boundary_faces.append((p, conductance, axis))

    rows.extend(range(n))
    cols.extend(range(n))
    vals.extend(diagonal.tolist())
    for p, conductance, _axis in boundary_faces:
        rows.extend((p, n))
        cols.extend((n, p))
        vals.extend((-conductance, -conductance))
    rows.append(n)
    cols.append(n)
    vals.append(sum(item[1] for item in boundary_faces))

    stiffness = sparse.coo_matrix((vals, (rows, cols)), shape=(n + 1, n + 1)).tocsc()
    capacities = np.r_[np.full(n, cell_capacity), reservoir_capacity]
    system = sparse.diags(capacities / model.dt_s, format="csc") + stiffness
    factor = splu(system)
    return factor, capacities, boundary_faces, (nx, ny, nz), (dx, dy, dz), cell_capacity, reservoir_capacity


def run(model: Model = Model(), heater: str = "local") -> dict[str, Any]:
    if model.nx < 4 or model.ny < 4 or model.nz < 2:
        raise ValueError("Mesh is too coarse for this reference model")
    if model.dt_s <= 0 or model.duration_s <= 0 or model.h_w_m2k < 0:
        raise ValueError("Time and conductance parameters must be positive/non-negative")
    if heater not in {"local", "uniform"}:
        raise ValueError("heater must be 'local' or 'uniform'")
    steps_float = model.duration_s / model.dt_s
    steps = round(steps_float)
    if not np.isclose(steps, steps_float, rtol=0, atol=1e-10):
        raise ValueError("duration_s must be an integer multiple of dt_s")

    factor, capacities, boundary_faces, shape, spacing, cell_capacity, reservoir_capacity = _assemble(model)
    nx, ny, nz = shape
    dx, dy, dz = spacing
    n = nx * ny * nz
    temperature = np.r_[
        np.full(n, model.initial_target_k), model.initial_reservoir_k
    ].astype(float)
    source = np.zeros(n, dtype=float)

    if heater == "local":
        patch = model.patch_side_m
        patch_area = patch * patch
        flux = model.quarter_power_w / patch_area
        applied_area = 0.0
        for j in range(ny):
            y0, y1 = j * dy, (j + 1) * dy
            overlap_y = max(0.0, min(y1, patch) - max(y0, 0.0))
            for i in range(nx):
                x0, x1 = i * dx, (i + 1) * dx
                overlap_x = max(0.0, min(x1, patch) - max(x0, 0.0))
                area = overlap_x * overlap_y
                if area:
                    top_cell = (nz - 1) * ny * nx + j * nx + i
                    source[top_cell] += flux * area
                    applied_area += area
        if not np.isclose(applied_area, patch_area, rtol=0, atol=1e-12):
            raise RuntimeError("Mesh does not exactly cover the heater patch")
    else:
        total_area = 0.0
        for _p, _conductance, axis in boundary_faces:
            area = dy * dz if axis == "x" else dx * dz if axis == "y" else dx * dy
            total_area += area
        flux = model.quarter_power_w / total_area
        for p, _conductance, axis in boundary_faces:
            area = dy * dz if axis == "x" else dx * dz if axis == "y" else dx * dy
            source[p] += flux * area

    peak = float(np.max(temperature[:n]))
    peak_time = 0.0
    checkpoints = {max(0, round(t / model.dt_s) - 1): t for t in (1, 5, 10, 30, model.duration_s)}
    history: list[dict[str, float]] = []
    for step in range(steps):
        rhs = capacities / model.dt_s * temperature
        rhs[:n] += source
        temperature = factor.solve(rhs)
        local_max = float(np.max(temperature[:n]))
        if local_max > peak:
            peak = local_max
            peak_time = (step + 1) * model.dt_s
        if step in checkpoints:
            history.append({
                "time_s": (step + 1) * model.dt_s,
                "target_min_k": float(np.min(temperature[:n])),
                "target_max_k": local_max,
                "reservoir_k": float(temperature[n]),
            })

    target_energy_j = float(np.sum(temperature[:n] - model.initial_target_k) * cell_capacity)
    reservoir_energy_j = float((temperature[n] - model.initial_reservoir_k) * reservoir_capacity)
    supplied_energy_j = model.quarter_power_w * model.duration_s
    energy_residual_j = target_energy_j + reservoir_energy_j - supplied_energy_j
    target_mean_k = model.initial_target_k + target_energy_j / (cell_capacity * n)
    full_plate_area = 2 * (0.05 * 0.05 + 0.05 * 0.006 + 0.05 * 0.006)
    full_plate_volume = 0.05 * 0.05 * 0.006

    return {
        "model": asdict(model),
        "heater_profile": heater,
        "mesh": {
            "quarter_cells": [nx, ny, nz],
            "quarter_cell_count": n,
            "spacing_m": [dx, dy, dz],
        },
        "derived": {
            "full_plate_volume_m3": full_plate_volume,
            "full_plate_surface_area_m2": full_plate_area,
            "full_plate_mass_kg": model.rho_kg_m3 * full_plate_volume,
            "full_plate_heat_capacity_j_k": model.rho_kg_m3 * full_plate_volume * model.cp_j_kgk,
            "full_target_reservoir_conductance_w_k": model.h_w_m2k * full_plate_area,
            "full_water_heat_capacity_j_k": 4 * reservoir_capacity,
        },
        "result": {
            "target_peak_k": peak,
            "peak_time_s": peak_time,
            "target_final_min_k": float(np.min(temperature[:n])),
            "target_final_max_k": float(np.max(temperature[:n])),
            "target_final_volume_mean_k": target_mean_k,
            "reservoir_final_k": float(temperature[n]),
            "supplied_energy_j_full_system": 4 * supplied_energy_j,
            "target_energy_change_j_full_system": 4 * target_energy_j,
            "reservoir_energy_change_j_full_system": 4 * reservoir_energy_j,
            "energy_residual_j_full_system": 4 * energy_residual_j,
            "frem_peak_result": "FAIL" if peak >= 305.0 else "MODEL_PASS_NOT_VALIDATION",
        },
        "history": history,
        "limitations": [
            "Constant isotropic properties; no temperature-dependent property iteration.",
            "Uniform Robin coefficient on all exposed faces; h is provisional, not measured.",
            "Lumped finite reservoir with no plant, mixing, stratification or reservoir spatial field.",
            "Sharp-edged constant-flux heater patch; actual heater/contact profile is unknown.",
            "No radiation, support conduction, contact resistance, surface coating or external losses.",
            "Model predictions are not physical measurements and do not validate a magical coupling.",
            "Mesh trend is reported, but a formal discretisation-error bound is not established.",
        ],
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--mesh", choices=("coarse", "medium", "fine"), default="fine")
    parser.add_argument("--dt", type=float, default=0.05)
    parser.add_argument("--heater", choices=("local", "uniform"), default="local")
    parser.add_argument("--property-set", choices=("A", "B"), default="A")
    args = parser.parse_args()
    meshes = {
        "coarse": (10, 10, 2),
        "medium": (20, 20, 4),
        "fine": (40, 40, 10),
    }
    properties = {"A": (152.0, 879.0), "B": (155.3, 953.9)}
    nx, ny, nz = meshes[args.mesh]
    k, cp = properties[args.property_set]
    model = Model(nx=nx, ny=ny, nz=nz, dt_s=args.dt, k_w_mk=k, cp_j_kgk=cp)
    print(json.dumps(run(model, args.heater), indent=2))


if __name__ == "__main__":
    main()
