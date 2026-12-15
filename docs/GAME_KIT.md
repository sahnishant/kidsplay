# KidsPlay Game Kit — start with existing building blocks

This is a quickstart for the existing content compiler and reusable interaction engines, not a new SDK or runtime.

## Your first activity

1. Use Node.js 22. Follow [the verified game tutorial](GAME_TUTORIAL.md) to install dependencies and run the app.
2. Choose an objective and existing canonical concept. Read [learning contributions](LEARNING_CONTRIBUTIONS.md).
3. Find a matching mechanic in [engine manifest](../content/engines/manifest.json). Start with the animal-home example in [recipes](../content/recipes/animal-home-story-activities.json). Reuse its existing knowledge rows; do not edit generated questions directly.
4. Create a unique recipe ID, select existing entry IDs and write an original prompt. Add the reference to the appropriate existing pack only after compiling successfully.
5. Run the existing compiler and verifier.

```sh
npm run compile:content
node scripts/verify-game-tutorial.mjs
npm run validate:pack-composition
npm run check
```

The tutorial verifier checks the existing tutorial contract, not every new recipe. Add focused tests for your own activity and follow the tutorial for affected browser journeys. A new activity needs accurate rights/provenance, accessibility, independent/assisted evidence handling and appropriate educational review. A prototype or draft must not masquerade as a released, reviewed game.

For a real first task see [#332](https://github.com/sahnishant/kidsplay/issues/332). Educators may submit a design and answer examples without writing code. The read-only recipe inspector below reuses the production formatter; no separate content schema is introduced.

## Develop from a browser

A Node 22 devcontainer is provided for GitHub Codespaces or VS Code Dev Containers. Create a codespace from your fork, then run `npm ci` and `npm run dev -- --host 0.0.0.0`. Open forwarded port 5173; keep it private. Codespaces quotas and charges depend on your account. No public deployment, paid API or child account is required. If Linux optional native dependencies are missing, use the existing pinned-version remediation in [public demo CI](../.github/workflows/public-demo-candidate.yml) rather than changing the lockfile. This configuration is a candidate until an actual fresh Codespaces session has been verified.

## Inspect a recipe before changing the game catalogue

Use the local Node-only inspector without starting Vite or installing extra dependencies:

```sh
node scripts/preview-activity.mjs content/recipes/animal-home-story-activities.json
node --test scripts/preview-activity.test.mjs
```

Pass an optional recipe ID if a JSON file contains multiple recipes. You can copy an existing recipe into a separate scratch file, edit the prompt or selected canonical rows, and inspect the result using the same command. The tool prints formatter output, canonical answer IDs, knowledge references and eligible engines, and rejects invalid inputs. It does not write any source or generated files, register a game, or launch a child-facing player. This is an author-facing inspector, not the planned visual editor. Complete normal compilation, focused gameplay tests, review and rights clearance before proposing a production change. Generated knowledge sources may require the normal content compilation first.

## Visual activity workshop (local authoring)

Run `node scripts/activity-editor.mjs` and open http://127.0.0.1:4178/ on your computer. Select animal homes, animal young ones or plant parts, select matching or memory, choose 2–6 canonical entries, write an original prompt and inspect the compiled answer references. Download the draft JSON and use the existing contribution process for integration. The workshop binds only to loopback, requires no dependencies or API keys, writes no repo files, and is not included in the child-facing web build. This is a bounded visual recipe editor, not a new gameplay renderer. Run `node --test scripts/activity-editor.test.mjs scripts/preview-activity.test.mjs` for focused tests.
