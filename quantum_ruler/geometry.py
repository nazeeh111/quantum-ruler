"""Exact, outward rounded bounds for periodic spin-half ladders."""
from dataclasses import dataclass
from fractions import Fraction as Q
from math import ceil
from pathlib import Path
from functools import lru_cache
import json

from .spectra import KB_UP

DATA = Path(__file__).with_name("data")
LEFT, RIGHT = Q(20,37), Q(21,34)
NODES = LEFT, Q(4,7), RIGHT


def down(q, places=6):
    """Report a lower bound with at most 'places' decimals, always as a string."""
    z = Q(q)*10**places
    t = z.numerator // z.denominator
    whole, frac = divmod(abs(t), 10**places)
    return ('-' if t < 0 else '') + str(whole) + ('.'+str(frac).zfill(places) if places else '')


def up(q, places=6):
    s = down(-q, places)
    return s[1:] if s.startswith('-') else s if Q(s) == 0 else '-'+s


def mix(x, lo, hi):
    if not LEFT <= x <= RIGHT:
        raise ValueError("ratio outside the proven interval")
    return lo+(hi-lo)*(x-LEFT)/(RIGHT-LEFT)


@dataclass(frozen=True)
class Bounds:
    bulk: Q
    chain: Q
    tile: Q
    pair: Q

    @property
    def rung_cost(self):
        return self.chain-self.bulk

    @property
    def end_cost(self):
        return 8*(self.tile-self.bulk)

    @property
    def run_cost(self):
        # The one-rung minimizer is checked separately by validate().
        return min(self.end_cost, self.pair/2-2*self.bulk)

    def validate(self, r):
        one = -r/8 - Q(1,4)-r*r/16-self.bulk
        if (min(self.rung_cost,self.end_cost,self.run_cost) <= 0 or
                self.run_cost > one or self.run_cost > self.end_cost):
            raise ValueError("inconsistent surface bounds")


def shapes(delta, gap, end, short, n=None, windows=(1,2,4,8,16,32,64,100)):
    """All lengths are in rung spacings. None denotes the large ring limit."""
    if delta < 0:
        raise ValueError("reported upper energy is below the certified ground bound")
    if n is not None and (type(n) is not int or n < 16 or n%2):
        raise ValueError("need an even periodic ladder with at least 16 columns")
    if min(gap,short,end) <= 0 or short > end:
        raise ValueError("invalid costs")
    if not delta and n is None:
        raise ValueError("specify finite N if delta is exactly zero")
    rung = max(Q(0),1-delta/gap)
    cost = (end+short)/2

    def prob(h):
        if h == 1:
            return rung
        return max(Q(0),rung-max(8,h-1)*delta/cost)

    # All lengths of h satisfying (h-1) < cost*rung/delta; integer
    # equality must never certify the next length.
    rectangle = 0
    if rung > 0:
        if not delta:
            rectangle = n
        elif prob(2) > 0:
            rectangle = ceil(cost*rung/delta)
        else:
            rectangle = 1
    run = 0
    if rung > 0 and 8*delta < end:
        run = n if not delta else ceil(end/delta)
    if n is not None:
        rectangle = min(rectangle,n)
        run = min(run,n)
    return dict(
        test='excluded' if rung > 0 else 'unresolved',
        energy_excess_upper=up(delta,9), split_rung_cost_lower=down(gap,9),
        rung_fraction_lower=down(rung,8),
        rectangle_columns=rectangle,
        rectangle_fraction_lower=down(prob(rectangle),10) if rectangle else '0',
        crossing_run_sites=run,
        depth_lower=max(1,2*rectangle,run+1),
        window_fractions={str(h):down(prob(h),8) for h in windows if n is None or h <= n},
    )


@lru_cache(None)
def constants():
    return json.loads((DATA/'certificate.json').read_text())


def at(r):
    table = constants()['geometry']
    result = Bounds(*(mix(r, *map(Q, table[k])) for k in ('bulk','chain','tile','pair')))
    result.validate(r)
    return result


def direct(r, upper, n=None):
    """Use a certified upper bound on E_leg + r E_rung / 2, both per bond."""
    if not all(isinstance(z,Q) for z in (r, upper)):
        raise TypeError("exact fractions required")
    g = at(r)
    return shapes(upper-g.bulk,g.rung_cost,g.end_cost,g.run_cost,n)


def cost_floor():
    ends = [at(r) for r in (LEFT, RIGHT)]
    return tuple(min(getattr(x,k) for x in ends)
                 for k in ('rung_cost','end_cost','run_cost'))


def _part(delta_t, theta, d, beta, x):
    """Scalar upper bound after comparison at multiplier x. x=0 skips DM."""
    den = 1-beta*theta
    if x:
        den -= Q(1)/x
        delta_t += Q(177,1000)*x*d*d
    if den <= 0:
        return None
    return delta_t/den


