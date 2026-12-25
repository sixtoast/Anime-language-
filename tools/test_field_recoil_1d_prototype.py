import unittest

from field_recoil_1d_prototype import Model, run


class FieldRecoilPrototypeTests(unittest.TestCase):
    def test_zero_coupling_produces_no_body_impulse(self):
        result = run(Model(coupling=0.0))
        self.assertAlmostEqual(result["changes"]["body_momentum"], 0.0, places=12)

    def test_reversing_packet_reverses_body_recoil(self):
        right = run(Model(direction=1))
        left = run(Model(direction=-1))
        self.assertLess(right["changes"]["body_momentum"], 0.0)
        self.assertGreater(left["changes"]["body_momentum"], 0.0)
        self.assertAlmostEqual(abs(right["changes"]["body_momentum"]), abs(left["changes"]["body_momentum"]), places=9)

    def test_body_and_field_momentum_changes_are_opposite(self):
        result = run(Model())
        self.assertLess(abs(result["changes"]["total_momentum_residual"]), 2e-7)
        self.assertLess(result["changes"]["body_momentum"], 0.0)
        self.assertGreater(result["changes"]["field_momentum"], 0.0)

    def test_energy_residual_reduces_under_time_refinement(self):
        coarse = run(Model(dt=0.02))
        fine = run(Model(dt=0.01))
        self.assertLess(abs(fine["changes"]["relative_energy_residual"]), abs(coarse["changes"]["relative_energy_residual"]))

    def test_noncausal_or_unstable_time_step_is_rejected(self):
        with self.assertRaises(ValueError):
            run(Model(dt=0.1))


if __name__ == "__main__":
    unittest.main()
