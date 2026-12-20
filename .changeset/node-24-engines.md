---
"@allons-y/webcdoc": patch
"@allons-y/webcdoc-lint": patch
"@allons-y/webcdoc-schema": patch
"@allons-y/webcdoc-tools": patch
"@allons-y/cem-plugin-webc": patch
"@allons-y/eleventy-plugin-webcdoc": patch
---

Declare Node 24 or later in `engines`. The packages already needed it, and CI tests only Node 26 and 24, but the field was missing, so package managers didn't warn on older Node. Node 20 reached end of life on 2026-04-30, and Node 22 entered maintenance on 2025-10-21 and reaches end of life on 2027-04-30. Node 24 (in maintenance since 2026-10-20) is supported until 2028-04-30, and Node 26 (LTS since 2026-10-28) until 2029-04-30.
