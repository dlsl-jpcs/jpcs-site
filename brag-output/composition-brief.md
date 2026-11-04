# Hyperframes Composition Brief: JPCS DLSL

## Objective
Create a short launch-style brag video for the Junior Philippine Computer Society — De La Salle Lipa site.

## Output
- Composition directory: `brag-output/composition/`
- Rendered video: `brag-output/brag.mp4`
- Format: landscape — 1920x1080
- Duration: 21.3s

## Source Material
- Project root: `C:\PROJECTS\jpcs-site`
- Primary files read: `app/page.tsx`, `app/globals.css`, `components/Hero.tsx`, `components/Banner.tsx`, `components/about/Main.tsx`, `components/about/MissionVision.tsx`, `components/ProjectsEvents.tsx`, `components/chat/ChatPanel.tsx`, `data/about.ts`, `data/programs.ts`
- Product name: JPCS — Junior Philippine Computer Society, De La Salle Lipa
- Tagline / strongest claim: "Exploring limitless opportunities through innovation"; Judy: "I may move slow, but I know a lot"
- Key UI or visual moment to recreate: the Judy chat panel (quick reply → typing dots → program answer); the tilted neon pill; scramble-decoded heading
- Copy that must appear verbatim:
  - Exploring limitless opportunities through innovation
  - Junior Philippine Computer Society / De La Salle Lipa
  - // 01 — about · Shaping the future of Technology
  - // 02 — mission && vision · Our Mission · Community, Development, Equality, Justice, Impact
  - Hi, I'm Judy, the JPCS sloth! 🦥 What are you curious about?
  - What programs are under JPCS?
  - BSCS Computer Science · BSIT Information Technology · ACT Computer Technology
  - I may move slow, but I know a lot.

## Creative Direction
- Tone preset: default
- Creative direction: terminal boot sequence, fast and crisp, with a slow sloth as the punchline
- Interpretation: quick entrances (0.3–0.5s) with honest holds; humor from the sloth contrast; no chaos
- Angle: see `brag-plan.md`
- Hook: typed hero tagline on a navy grid, plus a dim `// built by students. guided by a sloth.`
- Outro / punchline: logo + name, then Judy's line "I may move slow, but I know a lot."
- Avoid: generic SaaS language, abstract filler, showing real officer photos or names

## Visual Identity
- Background: `#0b132b` navy, `#111111` charcoal, `#ffffff` panels
- Text: `#ffffff` on dark, `#0b132b` on light
- Accent: `#c4ff47` neon
- Display font: Plus Jakarta Sans 800; body/mono: JetBrains Mono
- Visual references: 4rem faint grid, tilted neon pill, mono section tags, rounded-top white panel, marquee strips

## Storyboard
Use `brag-plan.md` as the contract.
1. Boot — 0–3.55s — typed tagline + dim joke line
2. Reveal — 3.55–7.35s — name, neon pill, two marquee strips
3. Site decodes — 6.9–11.47s — white panel, scrambled "Technology", Mission card with 5 pillar chips one by one
4. Judy answers — 11.47–18.55s — chat flow with simulated click and three program rows
5. Outro — 18.55–21.3s — logo, name, Judy's line, fade

## Audio
- Audio role: warm rhythmic bed with sparse motion-matched accents
- Audio arc: keypress ticks → soft impact on the pill → drops on pillars → click and card slides in Judy → one bell on the logo
- Music: `assets/music/happy-beats-business-moves-vol-10-by-ende-dot-app.mp3`, ~0.32 volume, fade-out the last 1.2s
- Music cue guidance: preset `cues/happy-beats-business-moves-vol-10-by-ende-dot-app.music-cues.md` (~110 BPM). Cuts at 3.55 / 7.35 / 11.47 / 18.55; click at 14.73; Judy's reply at 15.82; logo at 18.55 (strong cues)
- Audio-reactive treatment: subtle (grid/pill glow breathing); extraction attempted if tooling allows, otherwise documented as skipped
- SFX selection guidance: low-HF-risk families, keyboard ticks for typed text, card/drop for sequential items, mouse click for the cursor, one bell for the logo
- SFX files copied to `composition/assets/sfx/`

## Hyperframes Instructions
Hyperframes skills were not installed in this environment, so the composition follows the CLI's own docs (`npx hyperframes docs`) and is gated by `npx hyperframes check`.
- Show real UI/copy from the project (done: chat panel, headings, pill, tags).
- Keep all text readable; keep 15–25s; include the planned audio layer.
- Run `hyperframes check` before render; render locally only.