def energy_excess(temp, other=Q(0), dm=Q(0), n=None):
    """Cover the full exchange box with two closed intervals.

    'other' bounds the trial minus actual neglected interaction in meV/spin.
    'dm' caps the magnitude on each horizontal bond in meV, shared DM axis.
    """
    if any(not isinstance(x,Q) or x < 0 for x in (temp,other,dm)):
        raise ValueError("inputs must be nonnegative exact numbers")
    if n is not None and (type(n) is not int or n < 16 or n%2):
        raise ValueError("N must be even and at least 16")
    unit = Q('1.36')
    theta, d = temp*KB_UP/unit, dm/unit
    extra = other/unit+(Q(1,n) if n else 0)
    table = constants()
    multipliers = [Q(0)] if not d else list(map(Q,(2,3,4,5,6,7,8,10,12,16,20,32,64,128)))
    cases = []
    for lo,hi in zip(NODES, NODES[1:]):
        # All numerators affine in r. The same witness must cover the
        # whole subinterval before taking a minimum over candidate choices.
        trials = {k:(Q(t[0]),Q(t[1])) for k,t in table['trials'].items()}
        b = (at(lo).bulk,at(hi).bulk)
        choices = []
        for beta, limits in table['pressure'].items():
            beta = Q(beta)
            p = [mix(r,*map(Q,limits)) for r in (lo,hi)]
            for name,(leg,rung) in trials.items():
                cap = max(leg+rung*r-e+extra+theta*(p0+beta*e)
                          for r,e,p0 in zip((lo,hi),b,p))
                for mul in multipliers:
                    v = _part(cap,theta,d,beta,mul)
                    if v is not None:
                        choices.append((v,name,beta,mul))
        value, name, beta, mul = min(choices)
        cases.append(dict(interval=[str(lo),str(hi)],trial=name,beta=str(beta),
                          dm_multiplier=str(mul), upper=str(value)))
    return max(Q(x['upper']) for x in cases), cases


def dimpy(temp, other=Q(0), dm=Q(0), n=None):
    delta,cases = energy_excess(temp,other,dm,n)
    result = shapes(delta,*cost_floor(),n)
    result.update(kind="model",material="DIMPY",temperature_K=str(temp),dm_meV=str(dm),
                  other_meV_per_spin=str(other),columns=n or "thermodynamic limit",
                  witnesses=cases)
    return result


def max_covered_ratio(temp, pole_high):
    """A necessary missing first moment at pi for an observed odd pole shape."""
    delta,_ = energy_excess(temp)
    # Use a stronger rung coefficient q > r as a comparison energy.
    q, bq = map(Q,constants()['strong_rung'])
    if q <= RIGHT:
        raise ValueError("auxiliary coupling must exceed every tested ratio")
    # E(r) = l - r R/2. R >= 0 by positivity of the odd first moment
    # at zero momentum. Minimize the ratio bound on a rational cover.
    spans = []
    for k in range(256):
        lo = LEFT+(RIGHT-LEFT)*k/256
        hi = LEFT+(RIGHT-LEFT)*(k+1)/256
        u = max(at(lo).bulk,at(hi).bulk)+delta
        if not bq < u < 0:
            raise ValueError("outside the regime of the energy-ratio proof")
        spans.append(-u*(q-hi)/(hi*(u-bq)))
    total = min(spans)
    observed = 1+2*pole_high
    return dict(kind="fit + model",temperature_K=str(temp),
                pole_moment_ratio_upper=up(observed),
                total_moment_ratio_lower=down(total,7),
                full_energy_ratio_lower=down((total-1)/2,7),
                outside_pole_fraction_lower=down(max(Q(0),1-observed/total),7),
                adverse_ratio_drift_to_null=down(total/observed-1,7))


def pair_bounds(delta, ideal):
    """Project the same energy constraint onto both nearest-bond marginals."""
    weak, bw = map(Q,constants()['weak_rung'])
    strong, bs = map(Q,constants()['strong_rung'])
    if not weak < LEFT <= RIGHT < strong:
        raise ValueError("comparison couplings must bracket the physical interval")
    rungs, legs = [], []
    for r in (LEFT,RIGHT):
        cap = at(r).bulk + delta
        rungs.append(2*(bw-cap)/(r-weak))
        legs.append((-strong*cap+r*bs)/(strong-r))
    # Each expression is affine over positive affine, so extrema are at endpoints.
    g = max(Q(-1,4),min(rungs))
    l = max(Q(-1,4),min(legs))
    if max(g,l) > Q(3,4):
        raise ArithmeticError("impossible two-spin marginal")
    return dict(rung_negative_dot_lower=down(g,7),leg_negative_dot_lower=down(l,7),
                mean_rung_concurrence_lower=down(max(Q(0),2*g-Q(1,2)),7),
                mean_leg_concurrence_lower=down(max(Q(0),2*l-Q(1,2)),7),
                equivalent_bonds=ideal,
                same_sublattice_pairs="separable" if ideal else "unresolved")
