"""Read two pinned tutorial tables as data. Never execute upstream code."""
import argparse
from hashlib import sha256
from pathlib import Path
from subprocess import check_output

from quantum_ruler.catalog import C


def fetch(dest):
    if not dest.exists():
        dest.mkdir(parents=True)
    for name, digest in C["data_sha256"].items():
        target = dest/name
        if target.exists():
            if sha256(target.read_bytes()).hexdigest() != digest:
                raise ValueError(f"preserving existing, nonmatching file {target}")
            print("Already verified", name)
            continue
        repo = dest/"source"
        if not repo.exists():
            check_output(["git","clone","--no-checkout",C["tutorial_git"],str(repo)])
        blob = check_output(["git","-C",str(repo),"show",
                             C["commit"]+":CopperNitrate_dimer/"+name])
        if sha256(blob).hexdigest() != digest:
            raise ValueError(f"mismatched source for {name}")
        with target.open("xb") as f:
            f.write(blob)
        print("Verified",name,digest)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory",type=Path,nargs="?",default=Path(".cache/copper"))
    fetch(parser.parse_args().directory)
