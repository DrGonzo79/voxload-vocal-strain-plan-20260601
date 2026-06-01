# Product Requirements Document

## Product
Voxload: vocal load and readiness tracker for working voice professionals.

## ICP
- First: musical theater performers doing multiple shows/week.
- Second: VO actors/audiobook narrators with long recording blocks.
- Buyer expansion: vocal coaches, music schools, artist managers.

## JTBD
When I finish a heavy vocal day and must perform again soon, help me know whether my voice is trending toward danger, what to do tonight, and how to adjust tomorrow so I do not lose paid work.

## MVP scope
1. Baseline onboarding: vocal profile, normal range, workload schedule, symptom history.
2. 90-second vocal check: sustained vowel, siren/glide, short spoken passage, optional singing phrase.
3. Strain score: load, pitch range stress, jitter/shimmer drift, intensity duration proxy, recovery debt.
4. Readiness status: green/yellow/red with confidence and explanation.
5. Recovery protocol: warmups, cooldown, hydration/rest reminders, range caution.
6. Journal: next-morning symptoms, gigs, sleep, hydration, illness flags.
7. Coach share: read-only weekly summary link/PDF.

## Non-goals
- Medical diagnosis.
- Replacing ENT or SLP care.
- Generic singing lesson marketplace.
- Hardware manufacturing in v1.

## Success metrics
- 70%+ of beta users complete 10 of 14 daily checks.
- Strain score correlates with next-day self-reported hoarseness/fatigue better than baseline survey alone.
- 30%+ of alerts lead to changed behavior.
- 10 paid users or 2 paid coaches within 30 days.

## Data model
- User: role, vocal range, schedule, consent, coach links.
- Session: timestamp, type, duration, context, device.
- AudioFeatureSet: pitch, intensity, jitter, shimmer, HNR, spectral tilt, cepstral peak prominence, derived only.
- Baseline: rolling personalized feature distributions.
- StrainScore: load, deviation, confidence, reason codes.
- SymptomReport: hoarseness, pain, fatigue, recovery quality.
- Recommendation: status, protocol, expiration, accepted/ignored.

## AI/model strategy
Start deterministic + interpretable: signal processing and statistical personal baselines. Add ML only after labeled longitudinal data exists. Use on-device extraction where possible; server model receives derived features. LLMs can explain recommendations, but not compute risk.
