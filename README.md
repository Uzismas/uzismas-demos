# uzismas demos

Free pitch demo websites made by [uzismas](https://uzismas-portfolio.vercel.app) for local businesses. Each folder is a standalone static site (HTML + Tailwind CDN + vanilla JS) deployed as its own Vercel project.

Every demo shows a "demo website" bar with a 5-day countdown, a watermark, and locks itself when the countdown ends. The businesses' own phone numbers and LINE IDs are masked.

| Folder | Business type | Live |
|---|---|---|
| `kbrow-demo` | Eyebrow / lip tattoo studio | https://kbrow-demo.vercel.app |
| `artehouse-clinic-demo` | Aesthetic clinic | https://artehouse-clinic-demo.vercel.app |
| `flex-your-abilities-demo` | Pilates studio | https://flex-your-abilities-demo.vercel.app |
| `pk-dance-studio-demo` | Dance studio and rehearsal rooms | https://pk-dance-studio-demo.vercel.app |
| `jact-institute-demo` | Japanese language school | https://jact-institute-demo.vercel.app |

Deploy: run `deploy-demos.ps1` from PowerShell (links each folder to its own Vercel project, deploys, and disconnects Git so pushes never redeploy).
