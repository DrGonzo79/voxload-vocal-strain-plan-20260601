# Architecture

## System overview

Mobile-first app with local audio feature extraction, backend baseline/scoring service, recommendations engine, and coach/school dashboard.

## Components

- iOS app: onboarding, audio capture, local DSP, dashboard, journal, reminders.
- Feature extractor: pitch contour, intensity, jitter, shimmer, harmonics-to-noise ratio, spectral tilt, cepstral peak prominence.
- API: authenticated ingestion of derived feature sets and symptom reports.
- Scoring service: personal baseline comparisons, workload accumulation, confidence estimates.
- Recommendation engine: rules + clinician/coach-reviewed recovery protocols.
- Web dashboard: coach/school view, roster risk, trend exports.
- Analytics/observability: calibration, retention, alert outcomes, privacy audits.

## Privacy posture

Default: do not upload raw audio. Store derived features and user-entered context. If raw samples are needed for opt-in model improvement, encrypt at rest, short-retain, and separate from account identity where possible.

## MVP stack

- Swift/React Native for iOS prototype.
- Python/FastAPI scoring service.
- Postgres + pgvector only if similarity search becomes useful.
- Background jobs for weekly reports.
- Static coach report links for pilot simplicity.

## Observability

- Alert precision: red/yellow alerts followed by symptom escalation.
- False reassurance: green status followed by symptom escalation.
- Calibration drift by user segment/device.
- Daily check completion.
- Recommendation acceptance/ignore.
- Export/share usage by coaches.
