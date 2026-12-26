import unittest
from field_recoil_sbp_sat_1d import Model, run, sbp_identity_residual

class SBPSATFieldRecoilTests(unittest.TestCase):
    def test_diagonal_norm_sbp_identity(self):
        self.assertEqual(sbp_identity_residual(65,0.125),0.0)
    def test_zero_coupling_has_no_body_motion(self):
        r=run(Model(cells=401,dx=.1,dt=.02,duration=2.0,coupling=0.0))
        self.assertEqual(r["changes"]["body_momentum"],0.0)
        self.assertEqual(r["changes"]["body_position"],0.0)
    def test_reversing_packet_reverses_body_response(self):
        f=run(Model(cells=801,dx=.1,dt=.02,duration=8.0,direction=1))
        b=run(Model(cells=801,dx=.1,dt=.02,duration=8.0,direction=-1))
        pf=f["changes"]["body_momentum"]; pb=b["changes"]["body_momentum"]
        self.assertGreater(abs(pf),1e-7)
        self.assertAlmostEqual(pf,-pb,delta=2e-8)
    def test_outgoing_sat_does_not_inject_free_field_energy(self):
        r=run(Model(cells=801,dx=.1,dt=.02,duration=8.0,coupling=0.0))
        self.assertLessEqual(r["final"]["total_energy"],r["initial"]["total_energy"]+1e-8)

if __name__=="__main__": unittest.main()
