# Panduan pengguna

[English](GUIDE.md) · [Fitur dan contoh](README.id.md)

## Pasang dengan installer

Gunakan Node.js 22 atau lebih baru. Unduh dan ekstrak arsip source dari [rilis](https://github.com/FaisalZTN/faysaru-ux-design/releases) yang dipilih atau clone tag rilisnya. Tinjau source sebelum menjalankan installer. Dari root proyek tujuan:

```sh
node "/lokasi/source-faysaru/scripts/skill.mjs" install
node "/lokasi/source-faysaru/scripts/skill.mjs" status
```

Ganti path dalam tanda kutip dengan lokasi sebenarnya, misalnya `"C:/Users/nama/Downloads/source-faysaru/scripts/skill.mjs"` pada Windows. Installer memakai `.agents/skills/faysaru-ux-design` di proyek aktif. Tambahkan `--global` ke setiap perintah untuk memasang ke `~/.agents/skills/faysaru-ux-design`.

## Pasang manual dari skill.zip

1. Unduh `skill.zip` dan `SHA256SUMS` dari rilis yang sama. Bandingkan hasil `Get-FileHash ./skill.zip -Algorithm SHA256` di PowerShell, `sha256sum skill.zip` di Linux, atau `shasum -a 256 skill.zip` di macOS.
2. Ekstrak ZIP dan salin seluruh folder `faysaru-ux-design` ke `.agents/skills/` di proyek atau folder home. Jika sudah terpasang, pindahkan versi lama ke luar direktori penemuan skill sebelum menggantinya. Jika memakai folder source `skills/faysaru-ux-design`, sertakan salinan `LICENSE` dari root repositori.

## Verifikasi di Codex

Pastikan folder tujuan memiliki `SKILL.md`, `agents/openai.yaml`, `references/`, dan `VERSION`. Buka sesi Codex baru di proyek tujuan, lalu jalankan:

```text
$faysaru-ux-design Jelaskan alur audit dan modul referensi yang relevan. Jangan ubah file.
```

Jika skill belum muncul, periksa direktori proyek dan lokasi `SKILL.md`. Kamu juga dapat memberi Codex path file tersebut secara langsung.

## Perbarui atau hapus

Jalankan `check-update` untuk membandingkan versi yang dipasang oleh installer dengan rilis stabil terbaru. Perintah ini hanya mengambil metadata rilis dari GitHub dan menampilkan tautannya. Untuk notifikasi GitHub, pilih **Watch → Custom → Releases → Apply**.

- **Perbarui.** Jalankan `node "/lokasi/source-baru/scripts/skill.mjs" update` dari proyek tujuan. Installer menyiapkan versi baru dan menyimpan salinan lama sebelum mengganti skill. Versi yang sama dibiarkan apa adanya. Penurunan versi ditolak.
- **Hapus.** Jalankan `node "/lokasi/source-faysaru/scripts/skill.mjs" uninstall`. Installer memindahkan folder skill beserta perubahan lokalnya ke cadangan. Gunakan `--global` pada kedua perintah jika pemasangan bersifat global.
- **Pulihkan.** Installer menampilkan path cadangan di `.agents/faysaru-ux-design-backups/`. Pindahkan pemasangan aktif terlebih dahulu, kemudian kembalikan folder `faysaru-ux-design` dari cadangan ke `.agents/skills/` pada cakupan yang sama.
- **Pemasangan manual.** Pindahkan folder skill yang lama ke luar direktori penemuan skill sebelum menghapus, mengganti, atau beralih ke installer.

Buka kembali sesi Codex setelah mengganti file. Jika proses terhenti dan meninggalkan kunci, pastikan proses installer sudah berhenti dan periksa cadangan terakhir sebelum menghapus direktori kosong `.agents/.faysaru-ux-design.lock`.
