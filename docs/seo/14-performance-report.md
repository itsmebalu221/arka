# Mobile laboratory comparison · 13 December 2026

Baseline main 14d5bea and the local production candidate, served with next start. [All 18 samples](research/performance.csv). Median of three fresh Chrome Pixel 7 emulation contexts per route. CPU 3× throttling, 65 ms simulated latency, 500,000 bytes/s down, 160,000 up, cache disabled, GTM script stubbed, sampled through 1.6 seconds after load. Measurements in milliseconds, except JS which is encoded KiB. Long tasks are summed durations, distinct from Lighthouse TBT and field INP.

| Page | LCP before → after | CLS | Long tasks before → after | JS before → after |
|---|---:|---:|---:|---:|
| / | 1968 → 1392 | 0 → 0 | 1183 → 924 | 154 → 154 |
| /services/web-application-development | 924 → 940 | 0 → 0 | 395 → 312 | 154 → 155 |
| /blog/web-application-development-guide | 1040 → 964 | 0 → 0 | 365 → 305 | 154 → 154 |

No measured horizontal overflow. A separate homepage run with Lighthouse 13.8.0 default mobile simulation and performance category scored 90 → 91, LCP 1.6 → 1.5 seconds, TBT 390 → 380 ms, CLS 0 → 0. One Lighthouse run per build. The baseline LCP node was the hero stardust layer. The candidate preloads the existing 17 KB WebP on the homepage only. The estimator stays on its own route. Local fonts, responsive covers and animations remain. The small service slowdown and single Lighthouse point are within likely run variability. These observations do not isolate causality.

Field LCP, INP and CLS at p75 are unavailable. Review real mobile sessions against 2.5 seconds, 200 milliseconds and 0.1 respectively. Re-test with consented production tags and profile long tasks before changing the hero, fonts or shared JS again.
