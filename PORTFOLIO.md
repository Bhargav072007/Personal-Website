# Portfolio preview

Use Node 22 or later. Run `npm ci`, then `npm run dev`. Use the local URL printed by Vite. This public portfolio runs without API credentials.

## Verify and build

- `npm run lint` and `npm run typecheck` check the UI source.
- `npm test` checks content, routes, evidence, the flight benchmark and the three-qubit example.
- `npm run build` writes the static website to dist. Serve it over HTTP with `npm run preview`.
- `npm run build:wix` produces the Wix bundle. See WIX_DEPLOYMENT.md and keep the referenced public assets available under /assets/.

## Editing

The project records, impact numbers, research protocols and VerRes samples live in src/data. Keep the 430 birthdays figure separate from the event tally. Use src/components/casestudies and src/components/research/studies for the long-form pages. The VerRes walkthrough replays a saved public sample. No files are sent for analysis.

The five loss-of-separation cases in /#/research open /#/research/rare-event-ranking?state=N with one-based indices. The 256 combinations use four heading, altitude, speed and offset choices each. The grid and the isometric graphic share the same record order.

The circuit in src/studio/refinement.js computes exact amplitudes for illustrative inputs. The study used sampled measurements. The training circuit and direct search are separate experiments. The supplied portfolio research records distinguish camera-ready corrections from earlier submission numbers. The submitted PDF stays outside the public build.

The signature is an original SVG. The Airbus A350 and derived fallback images are credited in public/assets/aircraft-credit.txt. Keep that file and the footer credit together. The aircraft is illustrative. Its rendered position does not encode an encounter.
