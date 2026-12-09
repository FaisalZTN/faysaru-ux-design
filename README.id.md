# Faysaru UX Design Intelligence

![Faysaru UX Design Intelligence](assets/banner.png)

[English README](README.md) · [Panduan instalasi](GUIDE.id.md) · [Riwayat versi](CHANGELOG.md)

Faysaru merupakan custom skill untuk Codex yang membantu audit, perancangan, implementasi, dan review UI/UX berdasarkan 25 Laws of UX. Skill ini menjaga identitas visual dan fungsi yang sudah ada; bukan tema UI otomatis atau layanan pemantauan.

## Fitur

- Psikologi desain, 25 Laws of UX, serta 10 heuristik Nielsen.
- Sistem desain, hierarki, tipografi, warna, layout responsif dan aksesibilitas.
- Panduan Journal/artikel ilmiah, latihan, ujian CBT dan halaman hasil.
- Audit berbasis bukti, pemeriksaan regresi dan laporan pengujian.

## Pemasangan

1. Unduh `skill.zip` dari [Releases](https://github.com/FaisalZTN/faysaru-ux-design/releases) setelah rilis tersedia, atau unduh source repository.
2. Ekstrak folder `faysaru-ux-design`. Dari source repository, folder berada di `skills/faysaru-ux-design`.
3. Salin ke `.agents/skills/` pada root proyek. Pastikan file `.agents/skills/faysaru-ux-design/SKILL.md` tersedia.
4. Buka sesi Codex baru dan panggil skill:

```text
$faysaru-ux-design Audit halaman ini berdasarkan Laws of UX. Berikan bukti, prioritas masalah, dan usulan perbaikan. Jangan ubah file.
```

Untuk semua proyek, folder skill dapat ditempatkan di `~/.agents/skills/`. Lihat [panduan pengguna](GUIDE.id.md) untuk memasang dengan Node.js, memperbarui, mencadangkan, dan menghapus skill.

## Contoh penggunaan

```text
$faysaru-ux-design Redesign dashboard sesuai identitas visual proyek, uji responsivitas dan pertahankan fungsi.
```

```text
$faysaru-ux-design Review halaman ujian. Jangan ubah timer, jawaban, perhitungan skor, dan mekanisme pemulihan sesi.
```

## Pemberitahuan update

Pada repository GitHub, klik **Watch > Custom > Releases > Apply**. Ketika maintainer menerbitkan release baru, GitHub dapat mengirim notifikasi sesuai pengaturan akunmu. Baca changelog, cadangkan folder skill yang lama, lalu ganti dengan versi baru dan buka sesi Codex baru. Gunakan perintah `check-update` untuk memeriksa rilis stabil terbaru secara manual.

## Batasan

Skill tidak memberi izin tambahan untuk commit, push, merge atau deployment. Penilaian UX bukan sertifikasi WCAG atau hasil penelitian pengguna. Hasil tetap bergantung pada kemampuan agen, kualitas pengujian, dan proyek. Lihat [kredit sumber](README.md#credits) dan [lisensi MIT](LICENSE).
