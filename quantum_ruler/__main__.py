"""Analyze spatial witnesses or replay a named material case."""
import argparse
from fractions import Fraction as Q
import json
from pathlib import Path
from .parity import parity_report
import sys
from . import __version__
from .archive import run_archive
from .catalog import C, bpcb_row, bpcb_high, copper_row, dimpy_row, pole, reporting
from .counts import count_report
from .geometry import direct
from .directions import fisher
from .twists import anisotropic
from .plaquettes import polarization, direct as plaquette_test
from .plane import cftd, plane_direct
from .spectra import analyze, read_json, verify


def parser():
    p = argparse.ArgumentParser(prog="quantum-ruler",description=__doc__)
    p.add_argument("--version",action="version",version=__version__)
    sub = p.add_subparsers(dest="action",required=True)
    for cmd, label in (("analyze","deterministic spectral or count certificate"),
                       ("verify","check against the input without optimizing")):
        a = sub.add_parser(cmd,help=label)
        a.add_argument("input",type=Path)
        if cmd=="verify":
            a.add_argument("report",type=Path)
    a = sub.add_parser("fisher",help="depth or spatial exclusion for a calibrated spin-half response")
    a.add_argument("--lower",type=Q,required=True,help="lower normalized Fisher density")
    a.add_argument("--response",choices=("one","two","trace","star","star-box"),required=True)
    a.add_argument("--triangle",action="store_true",help="assume triangular K window in docs/directions.md")
    a = sub.add_parser("energy",help="test an energy upper bound in exchange units")
    a.add_argument("geometry",choices=("ladder","square"))
    a.add_argument("--upper",type=Q,required=True)
    a.add_argument("--ratio",type=Q,help="ladder test ratio between 20/37 and 21/34")
    period=a.add_mutually_exclusive_group()
    period.add_argument("--columns",type=int,help="number of columns in a periodic ladder")
    period.add_argument("--bulk",action="store_true",help="assert the periodic bulk geometry")
    for cmd in ("dimpy","cftd"):
        a = sub.add_parser(cmd,help=f"{cmd.upper()} parameter-box prediction")
        a.add_argument("--temperature",type=Q,required=True,help="kelvin")
        a.add_argument("--dm",type=Q,default=Q(0),help="collinear DM cap in meV/bond")
        a.add_argument("--other",type=Q,default=Q(0),help="additional energy debit in meV/spin")
        if cmd=="dimpy":
            a.add_argument("--columns",type=int,help="finite even circumference, default bulk")
        else:
            a.add_argument("--j-min",type=Q,default=Q("6.17"),help="lower exchange in meV")
    a = sub.add_parser("plaquette",help="test for genuine entanglement of four adjacent spins")
    a.add_argument("--upper",type=Q,required=True,help="observable ceiling per spin")
    a.add_argument("--leg",type=Q,default=Q("3.54"),help="leg coefficient")
    a.add_argument("--rung",type=Q,default=Q("12.67"),help="rung coefficient")
    a.add_argument("--zeeman",type=Q,default=Q("9.5"),help="field coefficient")
    a = sub.add_parser("polarization",help="pair bounds from magnetometry and a spin dot product")
    a.add_argument("--lower",type=Q,required=True,help="minimum magnetization as a fraction of saturation")
    a.add_argument("--dot-upper",type=Q,help="maximum mean dot product of matched spins")
    a.add_argument("--axial",action="store_true",help="assert the reduced states commute with total Sz")
    a = sub.add_parser("bpcb",help="BPCB model concurrence lower bound")
    a.add_argument("--temperature",type=Q,required=True,help="0.35, 0.75 or 2.5 K")
    a.add_argument("--fields",nargs="+",type=Q,required=True,help="fields in tesla, 6 to 7")
    a = sub.add_parser("twists",help="anisotropic BPCB model, 0 to 0.35 K, any common twist axis")
    a.add_argument("--field",type=Q,required=True,help="field in tesla from 0 to 7")
    a.add_argument("--other",type=Q,default=Q(0),help="extra free energy debit in K per spin")
    a = sub.add_parser("saturation",help="high-field BPCB model upper bound")
    a.add_argument("--temperature",type=Q,required=True)
    a.add_argument("--field",type=Q,required=True)
    a = sub.add_parser("copper",help="copper nitrate bond and distillation bounds")
    a.add_argument("--error",type=Q,required=True,help="total absolute error cap on the 0.3 K fit")
    a.add_argument("--cut",type=Q,default=Q(1),help="fraction of matching crossing the cut")
    sub.add_parser("pole",help="conditional DIMPY single-mode consistency check")
    a = sub.add_parser("archive",help="replay the pinned copper nitrate data")
    a.add_argument("directory",type=Path)
    a = sub.add_parser("atlas",help="regenerate the reference results")
    a.add_argument("--archive",type=Path,help="directory with the pinned .dat files")
    return p


def dispatch(a):
    k = a.action
    if k in ("analyze","verify"):
        data = read_json(a.input)
        relative = data['schema'] in ("qr-parity/1","qr-comb/1")
        counted = data['schema']=="qr-counts/1"
        if k=="analyze":
            if relative:
                return parity_report(data)
            return count_report(data) if counted else analyze(data)
        report = read_json(a.report)
        if relative:
            parity_report(data,report)
        elif counted:
            count_report(data,report)
        else:
            verify(data,report)
        return {"verified":True,"scope":"exact reduction and inequalities for this input"}
    if k=="fisher":
        return fisher(a.lower,a.response,a.triangle)
    if k=="energy":
        if a.geometry=="square":
            if a.ratio is not None or a.columns is not None:
                raise ValueError("square needs only a dimensionless --upper")
            return plane_direct(a.upper)
        if not a.ratio:
            raise ValueError("specify --ratio for the ladder")
        if a.columns is None and not a.bulk:
            raise ValueError("specify --bulk or a finite periodic size with --columns")
        return dict(periodic_columns=a.columns or "bulk",ratio=str(a.ratio),
                    **direct(a.ratio,a.upper,a.columns))
    if k=="dimpy":
        return dimpy_row(a.temperature,a.dm,a.other,a.columns)
    if k=="cftd":
        return cftd(a.temperature,a.j_min,a.dm,a.other)
    if k=="plaquette":
        return plaquette_test(a.upper,a.leg,a.rung,a.zeeman)
    if k=="polarization":
        return polarization(a.lower,a.dot_upper,a.axial)
    if k=="bpcb":
        return bpcb_row(a.temperature,a.fields)
    if k=="twists":
        return anisotropic(a.field,a.other)
    if k=="saturation":
        return bpcb_high(a.field,a.temperature)
    if k=="copper":
        return copper_row(a.error,a.cut)
    if k=="pole":
        return pole()
    if k=="archive":
        return run_archive(a.directory,C)
    return reporting(a.archive)


def main():
    args = parser().parse_args()
    try:
        print(json.dumps(dispatch(args),indent=2,ensure_ascii=False,allow_nan=False))
    except (OSError,ValueError,TypeError,KeyError,ArithmeticError,IndexError,AttributeError) as e:
        print("quantum-ruler error:",str(e),file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
