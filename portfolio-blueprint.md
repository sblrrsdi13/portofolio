# Personal Portfolio Redesign — Blueprint v1.0

## 1. Tujuan dan batasan
Redesign website portofolio existing menjadi jurnal kreatif digital dengan gaya Playful Scrapbook, Notebook Aesthetic, Neo-Brutalism, Retro Pixel Typography, dan editorial layout. Pertahankan framework, routes, konten profil, project, skill, pengalaman, SEO, kontak, serta seluruh fungsi existing. Jangan membangun ulang dari nol atau menambah backend yang tidak diperlukan.

## 2. Design system
| Token | Nilai |
|---|---|
| Paper | #F5F4EF |
| Ink | #191816 |
| Grid | #909090 |
| Paper line | #DDDDD6 |
| Yellow | #F4C542 |
| Blue | #3155CE |
| Pink | #ED5796 |
| Green | #169E70 |
| Mint | #B4DDCF |
| Orange | #DC8559 |

Font display: Jersey 10 atau VT323; handwritten: Caveat atau Patrick Hand; body: Space Grotesk atau Inter; metadata: IBM Plex Mono. Gunakan maksimal empat keluarga font. Utamakan kontras dan keterbacaan.

```css
:root {
  --paper: #F5F4EF; --ink: #191816; --grid: #909090;
  --paper-line: #DDDDD6; --yellow: #F4C542; --blue: #3155CE;
  --pink: #ED5796; --green: #169E70; --mint: #B4DDCF; --orange: #DC8559;
  --font-display: 'Jersey 10', monospace;
  --font-handwritten: 'Caveat', cursive;
  --font-body: 'Space Grotesk', sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
  --container-width: 1280px; --section-spacing: 120px;
  --border: 1.5px solid var(--ink);
  --shadow-hard: 4px 4px 0 var(--ink);
  --shadow-paper: 3px 5px 10px #00000015;
}
body {
  background-color: var(--grid);
  background-image: linear-gradient(#ffffff40 1px, transparent 1px), linear-gradient(90deg, #ffffff40 1px, transparent 1px);
  background-size: 48px 48px;
}
.notebook-container {
  max-width: var(--container-width);
  margin: 32px auto 0;
  background-color: var(--paper);
  background-image: repeating-linear-gradient(to bottom, transparent 0, transparent 27px, var(--paper-line) 27px, var(--paper-line) 28px);
}
```

## 3. Layout dan section
| Section | Implementasi |
|---|---|
| Navbar | Compact, ikon kecil, active tab kuning, kontak dan sosial existing |
| Hero | Nama pixel besar, outline gambar tangan, sticky notes, doodle, CTA kontak, foto asli jika tersedia |
| About | Jurnal personal, foto polaroid dengan masking tape, caption tulisan tangan, bio asli |
| Skills | Torn-paper tags kuning, hijau, pink, biru; gunakan clip-path dan skill asli |
| Projects | Panel editorial bertab folder, warna solid bergantian, metadata, screenshot asli dan CTA |
| Experience | Timeline catatan personal jika sudah tersedia |
| Playground | Koleksi eksperimen asli jika tersedia |
| Contact | Sticky note atau postcard, pertahankan form dan link kontak |
| Footer | Minimal, personal, copyright existing |

### Hierarki visual
Outer grid abu-abu > notebook off-white bergaris > navbar > hero terpusat > about dengan foto di kedua sisi > skill tags > project panels bertumpuk > section existing lainnya > contact > footer. Gunakan whitespace yang lega dan asimetri terkontrol. Project panel desktop menempatkan teks dan screenshot berdampingan; mobile bertumpuk. Jangan gunakan grid kartu SaaS generik.

## 4. Komponen reusable
NotebookContainer, GridBackground, PixelHeading, StickyNote, PolaroidFrame, MaskingTape, HandDrawnArrow, DoodleSticker, TornPaperTag, FolderTab, ProjectShowcase, NavigationTab, ContactPostcard. Sesuaikan dengan struktur dan naming convention existing; hindari abstraksi yang tidak perlu.

## 5. Animasi
Pixel text reveal, sticker pop-in, floating doodles ringan, polaroid hover meluruskan foto, paper tag hover, folder tab movement, project scroll reveal, hand-drawn line animation, button press. Utamakan CSS dan library existing; hormati prefers-reduced-motion.

## 6. Responsive
| Elemen | Desktop | Mobile |
|---|---|---|
| Outer margin | 32–48px | 8–12px |
| Nama hero | 100–160px | 56–80px, adaptif dengan clamp() |
| Navbar | Horizontal | Menu compact |
| About | Foto kiri dan kanan | Bertumpuk |
| Skills | Multi-column | Flex wrap |
| Projects | Teks dan gambar sejajar | Single column |
| Spacing | 100–120px | 56–80px |
| Dekorasi | Lengkap | Disederhanakan |

Tidak boleh ada horizontal overflow atau dekorasi menutupi konten penting. Pastikan navigasi keyboard, fokus terlihat, target sentuh memadai, alt text, semantic HTML, kontras, lazy loading gambar di bawah fold dan pencegahan layout shift.

## 7. Workflow
1. Audit repository, routes, konten, dependencies, dan fungsi existing.
2. Buat implementation plan dan design tokens.
3. Implementasi notebook/grid, navbar dan hero.
4. Redesign about, skills dan project showcase.
5. Redesign section existing lainnya.
6. Tambahkan dekorasi, animasi dan responsive behavior.
7. Jalankan lint, type-check, test dan production build yang tersedia.
8. Review visual terhadap gambar referensi dan perbaiki regresi.

## 8. Acceptance criteria
- [ ] Notebook bergaris, outer grid, pixel hero, handwritten notes dan folder projects terlihat jelas.
- [ ] Semua konten, routes, kontak, fungsi dan stack existing dipertahankan.
- [ ] Tidak ada data pribadi, project, screenshot atau skill fiktif.
- [ ] Mobile dan desktop berfungsi tanpa overflow.
- [ ] Keyboard, focus, contrast dan reduced motion didukung.
- [ ] Build dan pemeriksaan kode yang tersedia berhasil.
- [ ] Tidak memakai glassmorphism, gradient-heavy backgrounds atau generic SaaS cards.

## 9. Catatan
Blueprint mengacu pada gambar referensi yang diberikan pengguna. Palet dan font adalah usulan, bukan ekstraksi presisi. Source code website belum diperiksa; keputusan implementasi akhir mengikuti audit repository. Gunakan aset original dan foto/project milik pengguna, bukan aset milik website referensi.
