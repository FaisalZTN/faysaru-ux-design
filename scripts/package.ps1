$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$skillName = 'faysaru-ux-design'
$skill = Join-Path $root "skills/$skillName"
$version = (Get-Content -Raw -LiteralPath (Join-Path $root 'VERSION')).Trim()
if ($version -notmatch '^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$') {
    throw "Invalid release version: $version"
}
if ((Get-Content -Raw -LiteralPath (Join-Path $skill 'VERSION')).Trim() -ne $version) {
    throw 'Repository and skill versions differ.'
}

$dist = Join-Path $root 'dist'
New-Item -ItemType Directory -Path $dist -Force | Out-Null
$archivePath = Join-Path $dist 'skill.zip'
$checksumPath = Join-Path $dist 'SHA256SUMS'
$entries = [System.Collections.Generic.SortedDictionary[string,string]]::new([StringComparer]::Ordinal)
foreach ($file in Get-ChildItem -LiteralPath $skill -Recurse -File -Force) {
    $relativePath = [IO.Path]::GetRelativePath($skill, $file.FullName).Replace('\', '/')
    if ($relativePath -cnotmatch '^(SKILL\.md|VERSION|agents/openai\.yaml|references/[a-z-]+\.md)$') {
        throw "Unexpected skill file: $relativePath"
    }
    if ($file.Attributes -band [IO.FileAttributes]::ReparsePoint) {
        throw "Refusing to package a filesystem link: $relativePath"
    }
    $entries.Add("$skillName/$relativePath", $file.FullName)
}
foreach ($required in 'SKILL.md', 'VERSION', 'agents/openai.yaml') {
    if (!$entries.ContainsKey("$skillName/$required")) { throw "Missing skill file: $required" }
}
$entries.Add("$skillName/LICENSE", (Join-Path $root 'LICENSE'))

$tempZip = Join-Path $dist ("skill-" + [Guid]::NewGuid().ToString('N') + '.tmp')
$archive = [IO.Compression.ZipFile]::Open($tempZip, [IO.Compression.ZipArchiveMode]::Create)
try {
    foreach ($item in $entries.GetEnumerator()) {
        $entry = $archive.CreateEntry($item.Key)
        $entry.LastWriteTime = [DateTimeOffset]::new(2000, 1, 1, 0, 0, 0, [TimeSpan]::Zero)
        $inputStream = [IO.File]::OpenRead($item.Value)
        try {
            $zipStream = $entry.Open()
            try {
                $inputStream.CopyTo($zipStream)
            } finally {
                $zipStream.Dispose()
            }
        } finally {
            $inputStream.Dispose()
        }
    }
} finally {
    $archive.Dispose()
}

$archive = [IO.Compression.ZipFile]::OpenRead($tempZip)
try {
    if ($archive.Entries.Count -ne $entries.Count) { throw 'Unexpected ZIP entry count.' }
    foreach ($item in $entries.GetEnumerator()) {
        $stream = $archive.GetEntry($item.Key).Open()
        try {
            $actual = [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($stream))
        } finally {
            $stream.Dispose()
        }
        if ($actual -ne (Get-FileHash -LiteralPath $item.Value).Hash) {
            throw "Packaged file differs: $($item.Key)"
        }
    }
} finally {
    $archive.Dispose()
}
[IO.File]::Move($tempZip, $archivePath, $true)
$hash = (Get-FileHash -LiteralPath $archivePath -Algorithm SHA256).Hash.ToLowerInvariant()
Set-Content -LiteralPath $checksumPath -Value "$hash  skill.zip" -Encoding ascii
Write-Output "Packaged v$version with $($entries.Count) files. SHA-256: $hash"
