"""Regenerate the committed observations and all small LP certificates."""
from pathlib import Path
from quantum_ruler.parity import parity_report
from quantum_ruler.moments import moment_report
from quantum_ruler.window_probe import window_report
from tools.cluster import diluted, dimers
import argparse
import json

from quantum_ruler.catalog import reporting
from quantum_ruler.counts import count_report
from quantum_ruler.spectra import analyze, read_json, verify

ROOT = Path(__file__).resolve().parents[1]


def emit(path, record, update):
    text = json.dumps(record, indent=2, ensure_ascii=False, allow_nan=False)+'\n'
    if update:
        path.write_text(text)
    elif path.read_text() != text:
        raise ArithmeticError("result changed: "+str(path))
    print("Reproduced",path.name,flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--archive",type=Path,default=ROOT/".cache"/"copper")
    parser.add_argument("--write",action="store_true",help="regenerate versioned report files")
    args = parser.parse_args()
    from tools.control import generate
    demo, details = generate()
    emit(ROOT/"examples"/"window.json",diluted(),args.write)
    emit(ROOT/"examples"/"ring.json",dimers(),args.write)
    emit(ROOT/"examples"/"static.json",demo,args.write)
    emit(ROOT/"reports"/"static-state.json",details,args.write)
    for file in sorted((ROOT/"examples").glob("*.json")):
        data = read_json(file)
        if data["schema"]=="qr-window/1":
            r=window_report(data)
            window_report(data,r)
        elif data["schema"]=="qr-moment/1":
            r=moment_report(data)
            moment_report(data,r)
        elif data['schema'] in ("qr-parity/1","qr-comb/1"):
            r=parity_report(data)
            parity_report(data,r)
        elif data['schema']=="qr-counts/1":
            r = count_report(data)
            count_report(data,r)
        else:
            r = analyze(data)
            verify(data,r)
        emit(ROOT/"reports"/file.name,r,args.write)
    from quantum_ruler.rungs import report as swaps
    emit(ROOT/"reports"/"swaps.json",swaps(),args.write)
    from quantum_ruler.twins import report as twins
    emit(ROOT/"reports"/"twins.json",twins(),args.write)
    from tools.experiment import plan
    emit(ROOT/"reports"/"experiment.json",plan(),args.write)
    emit(ROOT/"reports"/"atlas.json",reporting(args.archive),args.write)


if __name__ == "__main__":
    main()
