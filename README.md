<p align="center">
  <a href="https://tamanash-chakraborty.vercel.app/"><img src="docs/kolkata.webp" width="100%" alt="Tamanash Chakraborty’s interactive desk at sunset, looking out across the Hooghly towards Howrah Bridge"></a>
</p>

<h1 align="center">Inside My World</h1>

<p align="center">
  <strong>A desk in Kolkata. Five things to touch. Forty-five stories to explore.</strong><br>
  <a href="https://tamanash-chakraborty.vercel.app/"><strong>Enter the room ↗</strong></a> &nbsp; · &nbsp;
  <a href="https://tamanash-chakraborty.vercel.app/#project/lab">Play with particles</a> &nbsp; · &nbsp;
  <a href="https://tamanash-chakraborty.vercel.app/#project/apps">Open the app directory</a> &nbsp; · &nbsp;
  <a href="#architecture">Architecture</a> &nbsp; · &nbsp;
  <a href="#run-locally">Run locally</a>
</p>

## Why I built a room

At our family business, people often walk in with a stack of papers and one question. **What do I need to do next?** That’s the question I ask when I sketch a screen.

I’m Tamanash Chakraborty, a developer and designer studying at Brainware University. I wanted visitors to see where my projects start. The keys on my desk lead to a friend’s bike shop. The badges lead to the students I work with. The monitor opens an experiment you can play with before you read a line of code.

<a href="https://tamanash-chakraborty.vercel.app/#bike"><img src="docs/workshop.webp" width="49%" alt="R.M Bike Point, a motorcycle in a Kolkata workshop alongside the first design sketch"></a>
<a href="https://tamanash-chakraborty.vercel.app/#community"><img src="docs/campus.webp" width="49%" alt="The campus chapter about AWS student outreach at Brainware University"></a>

| [At the workshop ↗](https://tamanash-chakraborty.vercel.app/#bike) | [On campus ↗](https://tamanash-chakraborty.vercel.app/#community) |
| --- | --- |
| A rider booking a service and a rider looking for a part need different first steps. Follow the sketch through to the two paths I built for R.M Bike Point. | I helped more than 100 students find the registration opportunity for Future Builders Connect in Kolkata. The campus chapter follows that outreach into classroom demos and leading our AWS Student Builders Group. |

## Things to try

- **[Scatter the lights](https://tamanash-chakraborty.vercel.app/#project/lab).** Drag with a finger or mouse and release. The Canvas version works without camera access. The [original experiment](https://github.com/Tamanash-009/particle-shaper-ai) uses hand tracking.
- **[Compare phone parts](https://tamanash-chakraborty.vercel.app/#project/GlyphParts).** Switch between battery, display and camera to see how I separated component costs from labour and tax. The example uses illustrative prices.
- **[Take Pulse Ledger offline](https://tamanash-chakraborty.vercel.app/#project/pulse-ledger).** In the simulation, add two expenses, watch the pending count and reconnect. Or [change the quantity in QuickDrop](https://tamanash-chakraborty.vercel.app/#project/quickdrop-pwa) to see the total update.
- **[Search the project book](https://tamanash-chakraborty.vercel.app/#work).** Browse 45 entries across client work, experiments and practice. Each explains the problem and my contribution. The live app directory collects 28 links.
- **[Install the portfolio](https://tamanash-chakraborty.vercel.app/#project/install).** Replay the Howrah Bridge intro, turn on the original Web Audio score, or pause motion. The room respects reduced-motion preferences and sound starts muted.

## Architecture

The home page is prerendered. React handles the room, filters and project dialogs in the browser. Each project has a shareable `#project/<id>` URL, so visitors can open a case study directly and use browser history to return.

```mermaid
flowchart TD
    A["Next.js App Router"] --> B["Interactive room"]
    D["Project data"] --> B
    B --> C["Canvas and Web Audio"]
    B --> E["Project brief"]
    E --> F["POST /api/briefs"]
    F --> G["Validate and check limits"]
    G --> H[("Private Vercel Blob")]
    H -->|After save| I["FormSubmit email"]
```

**What happens offline?** [The service worker](pwa/sw.ts) tries the network for the home page and falls back to a cached React build if the request fails. The [PWA build script](scripts/build-pwa.mts) hashes the worker and its assets together to version the cache. After the first successful install, the room and project notes are available offline. This public version links to my CV on the live site. The CV, external apps and new enquiries need a connection.

**What happens to a brief?** The [submission route](app/api/briefs/route.ts) validates the four-step form with Zod, checks a honeypot and applies an hourly limit. It saves the brief privately before asking [FormSubmit](lib/notify.ts) to send an email. If email fails, the saved copy remains in storage. The owner dashboard and its private read endpoint are outside this public repository.

## Tech stack

| Layer | Tools | Where to look |
| --- | --- | --- |
| Interface | Next.js 16 App Router, React 19, strict TypeScript | [Page](app/page.tsx) · [Project views](app/work.tsx) |
| Illustration and motion | Responsive WebP artwork, CSS, SVG, Lucide React | [Styles](app/globals.css) · [Intro](app/launch.tsx) |
| Interaction | Canvas 2D, Pointer Events, Web Audio API | [Particle and sound engines](app/effects.tsx) |
| Offline build | Vite, Sharp, Service Worker, Cache Storage | [Entry point](pwa/offline.tsx) · [Manifest](public/manifest.webmanifest) |
| Enquiries | Next.js Route Handlers, Zod, Vercel Blob, FormSubmit | [Form](app/brief.tsx) · [Routes](app/api) |

## Run locally

Use **Node.js 24** and npm. The portfolio opens without accounts or API keys.

```bash
git clone https://github.com/Tamanash-009/inside-my-world.git
cd inside-my-world
npm ci
npm run dev
```

Visit [localhost:3000](http://localhost:3000). To change the project list, roles or social links, start with [app/data.ts](app/data.ts). The workshop and campus narratives live in [app/work.tsx](app/work.tsx).

### Before publishing changes

```bash
npm run pwa
npm run typecheck
npm run build
npm start
```

Run `npm run pwa` after changing client code, styles or artwork. Commit the refreshed files in `public/` so installed copies get the same experience as the website. To check the fallback, open the production build, wait for the offline confirmation in **Install app**, switch the browser to offline mode and reload the home page.

<details>
<summary><strong>Enable enquiries on your own deployment</strong></summary>

Create a private Vercel Blob store and set the variable below in your deployment environment. For local development, copy [.env.example](.env.example) to `.env.local`. Keep the token server-side.

| Variable | Purpose |
| --- | --- |
| `BLOB_READ_WRITE_TOKEN` | Read and write private briefs. Without it, submissions return HTTP 503. |

Before submitting a test brief on a fork, change the recipient and origin in [lib/notify.ts](lib/notify.ts), the CV and public contact links in [app/data.ts](app/data.ts) and the canonical URL in [app/layout.tsx](app/layout.tsx). Regenerate the offline bundle. Activate FormSubmit for your own address and domain. Test with fictional data and check storage and mail delivery separately.

</details>

---

<p align="center">
  <strong>Built in Kolkata by Tamanash Chakraborty</strong><br>
  <a href="https://tamanash-chakraborty.vercel.app/#contact">Start a project</a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/tamanashchakraborty/">LinkedIn</a> &nbsp; · &nbsp;
  <a href="https://builder.aws.com/community/@tamanash009">AWS Builder Center</a> &nbsp; · &nbsp;
  <a href="https://medium.com/@chakrabortytamanash">Medium</a> &nbsp; · &nbsp;
  <a href="https://linktr.ee/tamanashchakraborty09">All links</a>
</p>
