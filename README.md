# KidsPlay — Learn through play

**A community-built learning playground for children. Play, explore, discover and learn.**

KidsPlay makes learning an adventure through interactive worlds, stories, puzzles, hands-on games and guided discovery. It is designed for children, families, teachers and schools, with an offline-first, lightweight runtime and reusable educational building blocks.

Our mission is to make foundational learning freely accessible and enjoyable, including on modest devices and without a constant internet connection. Optional structured goal programmes, diagnostics and mock assessments may be offered separately; the open software and foundational learning mission are not dependent on purchasing them.

[**Play KidsPlay online**](https://sahnishant.github.io/kidsplay/) · [Run locally](#get-started) · [Learning experiences](#learning-experiences) · [Contribute](CONTRIBUTING.md) · [Project roadmap](docs/OPEN_LEARNING_ROADMAP.md) · [Safety](docs/CHILD_SAFETY.md) · [Privacy](docs/PRIVACY.md) · [Licence](LICENSE_SCOPE.md)

## Learning experiences

| Explore | Examples in the repository |
| --- | --- |
| First Play | Touch, listen, find, sort and match; pre-reader visual choices |
| Adventure | Forest Explorer, guided missions, assembly and discovery |
| Play | Counting, fractions, mazes, memory pairs, crosswords, word searches, tracing and sequencing |
| Learn About | Topic exploration through Earth, Lion and Fire Station |
| Stories | Narrated stories, reading/listening and resume |
| Literacy | Vocabulary, phonics, word building and sound-first progression |
| Curriculum companions | Independently authored learning graph and My Bicycle pilot; alignment and assessment tooling |

These are implemented surfaces, mechanics or pilots, not a claim that every activity has been human-reviewed or shipped. Some experiences and curriculum mappings remain under development or editorial review. See [the live tracker](https://github.com/sahnishant/kidsplay/issues/1), [gameplay programme](https://github.com/sahnishant/kidsplay/issues/210) and [Android acceptance](https://github.com/sahnishant/kidsplay/issues/33). KidsPlay is independent of curriculum publishers and examination bodies.

## Explore, teach and contribute

[Learning catalogue](docs/LEARNING_CATALOGUE.md) · [Create your first game](docs/GAME_TUTORIAL.md) · [Parents and teachers](docs/PARENTS_AND_TEACHERS.md) · [Printable activities](docs/PRINTABLE_ACTIVITIES.md) · [Language contributions](docs/LANGUAGE_CONTRIBUTIONS.md)

[Browser and Android release instructions](docs/PUBLIC_RELEASE.md) · [Release audit](docs/RELEASE_AUDIT.md)

The browser candidate build and representative synthetic child journey passed at revision 9c42328. [Download the tested web candidate](https://github.com/sahnishant/kidsplay/actions/runs/49329620298/artifacts/16776842062) or [view full-resolution screenshot artifacts](https://github.com/sahnishant/kidsplay/actions/runs/49329620298/artifacts/16775533394). [Download the tested Android debug candidate](https://github.com/sahnishant/kidsplay/actions/runs/49329620304/artifacts/16777755567) for evaluation. The [public installable web preview](https://sahnishant.github.io/kidsplay/) is live; the [deployment record](https://github.com/sahnishant/kidsplay/actions/runs/49338632749) identifies the tested revision. A distribution-signed Android release remains pending.

![Actual First Play gameplay from the browser candidate](docs/screenshots/first-play.webp)

[Capture provenance and screenshots](docs/SCREENSHOTS.md). Android debug candidates are available from successful [Android CI runs](https://github.com/sahnishant/kidsplay/actions/workflows/android-debug.yml), subject to exact-head acceptance.

## Web installation and hosting

Open the [live web preview](https://sahnishant.github.io/kidsplay/) in a supported browser and use Install app / Add to Home Screen. Offline assets are prepared on the first online visit. See [web release instructions](docs/PUBLIC_RELEASE.md). Physical-device acceptance, full content-rights clearance and a stable release remain separate.

## Get started

Requirements: Git, Node.js 22 (as used in CI), npm.

```sh
git clone https://github.com/sahnishant/kidsplay.git
cd kidsplay
npm ci
npm run dev
```

Open the local URL printed by Vite. No paid API key is required for the core local development journey.

```sh
npm run check      # content validation, typecheck, build, bundle budget, behavior tests
npm run build      # native-compatible production runtime
npm run build:web  # installable browser distribution (offline cache candidate)
npm run preview    # preview production build
npx playwright install chromium
npm run test:e2e   # browser journeys
```

Android is the primary packaged target using Capacitor. Follow [Android setup](docs/ANDROID.md) and [device acceptance](docs/ANDROID_BETA_ACCEPTANCE.md). Browser testing is not a substitute for physical device or child acceptance.

## How learning works

```text
Canonical knowledge → profile/planner → formatter/question bank
                    → reusable interaction engine → evaluator → local progress
```

Story, audio and semantic visuals sit above this pipeline; they do not own answer truth. Exploration and listening are valuable in their own right and are not treated as mastery evidence. The same concept can be encountered through many interactions rather than copied into separate fact banks.

- **content/** — canonical knowledge, learnables, questions, profiles, source metadata, scenes and experience definitions
- **src/** — Svelte UI, game engines, plain TypeScript evaluation and learning runtime
- **scripts/** — compilation, validation, reporting and authoring
- **public/** — bundled artwork and audio; see separate rights notices
- **native/** — Android integration
- **tests/** and **e2e/** — behavior and browser tests

Read [architecture](docs/ARCHITECTURE.md), [asset provenance](docs/ASSET_SOURCES.md) and [learning graph](docs/CANONICAL_LEARNING_GRAPH_V2.md). Prefer reusable interactions over bespoke engines and avoid a second progress store, question bank, story graph or audio system.

## Help build KidsPlay

Teachers and parents can suggest learning objectives, independently authored activities, translations, accessibility improvements and feedback on age-appropriate play. Developers can improve interaction engines, offline operation, performance, navigation and tooling. Artists can contribute original or explicitly licensed artwork and audio.

Start with [CONTRIBUTING.md](CONTRIBUTING.md), [learning contribution guide](docs/LEARNING_CONTRIBUTIONS.md) and [open learning roadmap](docs/OPEN_LEARNING_ROADMAP.md). See [open issues](https://github.com/sahnishant/kidsplay/issues) for work already planned. Please do not post identifiable child data or copyrighted textbook material.

## Project governance and status

[Issue #1](https://github.com/sahnishant/kidsplay/issues/1) governs active work; [#174](https://github.com/sahnishant/kidsplay/issues/174) defines play-first product principles; [#210](https://github.com/sahnishant/kidsplay/issues/210) is the operational programme. [Gameplay roadmap](docs/GAMEPLAY_ROADMAP.md) and [work targets](docs/WORK_TARGETS.md) are orientation mirrors, not independent authorities. Check current main and existing PRs before starting a change. Do not reopen merged work based on stale notes. Engineering, integration, human acceptance, audio acceptance and editorial authority remain separate states.

## Licence and child safety

Original KidsPlay software within the [licence scope](LICENSE_SCOPE.md) is MIT-licensed. Educational datasets, third-party artwork, audio and referenced curriculum material have separate rights or are pending clearance; public visibility does not confer permission to reuse every file. See [source policy](docs/ASSET_SOURCES.md) and [licence scope](LICENSE_SCOPE.md).

Our product principles are local-first progress, age-appropriate design, no behavioural advertising, no child-facing public messaging and no manipulative reward loops. These are design commitments, not a certification of legal compliance or an assertion that every build has undergone a privacy audit. Read [child safety](docs/CHILD_SAFETY.md) and [security reporting](SECURITY.md).
