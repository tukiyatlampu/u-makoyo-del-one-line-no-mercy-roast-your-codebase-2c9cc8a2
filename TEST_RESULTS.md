# Test results

Local runs on 2026-12-07 (Node v24.22.1), zero errors:

```sh
$ MAKEFUN_OUTPUT_DIR=/tmp/roast-out1 node main.ts
Wrote 105 characters to /tmp/roast-out1/entry.txt
$ MAKEFUN_OUTPUT_DIR=/tmp/roast-out2 node main.ts
Wrote 105 characters to /tmp/roast-out2/entry.txt
$ cat /tmp/roast-out1/entry.txt
We put ON DELETE CASCADE on audit_log.actor_id, so deleting one admin is our entire blameless postmortem.
$ sha256sum /tmp/roast-out1/entry.txt /tmp/roast-out2/entry.txt
7317d48356a90dfdd463e21c54330b64a09f6662985f04affd969d4bcd886596  /tmp/roast-out1/entry.txt
7317d48356a90dfdd463e21c54330b64a09f6662985f04affd969d4bcd886596  /tmp/roast-out2/entry.txt
$ stat -c "%a %s" /tmp/roast-out1/entry.txt
644 105
```

- Determinism: two runs byte-identical (same sha256).
- Gate: 105 characters, within 1–180; single line; exactly one
  sentence; no padding, control characters, double spaces, or tabs
  (validated in code before writing; a violation throws).
- Output mode 0644 (world-readable for the grader), written
  atomically via temp file + rename.
