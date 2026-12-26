import unittest
from field_recoil_sbp_sat_1d import Model, run, sbp_identity_residual

class SBPSATFieldRecoilTests(unittest.TestCase):
    def test_diagonal_norm_sbp_identity(self):
        self.assertEqual(sbp_identity_residual(65,.125),0.0)
    def test_zero_coupling_has_no_body_motion(self):
        r=run(Model(cells=401,dx=.1,dt=.02,duration=2.,coupling=0.))
        self.assertEqual(r["changes"]["body_momentum"],0.); self.assertEqual(r["changes"]["body_position"],0.)
    def test_reversing_packet_reverses_body_response(self):
        f=run(Model(cells=801,dx=.1,dt=.02,duration=8.,direction=1))
        b=run(Model(cells=801,dx=.1,dt=.02,duration=8.,direction=-1))
        self.assertGreater(abs(f["changes"]["body_momentum"]),1e-7)
        self.assertAlmostEqual(f["changes"]["body_momentum"],-b["changes"]["body_momentum"],delta=2e-8)
    def test_outgoing_sat_does_not_inject_free_field_energy(self):
        r=run(Model(cells=801,dx=.1,dt=.02,duration=8.,coupling=0.))
        self.assertLessEqual(r["final"]["total_energy"],r["initial"]["total_energy"]+1e-8)
    def test_energy_ledger_closes_rk4_tolerance(self):
        r=run(Model(cells=401,dx=.1,dt=.01,duration=1.))
        self.assertLess(abs(r["energy_ledger"]["closure_residual"]),2e-8)
    def test_momentum_ledger_closes_with_discrete_residuals(self):
        r=run(Model(cells=801,dx=.1,dt=.02,duration=8.))
        self.assertLess(abs(r["momentum_ledger"]["closure_residual"]),2e-9)
    def test_q_derivative_phi_constraint_is_preserved(self):
        r=run(Model(cells=401,dx=.1,dt=.01,duration=1.))
        self.assertLess(r["final"]["q_minus_Dphi_l2"],1e-11)
    def test_energy_ledger_separates_boundary_and_sat_work(self):
        r=run(Model(cells=401,dx=.1,dt=.01,duration=1.))
        e=r["energy_ledger"]; self.assertLessEqual(e["sat_work_integral"],1e-12)
    def test_energy_and_momentum_residuals_reduce_with_time_refinement(self):
        coarse=run(Model(cells=801,dx=.1,dt=.02,duration=8.))
        fine=run(Model(cells=801,dx=.1,dt=.01,duration=8.))
        self.assertLess(abs(fine["energy_ledger"]["closure_residual"]),abs(coarse["energy_ledger"]["closure_residual"])/20)
        self.assertLess(abs(fine["momentum_ledger"]["closure_residual"]),abs(coarse["momentum_ledger"]["closure_residual"])/20)

if __name__=="__main__": unittest.main()
