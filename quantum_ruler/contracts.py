"""One entry point for the command line and the independent source replay."""
from .counts import count_report
from .cover import cover_report
from .valence import transfer_report
from .routing import routing_report
from .order import order_report
from .order_counts import count_report as order_count_report
from .blind import blind_report
from .isotope import isotope_report
from .gradient import challenge_report
from .echo import echo_report
from .moments import moment_report
from .parity import parity_report
from .quartet import bridge_report
from .spectra import analyze, verify, require_report
from .sweep import sweep_report
from .tags import tag_report
from .window_probe import window_report

_REPORTERS={
    "qr-cover/1":cover_report,
    "qr-transfer/1":transfer_report,
    "qr-routing/1":routing_report,
    "qr-order/1":order_report,
    "qr-order-counts/1":order_count_report,
    "qr-blind/1":blind_report,
    "qr-isotope/1":isotope_report,
    "qr-challenge/1":challenge_report,
    "qr-bridge/1":bridge_report,
    "qr-sweep/1":sweep_report,
    "qr-echo/1":echo_report,
    "qr-tags/1":tag_report,
    "qr-window/1":window_report,
    "qr-moment/1":moment_report,
    "qr-parity/1":parity_report,
    "qr-comb/1":parity_report,
    "qr-counts/1":count_report,
}


def analyze_input(data):
    return _REPORTERS.get(data["schema"],analyze)(data)


def verify_input(data,report):
    require_report(report)
    _REPORTERS.get(data["schema"],verify)(data,report)
