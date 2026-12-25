import unittest

from field_recoil_open_1d import Model, run


class OpenFieldRecoilTests(unittest.TestCase):
    def test_zero_coupling_produces_no_body_impulse(self):
        result = run(Model(coupling=0.0))
        self.assertAlmostEqual(result["changes"]["body_momentum"], 0.0, places=12)

    def test_reversing_packet_reverses_body_response(self):
        right = run(Model(direction=1))
        left = run(Model(direction=-1))
        self.assertGreater(right["changes"]["body_momentum"], 0.0)
        self.assertLess(left["changes"]["body_momentum"], 0.0)
        self.assertAlmostEqual(
            abs(right["changes"]["body_momentum"]),
            abs(left["changes"]["body_momentum"]),
            places=8,
        )

    def test_energy_and_momentum_absorber_ledgers_close_within_tolerance(self):
        result = run(Model())
        self.assertLess(abs(result["changes"]["energy_ledger_residual"]), 1e-4)
        self.assertLess(abs(result["changes"]["momentum_ledger_residual"]), 1e-4)

    def test_ledger_residuals_reduce_under_grid_refinement(self):
        coarse = run(Model(cells=800, dx=0.2, dt=0.04))
        fine = run(Model(cells=1600, dx=0.1, dt=0.02))
        self.assertLess(
            abs(fine["changes"]["energy_ledger_residual"]),
            abs(coarse["changes"]["energy_ledger_residual"]),
        )
        self.assertLess(
            abs(fine["changes"]["momentum_ledger_residual"]),
            abs(coarse["changes"]["momentum_ledger_residual"]),
        )

    def test_sponge_suppresses_field_at_outer_computational_edge(self):
        result = run(Model())
        self.assertLess(result["changes"]["edge_field_max"], 1e-12)

    def test_absorber_placement_sensitivity_is_exposed(self):
        early = run(Model(sponge_start=25.0))
        late = run(Model(sponge_start=35.0))
        self.assertGreater(
            abs(early["final"]["body_momentum"] - late["final"]["body_momentum"]),
            5e-4,
        )

    def test_unstable_spectral_time_step_is_rejected(self):
        with self.assertRaises(ValueError):
            run(Model(dt=0.03))


if __name__ == "__main__":
    unittest.main()
