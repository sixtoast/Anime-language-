#!/usr/bin/env python3
"""Dimensionless local SBP-SAT 1-D field/body recoil benchmark; not mana validation."""
from __future__ import annotations
import argparse, json
from dataclasses import asdict, dataclass
from typing import Any
import numpy as np

@dataclass(frozen=True)
class Model:
    cells:int=1601; dx:float=0.1; dt:float=0.02; duration:float=30.0
    wave_speed:float=1.0; mass_parameter:float=0.1; body_mass:float=1.0
    coupling:float=0.2; coupling_width:float=0.4; packet_amplitude:float=0.5
    packet_width:float=1.0; packet_offset:float=7.0; direction:int=1
    sat_strength:float=0.5

def _validate(m:Model)->None:
    if m.cells<33 or m.cells%2==0 or min(m.dx,m.dt,m.duration,m.wave_speed,m.body_mass,m.coupling_width,m.packet_width)<=0:
        raise ValueError("Use an odd grid with at least 33 points and positive scales")
    if min(m.mass_parameter,m.coupling,m.packet_amplitude)<0 or m.sat_strength<=0:
        raise ValueError("Mass, coupling and amplitude must be non-negative; SAT strength positive")
    if m.direction not in (-1,1): raise ValueError("direction must be -1 or +1")
    if m.wave_speed*m.dt/m.dx>0.25: raise ValueError("Require c*dt/dx <= 0.25 for RK4 guard")
    if not np.isclose(m.duration/m.dt,round(m.duration/m.dt),rtol=0,atol=1e-9):
        raise ValueError("duration must be an integer multiple of dt")
    half=(m.cells-1)*m.dx/2
    if m.packet_offset+4*m.packet_width>=half-4*m.dx: raise ValueError("packet too close to boundary")

def derivative(a:np.ndarray,dx:float)->np.ndarray:
    out=np.empty_like(a); out[0]=(a[1]-a[0])/dx
    out[1:-1]=(a[2:]-a[:-2])/(2*dx); out[-1]=(a[-1]-a[-2])/dx
    return out

def sbp_identity_residual(cells:int,dx:float)->float:
    H=np.full(cells,dx); H[[0,-1]]=dx/2
    D=np.zeros((cells,cells)); D[0,0],D[0,1]=-1/dx,1/dx
    for i in range(1,cells-1): D[i,i-1],D[i,i+1]=-0.5/dx,0.5/dx
    D[-1,-2],D[-1,-1]=-1/dx,1/dx
    B=np.zeros((cells,cells)); B[0,0],B[-1,-1]=-1,1
    return float(np.max(np.abs(H[:,None]*D+D.T*H[None,:]-B)))

