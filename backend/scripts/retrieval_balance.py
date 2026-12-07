"""Check how evenly retrieval spreads across source documents.

Runs retrieval only (no generation, no judge) through the same `retrieve()` call
and k that /chat uses, then reports which documents fill the result slots.

The concern it answers: chat retrieval is plain dense search with no per-document
cap, so one long context file can crowd the other projects out of broad questions.
Broad questions are flagged when any single document takes more than
`--max-per-doc` of the k slots. Project-specific gold questions (--gold) are
expected to be dominated by one document, so they are reported but never flagged.

Cost: one query embedding per question (text-embedding-3-small), a tiny fraction
of a cent per run. Nothing is written to Chroma.

Usage (from backend/):
    ..\\.venv\\Scripts\\python scripts\\retrieval_balance.py
    ..\\.venv\\Scripts\\python scripts\\retrieval_balance.py --gold
    ..\\.venv\\Scripts\\python scripts\\retrieval_balance.py -q "What has Chase built with Claude?"

Exit code is 1 when any broad question is flagged, so it can gate a rebuild check.
"""

import argparse
import json
import logging
import os
import sys
from collections import Counter
from pathlib import Path

os.environ.setdefault("ANONYMIZED_TELEMETRY", "False")

PROJECT_ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(PROJECT_ROOT / "backend"))

from app.services.retrieval import retrieve  # noqa: E402

GOLD_SET_PATH = PROJECT_ROOT / "backend" / "app" / "evals" / "recruiter_questions.json"

# Matches the k used by chat_graph.retrieve_node. Keep in sync if that changes.
CHAT_K = 12

BROAD_QUESTIONS = [
    "What RAG systems has Chase built?",
    "How does Chase evaluate AI systems?",
    "What projects has Chase built?",
    "What experience does Chase have with agentic AI?",
    "What are Chase's strongest technical skills?",
    "Tell me about Chase's background.",
    "Has Chase worked with LLM APIs like OpenAI or Claude?",
]


def distribution(question: str, k: int) -> Counter:
    chunks = retrieve(question, k=k)
    return Counter(c["metadata"].get("source_filename", "?") for c in chunks)


def print_distribution(question: str, counts: Counter, k: int, flag_over: int | None) -> bool:
    top_doc, top_n = counts.most_common(1)[0] if counts else ("-", 0)
    flagged = flag_over is not None and top_n > flag_over
    marker = "  << FLAG" if flagged else ""
    print(f"\n{question}{marker}")
    for doc, n in counts.most_common():
        print(f"  {n:>2}/{k}  {doc}")
    return flagged


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("-q", "--question", action="append", help="Broad question to check (repeatable). Replaces the default set.")
    parser.add_argument("--gold", action="store_true", help="Also report the gold eval questions (never flagged).")
    parser.add_argument("--k", type=int, default=CHAT_K, help=f"Chunks per query (default {CHAT_K}, same as /chat).")
    parser.add_argument("--max-per-doc", type=int, default=4, help="Flag a broad question when one document takes more than this many slots (default 4).")
    args = parser.parse_args()

    logging.disable(logging.INFO)

    broad = args.question or BROAD_QUESTIONS
    totals: Counter = Counter()
    flagged: list[str] = []

    print(f"=== Broad questions (k={args.k}, flag when one document takes more than {args.max_per_doc}) ===")
    for q in broad:
        counts = distribution(q, args.k)
        totals.update(counts)
        if print_distribution(q, counts, args.k, args.max_per_doc):
            flagged.append(q)

    slots = args.k * len(broad)
    print(f"\n=== Share of all broad-question slots ({slots}) ===")
    for doc, n in totals.most_common():
        print(f"  {n:>3}  {n / slots:>5.0%}  {doc}")

    if args.gold:
        gold = json.loads(GOLD_SET_PATH.read_text(encoding="utf-8"))
        print(f"\n=== Gold eval questions ({len(gold)}, reported only) ===")
        for item in gold:
            print_distribution(f"[{item['id']}] {item['question']}", distribution(item["question"], args.k), args.k, None)

    print(f"\n{len(flagged)} of {len(broad)} broad questions flagged.")
    return 1 if flagged else 0


if __name__ == "__main__":
    sys.exit(main())
