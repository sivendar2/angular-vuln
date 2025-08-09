# two-cve-node-demo

A tiny Node project **intentionally** using two vulnerable dependencies so you can test your remediation pipeline.

Vulnerable deps:
- `lodash@4.17.15` (fix: `4.17.21`) – CVE-2021-23337
- `minimist@1.2.0` (fix: `1.2.5`)   – CVE-2020-7598

## How to use with your framework

1. Install (optional):
   ```bash
   npm ci
   ```
2. Point your remediation script at this repo path.
3. Provide the included SCA report at `data/npm_sca_report.json`.
4. Your script should update `package.json` ranges and refresh `package-lock.json`.
5. Re-run `npm ci` (or your pipeline) to validate.

## Notes
- This repo is purposely minimal and does not include a lockfile so your pipeline can generate it.
