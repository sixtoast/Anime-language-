import unittest

from spatial_thermal_reference import Model, run


class SpatialThermalReferenceTests(unittest.TestCase):
    def test_local_patch_energy_conservation(self):
        result = run(Model(nx=20, ny=20, nz=4, dt_s=0.1), "local")
        residual = result["result"]["energy_residual_j_full_system"]
        self.assertLess(abs(residual), 1e-3)
        self.assertAlmostEqual(result["result"]["supplied_energy_j_full_system"], 600.0, places=8)

    def test_local_patch_reveals_hot_spot_hidden_by_volume_mean(self):
        result = run(Model(nx=20, ny=20, nz=4, dt_s=0.1), "local")["result"]
        self.assertGreater(result["target_peak_k"], 305.0)
        self.assertLess(result["target_final_volume_mean_k"], 305.0)

    def test_uniform_heating_is_not_equivalent_to_local_patch(self):
        model = Model(nx=20, ny=20, nz=4, dt_s=0.1)
        local = run(model, "local")["result"]["target_peak_k"]
        uniform = run(model, "uniform")["result"]["target_peak_k"]
        self.assertGreater(local, uniform)

    def test_time_step_refinement_is_stable_on_medium_mesh(self):
        coarse_dt = run(Model(nx=20, ny=20, nz=4, dt_s=0.1), "local")["result"]["target_peak_k"]
        fine_dt = run(Model(nx=20, ny=20, nz=4, dt_s=0.05), "local")["result"]["target_peak_k"]
        self.assertLess(abs(coarse_dt - fine_dt), 0.01)

    def test_finite_reservoir_warms_and_is_not_fixed_temperature(self):
        result = run(Model(nx=20, ny=20, nz=4, dt_s=0.1), "local")["result"]
        self.assertGreater(result["reservoir_final_k"], 300.0)


if __name__ == "__main__":
    unittest.main()
