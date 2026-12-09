# Maintainer release checklist

1. Update both `VERSION` files, the `SKILL.md` heading, and [CHANGELOG.md](../CHANGELOG.md).
2. Run `node --test` and `pwsh -NoProfile -File scripts/package.ps1`. Packaging checks ZIP entries against source, includes the MIT `LICENSE`, and writes `dist/skill.zip` and `dist/SHA256SUMS`.
3. Merge the pull request after validation succeeds on Linux, Windows, and macOS. Verify the resulting commit on `main` and build the release assets from it.
4. Draft the GitHub release with the matching tag (for example, `v1.0.0`) targeting that commit. Use the changelog for release notes. Attach both files from `dist/`.
5. Verify the target commit and assets. After publication, verify the public release page, tag, and downloadable ZIP checksum.
