# Contribute to KidsPlay

Welcome! You can improve a child's learning experience without knowing the whole codebase.

## Your first contribution

1. [Play the web preview](https://sahnishant.github.io/kidsplay/) or explore the [learning catalogue](docs/LEARNING_CATALOGUE.md).
2. Choose a [good first issue](https://github.com/sahnishant/kidsplay/contribute). Check for an active claim or PR. For a small unclaimed task, leave a short comment and start without waiting for permission; simple typo fixes can go straight to a PR. Discuss substantial work, new engines or overlapping changes with a maintainer first.
3. For a code change, fork the repo, create a focused branch from current main, and run the commands below. For an educational review or design, you can contribute directly in the issue without installing anything.
4. Open a PR (or submit the review/design in the issue) with your actual validation, limitations and rights/source information. Ask questions on the issue if stuck.

| Path | First task |
| --- | --- |
| Developer | [Game Kit quickstart](docs/GAME_KIT.md) |
| Educator | [Learning contribution guide](docs/LEARNING_CONTRIBUTIONS.md) |
| Translator | [Language guide](docs/LANGUAGE_CONTRIBUTIONS.md) |
| Artist or narrator | [Asset provenance rules](docs/ASSET_SOURCES.md) |
| Parent or tester | [Parent/teacher guide](docs/PARENTS_AND_TEACHERS.md) |
| Accessibility contributor | [Beginner issues](https://github.com/sahnishant/kidsplay/contribute) |

## Local development

Use Git, Node.js 22 and npm.

```sh
git clone https://github.com/sahnishant/kidsplay.git
cd kidsplay
npm ci
npm run dev
```

For a code or content change, start with the relevant focused checks (see [game tutorial](docs/GAME_TUTORIAL.md)). For child-facing changes, run the affected browser journey where possible. `npm run check` is the full repository gate; maintainers and CI still enforce required verification before merge. If you cannot run the full suite locally, say so in the PR. Documentation-only contributions need a review of Markdown, links and examples. Report what was actually executed.

For large changes or new engines, coordinate with an existing issue and current PRs. If you are new to GitHub or get stuck, ask in the issue or [Discussions](https://github.com/sahnishant/kidsplay/discussions). A teacher can post a review, an artist a rights-cleared proposal, and a tester reproducible observations directly in an issue. The internal #1/#174/#210 trackers are useful for maintainers but are not required reading for ordinary starter tasks. Reuse existing contracts rather than creating parallel systems.

## Quality rules

- Play first; avoid unnecessary text, punishment, timers, coins or pressure. Make actions meaningful and mistakes recoverable.
- Reuse canonical knowledge, existing engines, evaluation and progress. Keep content independent of presentation.
- Add age/demand and accessibility considerations, large touch targets, reduced motion and a non-audio alternative where applicable.
- Preserve first-attempt, assisted and exposure-only evidence separately. Do not count a story or exploration as mastery.
- Keep the core runtime offline-capable; avoid unnecessary dependencies and network calls.
- Independently author prompts, facts and visuals. See [learning contributions](docs/LEARNING_CONTRIBUTIONS.md), [asset rules](docs/ASSET_SOURCES.md) and [licensing](LICENSE_SCOPE.md).

Contributions must be yours to submit. First-party software contributions are offered under MIT; educational content must specify a compatible licence and provenance before admission. Follow the [code of conduct](CODE_OF_CONDUCT.md). Report vulnerabilities privately via [SECURITY.md](SECURITY.md).

See [community and recognition](docs/COMMUNITY.md). Adults submit anonymised feedback; children should not need a GitHub account.
