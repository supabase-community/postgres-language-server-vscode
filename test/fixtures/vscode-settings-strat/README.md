# VSCode Settings Strategy

A bread-and-butter project with a `postgres-language-server.jsonc` on top level and SQL files in the `test` folder.
The goal is to let the `.vscode/settings.json` point to a binary and have that config working correctly.

## Expectations

The extension should recognize the `postgres-language-server.jsonc` file and connect with the right database. It should work when opening the `src/test.sql` file.

## Test protocol

### Via VSCode Settings

0. Follow the instructions in `GLOBAL_SETUP.md`.
1. Download a matching [postgres-language-server binary](https://github.com/supabase-community/postgres-language-server/releases/latest) and move it into `./bin`.
2. Open the `.vscode/settings.json` and point to the binary, either via an absolute path or a relative path.
3. You should not be prompted for any binary installations.
4. The extension should work when you open the `src/test.sql` file.
