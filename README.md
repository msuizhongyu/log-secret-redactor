[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f) [![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/msuizhongyu/log-secret-redactor/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard) [![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/msuizhongyu/log-secret-redactor/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

# Fastest Log Secret Redactor: Mask PII & Keys

`main.ts` (Node 22, standard library only) reads the one log file in
`/input` as latin1 so every byte round-trips, and writes
`/output/<id>.out` with, in order: API keys
`/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g` → `[KEY]`, email addresses
`/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g` → `[EMAIL]`, and card
numbers `/\b(?:\d{4}[- ]?){3}\d{4}\b/g` → `[CARD]`. Every other byte is
left exactly as it was. All public examples pass byte for byte.
MIT licensed.
