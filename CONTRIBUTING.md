# Contributing

Bug reports, ideas and fixes are welcome, in English or Russian.

## Reporting a bug

Use the [issue forms](https://github.com/HarlordLeg/Effect-studio/issues/new/choose). The hero, the exact item and style names and a screenshot or video are usually enough to reproduce it. Say where you saw it: in the 3D preview, in the game, or both. If you cannot use GitHub, write in [Telegram](https://t.me/harlord_mods).

Security problems go through [SECURITY.md](SECURITY.md), not through a public issue.

## Changing the code

The source is under the [GNU AGPL v3](LICENSE).

1. For anything larger than a fix, open an issue first and agree on the approach.
2. Branch from `main`. One pull request carries one change.
3. Set the project up as described in [Development](README.md#development). [ARCHITECTURE.md](ARCHITECTURE.md) shows where things live.
4. Add a test that fails without your change. New features need tests, and so does every bug fix where a test is practical.
5. Run the checks:

   ```powershell
   npm test
   node tools/build-native.mjs patcher
   npx prettier --check <the files you changed>
   ```

6. Open the pull request and fill in the template. For anything visible, attach a picture from the 3D preview or from the game.

By opening a pull request you confirm that you wrote the change, or have the right to submit it, and that it is published under the project's licence, AGPL-3.0-only.

## Code style

- JavaScript: ES modules, formatted with Prettier (`.prettierrc.json`).
- C#: the standard .NET conventions, nullable reference types on, and no new compiler warnings.
- Comments explain why, not what.
- `public/` is the source of the site and `docs/` is its published copy. Change `public/` first.

## What must not be committed

Game archives and files extracted from them, finished VPKs, user data, tokens, passwords, and private configuration such as `config.json`.