def run(m:Model=Model())->dict[str,Any]:
    _validate(m); x=(np.arange(m.cells)-(m.cells-1)/2)*m.dx
    H=np.full(m.cells,m.dx); H[[0,-1]]=m.dx/2
    z=(x+m.direction*m.packet_offset)/m.packet_width
    phi=m.packet_amplitude*np.exp(-0.5*z*z); q=derivative(phi,m.dx)
    pi=-m.direction*m.wave_speed*q
    def window(pos):
        s=(x-pos)/m.coupling_width
        return np.exp(-0.5*s*s)/(np.sqrt(2*np.pi)*m.coupling_width)
    def dot(a,b): return float(np.sum(H*a*b))
    def rhs(st):
        f,v,qv,bx,bp=st
        left=v[0]-m.wave_speed*qv[0]       # incoming at left
        right=v[-1]+m.wave_speed*qv[-1]   # incoming at right
        sat_v=np.zeros_like(v); sat_q=np.zeros_like(qv)
        sat_v[0]=-m.sat_strength*left/H[0]
        sat_q[0]=m.sat_strength*left/(m.wave_speed*H[0])
        sat_v[-1]=-m.sat_strength*right/H[-1]
        sat_q[-1]=-m.sat_strength*right/(m.wave_speed*H[-1])
        W=window(bx)
        # Exact derivative of the sampled Gaussian with respect to x.
        Wx=-((x-bx)/(m.coupling_width**2))*W
        force=m.coupling*dot(Wx,f)
        derivs=(v,m.wave_speed**2*derivative(qv,m.dx)-m.mass_parameter**2*f-m.coupling*W+sat_v,
                derivative(v,m.dx)+sat_q,bp/m.body_mass,force)
        # d(E_field+E_body+E_interaction)/dt = boundary flux + SAT work.
        boundary_energy=m.wave_speed**2*(v[-1]*qv[-1]-v[0]*qv[0])
        sat_energy=dot(v,sat_v)+m.wave_speed**2*dot(qv,sat_q)
        # d(P_field+P_body)/dt: boundary stress, SAT and explicit discrete defects.
        stress=.5*(v*v+m.wave_speed**2*qv*qv-m.mass_parameter**2*f*f)
        boundary_momentum=-(stress[-1]-stress[0])
        sat_momentum=-dot(qv,sat_v)-dot(v,sat_q)
        mass_residual=m.mass_parameter**2*(dot(f,qv)-.5*(f[-1]**2-f[0]**2))
        interaction_residual=m.coupling*(dot(W,qv)+dot(Wx,f))
        rates=np.array([boundary_energy,sat_energy,boundary_momentum,sat_momentum,mass_residual,interaction_residual])
        return derivs,rates
    state=(phi,pi,q,0.0,0.0); ledger=np.zeros(6)
    def diag(st):
        f,v,qv,bx,bp=st; W=window(bx)
        ef=.5*dot(np.ones_like(f),v*v+m.wave_speed**2*qv*qv+m.mass_parameter**2*f*f)
        inter=m.coupling*dot(W,f); pf=-dot(v,qv); eb=bp*bp/(2*m.body_mass)
        defect=qv-derivative(f,m.dx)
        return {"field_energy":ef,"interaction_energy":inter,"body_kinetic_energy":eb,
                "total_energy":ef+inter+eb,"field_momentum":pf,"body_momentum":bp,
                "total_momentum":pf+bp,"q_minus_Dphi_l2":float(np.sqrt(dot(defect,defect)))}
    initial=diag(state); trajectory=[]; steps=round(m.duration/m.dt); sample=max(1,round(1/m.dt))
    for n in range(steps):
        k1,r1=rhs(state); s2=tuple(state[j]+.5*m.dt*k1[j] for j in range(5))
        k2,r2=rhs(s2); s3=tuple(state[j]+.5*m.dt*k2[j] for j in range(5))
        k3,r3=rhs(s3); s4=tuple(state[j]+m.dt*k3[j] for j in range(5))
        k4,r4=rhs(s4)
        state=tuple(state[j]+m.dt*(k1[j]+2*k2[j]+2*k3[j]+k4[j])/6 for j in range(5))
        ledger += m.dt*(r1+2*r2+2*r3+r4)/6
        if (n+1)%sample==0 or n+1==steps:
            d=diag(state); trajectory.append({"time":(n+1)*m.dt,"body_position":state[3],
                "body_momentum":state[4],"field_momentum":d["field_momentum"]})
    final=diag(state); energy_pred=ledger[0]+ledger[1]; momentum_pred=float(np.sum(ledger[2:6]))
    return {"model":asdict(m),"units":"dimensionless; no SI or mana conversion",
      "operator":{"name":"diagonal-norm second-order interior SBP first derivative",
       "norm":"H=diag(dx/2,dx,...,dx,dx/2)","boundary":"first-order one-sided closure; incoming-characteristic SAT",
       "identity_residual":sbp_identity_residual(m.cells,m.dx),"sat_strength":m.sat_strength},
      "initial":initial,"final":final,
      "energy_ledger":{"boundary_flux_integral":ledger[0],"sat_work_integral":ledger[1],
       "predicted_total_change":energy_pred,"observed_total_change":final["total_energy"]-initial["total_energy"],
       "closure_residual":final["total_energy"]-initial["total_energy"]-energy_pred},
      "momentum_ledger":{"boundary_stress_flux_integral":ledger[2],"sat_momentum_integral":ledger[3],
       "mass_product_rule_residual_integral":ledger[4],"interaction_product_rule_residual_integral":ledger[5],
       "predicted_total_change":momentum_pred,"observed_total_change":final["total_momentum"]-initial["total_momentum"],
       "closure_residual":final["total_momentum"]-initial["total_momentum"]-momentum_pred},
      "changes":{"body_position":state[3],"body_momentum":final["body_momentum"]-initial["body_momentum"],
       "energy_change":final["total_energy"]-initial["total_energy"]},
      "trajectory":trajectory,
      "interpretation":{"physical_status":"dimensionless toy model only; no mana validation",
       "boundary_status":"local finite-interval SBP-SAT; massive-field characteristic condition is approximate",
       "propulsion_status":"not accepted; reflection/domain convergence, prepared state, mode separation and late-time plateau remain required"}}

def main():
    ap=argparse.ArgumentParser(description=__doc__); ap.add_argument("--dx",type=float,default=.1)
    ap.add_argument("--dt",type=float,default=.02); ap.add_argument("--duration",type=float,default=30.)
    ap.add_argument("--direction",type=int,choices=(-1,1),default=1); a=ap.parse_args()
    print(json.dumps(run(Model(cells=round(160/a.dx)+1,dx=a.dx,dt=a.dt,duration=a.duration,direction=a.direction)),indent=2))
if __name__=="__main__": main()
