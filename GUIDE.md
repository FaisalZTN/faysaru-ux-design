# User guide

[Bahasa Indonesia](GUIDE.id.md) · [Features and examples](README.md)

## Install with the script

Use Node.js 22 or newer. Download and extract the source archive for your chosen [release](https://github.com/FaisalZTN/faysaru-ux-design/releases) or clone that release tag. Review the source. From the target project's root, run:

```sh
node "/path/to/faysaru-source/scripts/skill.mjs" install
node "/path/to/faysaru-source/scripts/skill.mjs" status
```

Replace the quoted path with the actual path, such as `"C:/Users/you/Downloads/faysaru-source/scripts/skill.mjs"` on Windows. The default destination is `.agents/skills/faysaru-ux-design` under the project. Add `--global` to each command for `~/.agents/skills/faysaru-ux-design`.

## Install manually from skill.zip

1. Download `skill.zip` and `SHA256SUMS` from the same GitHub release. Compare the hash from `Get-FileHash ./skill.zip -Algorithm SHA256` in PowerShell, `sha256sum skill.zip` on Linux, or `shasum -a 256 skill.zip` on macOS.
2. Extract the ZIP and copy the entire `faysaru-ux-design` folder into `.agents/skills/` in your project or home folder. If a copy already exists, move it outside skill discovery before replacing it. You can also copy the repository's `skills/faysaru-ux-design` folder with a copy of the root `LICENSE`.

## Verify in Codex

Confirm the destination includes `SKILL.md`, `agents/openai.yaml`, `references/`, and `VERSION`. Open a fresh Codex session in the target project and run:

```text
$faysaru-ux-design Explain your audit workflow and identify the relevant references. Leave files untouched.
```

If Codex cannot find the skill, check the working directory and the location of `SKILL.md`. You can also provide the exact path to the file.

## Update or remove

Run `check-update` to compare a managed installation against the latest stable GitHub release. The command makes one release metadata request and prints the link. For GitHub notifications, choose **Watch → Custom → Releases → Apply**.

- **Update.** Run `node "/path/to/new-source/scripts/skill.mjs" update` from the target project. The installer stages the new version, saves the previous copy, and replaces the skill. Same-version updates leave the current copy as-is. Downgrades are rejected.
- **Uninstall.** Run `node "/path/to/faysaru-source/scripts/skill.mjs" uninstall`. The installer moves the skill and any local edits to a backup. Use `--global` for global installations in both commands.
- **Restore.** Look for the printed path under `.agents/faysaru-ux-design-backups/`. Move any current installation out first, then move the saved `faysaru-ux-design` directory back under `.agents/skills/` in the same scope.
- **Manual installations.** Move the old directory out of skill discovery to remove it, replace it, or switch to the installer.

Start a new Codex session after replacing or removing the skill. If an interrupted process leaves a lock, confirm the installer has stopped and inspect the last backup before removing the empty `.agents/.faysaru-ux-design.lock` directory.
