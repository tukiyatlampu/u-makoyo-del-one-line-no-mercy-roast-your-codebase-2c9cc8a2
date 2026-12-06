// One Line, No Mercy: Roast Your Codebase — entrypoint.
//
// Writes exactly one line to entry.txt: a roast of a messy codebase.
// The flaw is precise and confessed, not generic: the audit log's
// actor foreign key cascades on delete, so removing one admin erases
// every record of what that admin did. The punchline redefines that
// evidence destruction as the team's whole blameless postmortem —
// literally blameless, because the blame column is gone.

import { chmodSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: 105 characters, one sentence, deadpan confession.
const LINE =
  "We put ON DELETE CASCADE on audit_log.actor_id, so deleting one admin is our entire blameless postmortem.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// not only whitespace. Brief: one line, no second sentence, naming a
// specific flaw of a messy codebase.
function validate(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`Line must be 1-180 characters, got ${line.length}.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  if (line !== line.trim() || line.trim().length === 0) {
    throw new Error("Line must not be blank or padded with whitespace.");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("Line must not contain control characters.");
  }
  if (line.includes("  ") || line.includes("\t")) {
    throw new Error("Line must not contain double spaces or tabs.");
  }
  // No second sentence: exactly one full stop, at the very end. The
  // dot inside audit_log.actor_id is a schema qualifier, not a stop.
  const withoutSchemaDot = line.replace("audit_log.actor_id", "audit_log_actor_id");
  if ((withoutSchemaDot.match(/\./g) ?? []).length !== 1 || !line.endsWith(".")) {
    throw new Error("Line must be exactly one sentence.");
  }
  // The mechanism is the joke; both halves must survive any edit.
  if (!line.includes("ON DELETE CASCADE on audit_log.actor_id")) {
    throw new Error("Line must name the cascading audit-log foreign key.");
  }
  if (!line.includes("blameless postmortem")) {
    throw new Error("Line must land on the blameless postmortem.");
  }
  // The causal link is load-bearing too: without the deletion that
  // triggers the cascade, mechanism and punchline never connect.
  if (!line.includes("deleting one admin")) {
    throw new Error("Line must name the deletion that triggers the cascade.");
  }
  // ASCII-only keeps character count and byte count identical, so
  // the 1-180 gate means the same thing however the grader counts.
  if (!/^[\x20-\x7E]+$/.test(line)) {
    throw new Error("Line must be printable ASCII only.");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Atomic write, world-readable: the grader reads the output as a
// different user, so chmod 0644 must happen before the rename into
// place (a 0600 temp file would be unreadable to it).
mkdirSync(outputDir, { recursive: true });
const tmpPath = join(outputDir, `.entry.txt.tmp-${process.pid}`);
writeFileSync(tmpPath, LINE, "utf8");
chmodSync(tmpPath, 0o644);
renameSync(tmpPath, entryPath);
console.log(`Wrote ${LINE.length} characters to ${entryPath}`);
