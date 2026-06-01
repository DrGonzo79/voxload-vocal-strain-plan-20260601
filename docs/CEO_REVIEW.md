# CEO Review

## Verdict

Proceed to prototype/pilot, but keep the wedge brutally narrow: professional vocal load management, not singing coaching and not medical diagnosis. The market is emotionally resonant and technically feasible, but trust, validation, and liability can kill it.

## Challenges and decisions

### Premise
Challenge: acoustic features may not reliably predict injury risk.  
Decision: claim "strain/readiness signals" only. Validate against next-day symptoms and user behavior before stronger claims.

### ICP
Challenge: "voice professionals" is too broad.  
Decision: start with musical theater performers and VO actors with repeatable sessions; expand to coaches and schools after proof.

### Wedge
Challenge: AirPods/hardware positioning slows adoption.  
Decision: iOS microphone MVP first. AirPods/device kit becomes optional $99 frontend after demand.

### GTM
Challenge: TikTok virality alone creates hobbyists, not payers.  
Decision: combine creator content with vocal coach partnerships, theater schools, and VO communities. Coach referral is the trust channel.

### Economics
Challenge: $20/month B2C churn could be high outside performance seasons.  
Decision: add coach/team/school accounts and seasonal pause/resume. B2B/B2B2C should become the durable revenue layer.

### Moat
Challenge: audio feature extraction is copyable.  
Decision: moat must be personal baselines + longitudinal labeled outcomes + coach workflows + trusted clinical/vocal pedagogy partnerships.

### Architecture
Challenge: audio privacy and biometric sensitivity are real.  
Decision: process locally where possible, upload derived features by default, encrypt raw samples only when user opts into model improvement.

### Observability
Challenge: false confidence is dangerous.  
Decision: track calibration error, alert precision, user overrides, false positives/negatives, and post-alert symptom outcomes.

### Failure modes
- Users ignore alerts because gigs matter more than rest.
- App over-alerts and becomes noise.
- App under-alerts and creates liability.
- Coaches view it as replacing their judgment.
- Medical/diagnostic claims attract regulatory risk.

## Improvements applied

- Changed MVP from AirPods-first to phone-mic-first.
- Made coach/school accounts part of economics rather than afterthought.
- Added privacy-by-design architecture and medical-claim boundaries.
- Defined pilot success metrics around changed behavior and next-day symptom correlation.
