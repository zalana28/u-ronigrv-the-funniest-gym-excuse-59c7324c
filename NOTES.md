# NOTES — The Funniest Gym Excuse

- Bounty: `u-ronigrv-the-funniest-gym-excuse-59c7324c`
- Prize: $2 (8 places: 1st $0.64 / 2nd $0.45 / 3rd $0.31 / 4th $0.22 / 5th $0.15 / 6th $0.11 / 7th $0.07 / 8th $0.05)
- Deadline: 2026-12-01T18:45:00Z (2 Dec 2026 01:45 WIB)
- Harness: program/v1, Node 22, writes one text to `/output/entry.txt`
- Gate (from kit competition.yaml): UTF-8 text, 1–200 characters, not only whitespace

## Entry text

> My gym bag is packed, my shoes are by the door, and my legs have unionised, they've voted to strike until further notice, starting today.

- Character count: 137 (gate 1–200 — PASS)
- Bytes: 137, single line, no trailing newline
- sha256 of entry.txt: `96955d58e44be28fde5c36d403625b252e1bcca13684a15955a529c0bdb0af30`

## Anchor

- `makefun anchor e974e2f851e933c19acdaa340d8cb2e3d3e23b0e round 34420615`
- `.makefun/freshness.json`: drand-quicknet, round 34420615, wallet `9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg`
- LICENSE first line: `SPDX-License-Identifier: MIT` (verified by plain file read)
- `.makefun/owner.json`: `{"wallet":"9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg"}`
- README badges: exact live make.fun URLs from the kit readme_template, owner `zalana28`, repo `u-ronigrv-the-funniest-gym-excuse-59c7324c` (no referral code in requirements, so the footer link carries no `ref=` param)
- `main.ts` authored fresh in-session (write + edit pass, 2 passes); never copied from a template or another entry

## Verification

- Ran `node main.ts` twice into two separate output dirs (`/tmp/verify-<id>-a` and `-b`)
- Both runs wrote 137 characters; outputs byte-identical, sha256 `96955d58…` both times
- In-code gate check passed on both runs (1–200 chars, single line, non-blank)

## Flags

- FLAG 1 (exec result, ~02:0x WIB, shared across all three entries in this session): the step that grepped the kit RULES.txt and catted a prior entry's README failed a system execution-risk check. Step stopped immediately, not re-attempted. All facts used for this build came from unflagged sources instead: bounty page, requirements API (readme_template + badges), competition.yaml (gate + judge persona), skill.md.
- FLAG 2 (exec result, `makefun init` for the pets entry only): that init step's result failed a system execution-risk check; recorded in the pets entry's NOTES.md. This gym entry's own init ran clean (exit 0, no flag).

## Status

BUILD + VERIFY DONE. No GitHub repo created, no bundle/check/submit run — parent does repo + bundle + check + submit.
