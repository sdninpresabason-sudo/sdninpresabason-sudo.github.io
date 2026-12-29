// DAFTAR BERITA - cukup edit file ini.
// Tambah berita: salin CONTOH di bawah, tempel tepat setelah "const newsData = [",
// hapus tanda // di depannya, lalu ganti isinya. Berita paling atas tampil pertama.
// Urutkan dari tanggal paling baru ke paling lama.
// Kategori: Kegiatan, Prestasi, atau Pengumuman.
// Foto: simpan di folder "foto" di sebelah website, lalu tulis img: "foto/nama-foto.webp"
// Isi berita diapit tanda ` (backtick), boleh beberapa paragraf.
//
// {
//     category: "Kegiatan",
//     date: "1 Januari 2027",
//     title: "Judul berita",
//     img: "foto/nama-foto.webp",
//     summary: "Satu kalimat ringkasan.",
//     body: `Isi berita lengkap.`
// },

const newsData = [
{
        category: "Pengumuman",
        date: "28 Desember 2026",
        title: "Kabar Gembira: Tambahan Tunjangan Guru ASND Tahun Anggaran 2026 Sebesar Rp4,75 Triliun",
        img: "foto/tambahan-tunjangan-guru-asnd-2026.jpeg",
        summary: "Kementerian Keuangan resmi mengalokasikan tambahan anggaran sebesar Rp4,75 triliun untuk tunjangan guru ASND menjelang akhir tahun anggaran 2026.",
        body: `ABASON – Menjelang penutupan tahun anggaran 2026, Kementerian Keuangan (Kemenkeu) membawa kabar baik bagi para tenaga pendidik di daerah. Pemerintah secara resmi mengalokasikan tambahan dana sebesar Rp4,75 triliun guna memperkuat anggaran tunjangan bagi guru Aparatur Sipil Negara Daerah (ASND). Berdasarkan keterangan resmi Direktorat Jenderal Perimbangan Keuangan (DJPK) pada 28 Desember 2026, langkah ini diambil untuk menjamin hak-hak finansial para guru dapat diterima secara tepat waktu sesuai kebutuhan masing-masing pemerintah daerah.

Penambahan anggaran yang disalurkan melalui mekanisme Dana Alokasi Khusus (DAK) Nonfisik ini diperuntukkan bagi guru PNS maupun PPPK daerah dengan tiga skema utama:
1. Tunjangan Profesi Guru (TPG): Hak sebesar satu kali gaji pokok bagi pendidik yang telah mengantongi sertifikat pendidik.
2. Tambahan Penghasilan (Tamsil): Bantuan senilai Rp250.000 per bulan yang diberikan kepada guru yang belum tersertifikasi.
3. Tunjangan Khusus Guru (TKG): Apresiasi setara satu kali gaji pokok bagi guru yang mengabdi di daerah dengan kondisi wilayah khusus.

Untuk mendukung kelancaran kebijakan ini, pemerintah turut melakukan sejumlah penyesuaian aturan dan jadwal. Kemenkeu menerbitkan Keputusan Menteri Keuangan (KMK) Nomor 48/MK/PK/2026 sebagai landasan hukum terbaru, sekaligus menggantikan ketentuan sebelumnya yakni KMK Nomor 37/MK/PK/2026. Penambahan pagu dilakukan karena adanya peningkatan kebutuhan pembayaran menyusul pemutakhiran data pendidik oleh Kementerian Pendidikan Dasar dan Menengah (Kemendikdasmen).

Selain itu, tenggat pengajuan rekomendasi penyaluran dari pihak kementerian pendidikan diperpanjang hingga 28 Desember 2026 pukul 17.00 WIB. Kebijakan ini memberi ruang agar proses validasi data di tingkat daerah dapat dirampungkan secara maksimal. Meski demikian, pencairan dana tetap mengacu pada rekomendasi resmi Kemendikdasmen, yang hanya diberikan kepada guru dengan status data valid pada sistem Dapodik dan Info GTK.`
    },
    {
        category: "Kegiatan",
        date: "18 Desember 2026",
        title: "Pembagian Rapor Semester Ganjil Tahun Pelajaran 2026/2027",
        img: "foto/penerimaan-rapor.webp",
        summary: "Rapor semester ganjil telah dibagikan pada Jumat, 18 Desember 2026.",
        body: `ABASON – SD Inpres Abason telah menuntaskan rangkaian evaluasi pembelajaran melalui pembagian rapor hasil belajar semester ganjil pada Jumat, 18 Desember 2026. Kegiatan ini menjadi penanda berakhirnya masa belajar semester pertama sekaligus momentum refleksi bagi peserta didik dan orang tua/wali.

Dalam arahannya, Kepala Sekolah SD Inpres Abason, Ibu Rohayati, S.Pd.SD, mengapresiasi kerja keras seluruh siswa selama satu semester terakhir. Ia menegaskan bahwa capaian akademik yang tertera di dalam rapor hendaknya disikapi secara bijak sebagai bahan evaluasi diri.

"Anak-anakku, selamat atas usaha kalian selama satu semester. Nilai rapor bukan akhir, tetapi bekal untuk belajar lebih baik lagi. Yang sudah baik, pertahankan. Yang belum, jangan berkecil hati," ujar Rohayati.

Selain memberikan motivasi kepada para siswa, ia juga menyampaikan terima kasih kepada orang tua/wali atas sinergi yang terjalin selama proses pembelajaran berlangsung. Menjelang masa libur sekolah, pihak sekolah mengimbau para orang tua untuk tetap menjaga ritme kebiasaan positif anak di rumah.
"Kepada Bapak dan Ibu orang tua/wali, terima kasih atas dukungannya. Mohon dampingi anak-anak selama liburan: ajak membaca, biasakan beribadah, bantu pekerjaan di rumah, dan batasi penggunaan gawai. Selamat berlibur. Sampai jumpa di semester genap dengan semangat baru," tutupnya.
Melalui pesan tersebut, pihak sekolah berharap libur semester kali ini dapat dimanfaatkan secara produktif oleh siswa sehingga mereka siap kembali mengikuti kegiatan belajar mengajar pada semester genap mendatang.`
    },
    {
        category: "Kegiatan",
        date: "17 Desember 2026",
        title: "SD Inpres Abason Susun RKAS Tahun Anggaran 2027, Prioritaskan Intervensi Rapor Pendidikan",
        img: "foto/penyusunan-rkas-2027.webp",
        summary: "SD Inpres Abason menyusun RKAS Tahun Anggaran 2027 dengan pagu BOSP Reguler sebesar Rp57.420.000, memprioritaskan intervensi Rapor Pendidikan dan pengembangan perpustakaan.",
        body: `ABASON – SD Inpres Abason menggelar rapat kerja penyusunan Rencana Kegiatan dan Anggaran Sekolah (RKAS) Tahun Anggaran 2027 pada Kamis, 17 Desember 2026. Rapat yang berlangsung di ruang kelas sekolah tersebut diikuti oleh Kepala Sekolah, Bendahara Sekolah, serta seluruh dewan guru.

Penyusunan RKAS dilakukan secara bersama-sama dengan menampilkan rancangan anggaran melalui layar di depan peserta rapat, sehingga setiap komponen belanja dapat dibahas, dicermati, dan disepakati bersama sebelum ditetapkan. Cara ini dilakukan sebagai wujud transparansi dan akuntabilitas pengelolaan dana sekolah.

Pada Tahun Anggaran 2027, SD Inpres Abason mengelola dana Bantuan Operasional Satuan Pendidikan (BOSP) Reguler dengan total pagu sebesar Rp57.420.000, yang direncanakan diterima dalam dua tahap, masing-masing sebesar Rp28.710.000 atau 50 persen pada setiap tahap.

Dalam rancangan RKAS tersebut, anggaran dialokasikan untuk belanja barang dan jasa sebesar Rp51.678.000 serta belanja modal sebesar Rp5.742.000. Belanja modal seluruhnya digunakan untuk pengembangan perpustakaan melalui pengadaan Buku Kurikulum Merdeka, sesuai ketentuan wajib minimal 10 persen dari pagu.

Salah satu prioritas utama dalam RKAS 2027 adalah Intervensi Rapor Pendidikan dengan alokasi sebesar Rp8.613.000. Anggaran ini direncanakan untuk pertemuan rutin Komunitas Belajar Sekolah dalam membedah modul Pembelajaran Mendalam, workshop penguatan kompetensi guru tentang moderasi beragama dan pencegahan intoleransi, serta workshop manajemen pembelajaran numerasi aktif dan pengelolaan kelompok berdiferensiasi.

Selain itu, anggaran juga dialokasikan untuk pelaksanaan kegiatan pembelajaran dan ekstrakurikuler sebesar Rp5.500.000, yang meliputi kegiatan Pramuka, lomba O2SN dan FLS3N, serta kegiatan HUT RI. Untuk pelaksanaan asesmen dan evaluasi pembelajaran dialokasikan sebesar Rp4.475.000, termasuk dukungan pelaksanaan Tes Kemampuan Akademik (TKA).

Komponen lainnya meliputi pelaksanaan administrasi kegiatan sekolah sebesar Rp15.669.000, pembiayaan langganan daya dan jasa sebesar Rp9.014.000, pemeliharaan sarana dan prasarana sekolah sebesar Rp5.138.000, belanja cetak dan penggandaan sebesar Rp2.869.000, serta pengembangan profesi guru dan tenaga kependidikan melalui kegiatan KKG dan MKKS sebesar Rp400.000.

Penyusunan RKAS ini mengacu pada komponen penggunaan Dana BOS Reguler sesuai Permendikdasmen Nomor 8 Tahun 2026, serta disusun berdasarkan kebutuhan nyata sekolah dan hasil refleksi Rapor Pendidikan, agar setiap rupiah yang dibelanjakan benar-benar berdampak pada peningkatan mutu pembelajaran murid.

Rancangan RKAS Tahun Anggaran 2027 ini selanjutnya akan diketahui oleh Ketua Komite Sekolah, Bapak Nafiq Abu Kasim, Kepala SD Inpres Abason, Ibu Rohayati, S.Pd.SD, dan Bendahara Sekolah, Ibu Hamra, S.Pd, sebelum diajukan untuk pengesahan sesuai ketentuan yang berlaku.

Melalui penyusunan RKAS yang partisipatif dan transparan ini, SD Inpres Abason berharap seluruh program sekolah pada tahun 2027 dapat terlaksana dengan baik, tertib administrasi, dan memberikan manfaat sebesar-besarnya bagi murid.`
    },
    {
        category: "Kegiatan",
        date: "26 November 2026",
        title: "27 Siswa SD Inpres Abason Terima Dana Bantuan Program Indonesia Pintar Tahun 2026",
        img: "foto/penerimaan-pip-2026.webp",
        summary: "Sebanyak 27 siswa SD Inpres Abason menerima Dana Bantuan Program Indonesia Pintar (PIP) Tahun Anggaran 2026 dengan total Rp11.700.000 melalui Bank BRI.",
        body: `ABASON – Sebanyak 27 siswa SD Inpres Abason menerima Dana Bantuan Program Indonesia Pintar (PIP) Tahun Anggaran 2026. Penyerahan bantuan tersebut dilaksanakan pada Kamis, 26 November 2026, di ruang kelas SD Inpres Abason, Desa Abason, Kecamatan Totikum, Kabupaten Banggai Kepulauan, dan diterima langsung oleh orang tua/wali murid.

Dana PIP disalurkan melalui Bank Rakyat Indonesia (BRI) sebagai bank penyalur, dengan pencairan secara kolektif yang dikuasakan kepada Bapak Adrianto Djakaya, S.Pd. Total dana yang diterima oleh siswa SD Inpres Abason pada penyaluran kali ini sebesar Rp11.700.000.

Dari 27 siswa penerima, sebanyak 25 siswa menerima bantuan sebesar Rp450.000 per siswa, sedangkan 2 siswa menerima sebesar Rp225.000 per siswa. Penerima bantuan tersebar dari kelas 2 hingga kelas 6, dengan rincian kelas 2 sebanyak 6 siswa, kelas 3 sebanyak 2 siswa, kelas 4 sebanyak 2 siswa, kelas 5 sebanyak 5 siswa, dan kelas 6 sebanyak 12 siswa.

Program Indonesia Pintar merupakan bantuan dari pemerintah yang bertujuan membantu peserta didik dari keluarga kurang mampu agar tetap dapat mengakses layanan pendidikan, mencegah putus sekolah, serta meringankan biaya personal pendidikan, seperti pembelian perlengkapan sekolah, seragam, buku, dan kebutuhan belajar lainnya.

Dalam kegiatan penyerahan tersebut, orang tua/wali murid tampak antusias dan bersyukur. Mereka menunjukkan buku tabungan PIP yang telah diterima sebagai bukti penyaluran bantuan, kemudian berfoto bersama dewan guru di akhir kegiatan.

Pihak sekolah mengingatkan kepada seluruh orang tua/wali penerima agar dana PIP yang diterima benar-benar dimanfaatkan untuk kebutuhan pendidikan anak, bukan untuk keperluan lain di luar kepentingan sekolah. Dengan bantuan ini, diharapkan tidak ada lagi siswa SD Inpres Abason yang terkendala biaya dalam mengikuti pembelajaran, sehingga mereka dapat belajar dengan lebih semangat dan berprestasi.

Penyaluran Dana PIP Tahun Anggaran 2026 ini menjadi salah satu bentuk perhatian pemerintah terhadap pemerataan pendidikan, khususnya bagi anak-anak di Desa Abason, agar mereka memperoleh kesempatan yang sama untuk mengenyam pendidikan yang layak.`
    },
    {
        category: "Kegiatan",
        date: "19 November 2026",
        title: "SD Inpres Abason Terima Bantuan SIMENULIS, 21 Paket untuk Siswa Kelas I dan II",
        img: "foto/bantuan-simenulis-2026.jpeg",
        summary: "SD Inpres Abason menerima Bantuan SIMENULIS Tahun Anggaran 2026 dari Kemendikdasmen sebanyak 21 paket buku dan alat tulis untuk murid kelas I dan kelas II.",
        body: `ABASON – SD Inpres Abason menerima Bantuan Pemerintah Sarana Keterampilan Menulis Sekolah Dasar atau SIMENULIS Tahun Anggaran 2026 dari Kementerian Pendidikan Dasar dan Menengah (Kemendikdasmen). Bantuan tersebut diterima pada Kamis, 19 November 2026, sebanyak 21 paket yang diperuntukkan bagi murid kelas I dan kelas II.

SIMENULIS adalah program Bantuan Pemerintah Sarana Keterampilan Menulis Sekolah Dasar Tahun Anggaran 2026 dari Kemendikdasmen yang menyediakan paket buku dan alat tulis untuk murid kelas I dan kelas II SD, atau Fase A pada mata pelajaran Bahasa Indonesia. Bantuan ini disalurkan secara transparan melalui Sistem Informasi Pengadaan di Sekolah (SIPLah), agar sekolah membelanjakan perlengkapan sesuai kebutuhan tanpa potongan.

Sekolah penerima bantuan ini adalah sekolah yang terdata di Dapodik, merupakan penerima BOSP Reguler 2026, dan memiliki murid aktif kelas I dan/atau kelas II berdasarkan data cutoff 30 Juni 2026. Secara nasional, program SIMENULIS menyasar 147.743 SD negeri dan swasta di 38 provinsi dan 514 kabupaten/kota di seluruh Indonesia, termasuk SD Inpres Abason di Kabupaten Banggai Kepulauan.

Setiap paket bantuan yang diterima murid berisi buku latihan menulis ukuran B5, yang terdiri dari buku bergaris dua sebanyak 3 buah, buku halus kasar atau bergaris tiga/lima sebanyak 3 buah, buku polos/gambar sebanyak 1 buah, dan buku kotak sedang sebanyak 1 buah.

Selain buku, paket tersebut juga dilengkapi alat tulis pendukung berupa pensil grafit segitiga 2B sebanyak 3 buah, penghapus sebanyak 2 buah, rautan tertutup sebanyak 1 buah, penggaris 30 cm sebanyak 1 buah, serta pensil warna 12 warna sebanyak 1 set.

Bantuan ini diharapkan dapat mendukung keterampilan menulis permulaan murid kelas I dan kelas II, mulai dari melatih memegang pensil dengan benar, menulis huruf dan angka mengikuti garis, hingga menuangkan gagasan melalui gambar dan tulisan sederhana.

Dengan adanya paket buku dan alat tulis ini, orang tua murid juga terbantu karena tidak perlu lagi membeli perlengkapan menulis secara terpisah. Murid pun dapat belajar menulis dengan lebih semangat karena memiliki perlengkapan yang lengkap dan seragam.

Pihak sekolah mengingatkan agar seluruh murid penerima menjaga dan memanfaatkan bantuan SIMENULIS ini dengan sebaik-baiknya untuk kegiatan belajar, baik di sekolah maupun di rumah, sehingga tujuan program untuk meningkatkan keterampilan menulis anak Indonesia sejak dini dapat tercapai.`
    },
    {
        category: "Prestasi",
        date: "1 Oktober 2026",
        title: "Rapor Pendidikan 2026 Dirilis, Literasi dan Numerasi SD Inpres Abason Melonjak ke Kategori Baik",
        img: "foto/rapor-pendidikan-2026.webp",
        summary: "Literasi naik dari 58,33% menjadi 91,67% dan numerasi naik dari 50% menjadi 75%, keduanya masuk kategori Baik pada Rapor Pendidikan 2026.",
        body: `ABASON – Rapor Pendidikan Tahun 2026 resmi dirilis pada Kamis, 1 Oktober 2026. Bagi keluarga besar SD Inpres Abason, rilis tahun ini membawa kabar menggembirakan. Dua indikator utama hasil belajar murid, yakni kemampuan literasi dan numerasi, sama-sama mengalami kenaikan signifikan dan kini berada pada kategori Baik.

Pada indikator kemampuan literasi, sebanyak 91,67% murid SD Inpres Abason telah mencapai kompetensi minimum, naik 33,34 poin dari tahun sebelumnya yang berada di angka 58,33% dengan kategori Sedang. Kenaikan ini menempatkan SD Inpres Abason pada peringkat atas (1-20%), baik di tingkat kabupaten maupun secara nasional.

Yang lebih membanggakan, tidak ada lagi murid yang berada pada kelompok jauh di bawah kompetensi minimum literasi. Proporsi murid di bawah kompetensi minimum pun turun dari 33,33% menjadi hanya 8,33%. Skor rerata literasi ikut naik dari 53,33 menjadi 63,2.

Kenaikan serupa terjadi pada kemampuan numerasi. Sebanyak 75% murid telah mencapai kompetensi minimum, naik 25 poin dari 50% pada tahun sebelumnya, sehingga kategorinya meningkat dari Sedang menjadi Baik. SD Inpres Abason kini berada pada peringkat atas (1-20%) di tingkat kabupaten untuk indikator numerasi. Skor rerata numerasi naik dari 42,51 menjadi 50,95, dan proporsi murid yang jauh di bawah kompetensi minimum turun dari 33,33% menjadi 8,33%.

Selain hasil belajar, indikator karakter murid berada pada kategori Baik dengan skor 61,26. Kualitas pembelajaran juga tercatat Baik dengan skor 63, didukung oleh refleksi dan perbaikan pembelajaran oleh guru yang naik menjadi 73,49 serta kepemimpinan instruksional kepala sekolah yang naik menjadi 76,9.

Sejumlah indikator iklim sekolah turut menunjukkan perbaikan. Iklim inklusivitas naik menjadi 67,91, iklim kebinekaan naik menjadi 68,01, dan kesiapsiagaan bencana dan perubahan iklim naik menjadi 73,65.

Meski demikian, Rapor Pendidikan 2026 juga memberikan catatan untuk perbaikan. Iklim keamanan satuan pendidikan, meskipun masih berkategori Baik dengan skor 70,25, tercatat turun dari tahun sebelumnya dan akan menjadi salah satu fokus pembenahan sekolah ke depan.

Kepala SD Inpres Abason, Ibu Rohayati, S.Pd.SD, menyampaikan rasa syukur atas capaian tersebut.

"Alhamdulillah, ini adalah buah kerja keras bersama. Tahun lalu literasi dan numerasi kita masih kategori Sedang, tahun ini keduanya naik menjadi Baik. Terima kasih kepada Bapak/Ibu guru yang terus berbenah dalam pembelajaran, serta orang tua yang mendampingi anak-anak belajar di rumah," ujar Rohayati.

Ia menegaskan bahwa Rapor Pendidikan bukan sekadar angka untuk dibanggakan, melainkan bahan refleksi untuk perencanaan berbasis data di sekolah.

"Capaian baik ini harus kita pertahankan, dan catatan yang masih kurang akan kami jadikan prioritas perbaikan dalam perencanaan sekolah tahun depan. Tujuan kami satu, semua anak Abason bisa membaca, berhitung, dan belajar dengan aman serta nyaman," tambahnya.

Dengan capaian Rapor Pendidikan 2026 ini, SD Inpres Abason menunjukkan bahwa sekolah di desa pun mampu bersaing dan berada pada peringkat atas di tingkat kabupaten, bahkan nasional, melalui sinergi antara kepala sekolah, guru, komite, dan orang tua murid.`
    },
    {
        category: "Kegiatan",
        date: "18 September 2026",
        title: "Semangat Gotong Royong, Orang Tua Murid Bangun Pagar SD Inpres Abason",
        img: "foto/gotong-royong-pagar-2026.webp",
        summary: "Orang tua murid SD Inpres Abason bergotong royong membuat pagar sekolah secara swadaya pada Jumat, 18 September 2026.",
        body: `ABASON – Semangat kebersamaan kembali ditunjukkan oleh orang tua murid SD Inpres Abason. Pada Jumat, 18 September 2026, para orang tua murid bergotong royong membuat pagar sekolah di halaman SD Inpres Abason.

Sejak pagi hari, para orang tua murid telah berkumpul membawa peralatan kerja masing-masing. Dengan bahan kayu dan bambu yang disiapkan secara swadaya, mereka membagi tugas: ada yang membersihkan lahan dan rumput liar, ada yang memotong serta meruncingkan tiang, dan ada pula yang memasang tiang-tiang pagar secara berjajar mengelilingi area halaman sekolah yang selama ini masih terbuka.

Kegiatan gotong royong ini dilakukan untuk meningkatkan keamanan dan ketertiban lingkungan sekolah. Dengan adanya pagar, halaman sekolah diharapkan menjadi lebih aman bagi murid saat belajar dan bermain, serta tidak lagi dimasuki hewan ternak maupun kendaraan dari luar.

Selain membuat pagar, para orang tua murid juga sekaligus membersihkan pekarangan sekolah dari rumput dan semak yang mulai meninggi. Suasana kerja bakti berlangsung penuh keakraban, diselingi canda dan saling membantu antarwarga.

Gotong royong ini menjadi bukti nyata kepedulian dan partisipasi orang tua murid terhadap kemajuan SD Inpres Abason. Tanpa menunggu bantuan dari pihak lain, mereka bahu-membahu menyumbangkan tenaga, waktu, dan bahan demi kenyamanan anak-anak mereka dalam menuntut ilmu.

Kegiatan serupa diharapkan dapat terus berlanjut sebagai budaya kebersamaan antara sekolah dan masyarakat Desa Abason, sehingga lingkungan SD Inpres Abason semakin aman, rapi, dan nyaman untuk kegiatan belajar mengajar.`
    },
    {
        category: "Kegiatan",
        date: "17 Agustus 2026",
        title: "Regu Putri SD Inpres Abason Raih Juara I Lomba Gerak Jalan HUT ke-81 RI Kecamatan Totikum",
        img: "foto/Regu_Gerak_jalan_Putri_2026.webp",
        summary: "Regu Putri SD Inpres Abason Raih Juara I Lomba Gerak Jalan HUT ke-81 RI Kecamatan Totikum.",
        body: `TOTIKUM – Semangat kemerdekaan menggema di Kecamatan Totikum, Kabupaten Banggai Kepulauan, pada peringatan Hari Ulang Tahun (HUT) ke-81 Republik Indonesia, Senin (17/8/2026). Dalam rangkaian kegiatan yang digelar panitia kecamatan, Regu Gerak Jalan Putri SD Inpres Abason sukses mencuri perhatian dan keluar sebagai Juara I untuk kategori tingkat Sekolah Dasar (SD) se-Kecamatan Totikum.

Sejak peluit start dibunyikan, barisan siswi SD Inpres Abason tampil memukau dengan langkah tegap, kekompakan formasi, serta kedisiplinan tinggi di sepanjang rute perlombaan. Sorak sorai masyarakat yang memadati pinggir jalan turut menambah semangat para peserta hingga menyentuh garis finis tanpa kehilangan ritme barisan.

Dewan juri menetapkan regu putri perwakilan SD Inpres Abason meraih nilai tertinggi berdasarkan kriteria ketepatan waktu, kerapian barisan, keseragaman gerakan, serta semangat yel-yel kebangsaan. Prestasi ini sekaligus mengungguli puluhan regu peserta dari berbagai sekolah dasar lain di wilayah Kecamatan Totikum.

Kepala SD Inpres Abason, Rohayati, S.Pd.SD., menyampaikan rasa bangga dan apresiasi setinggi-tingginya atas dedikasi para siswi serta tim pelatih. Menurutnya, kemenangan ini merupakan buah dari latihan rutin dan kerja sama solid seluruh warga sekolah menjelang perayaan 17 Agustus.

"Capaian Juara I ini bukan sekadar piala, melainkan bukti bahwa kedisiplinan dan kerja keras anak-anak mampu membuahkan hasil terbaik. Semoga prestasi ini memotivasi seluruh siswa SD Inpres Abason untuk terus berprestasi, baik di bidang akademik maupun nonakademik," ujarnya usai penyerahan trofi kejuaraan.
Keberhasilan Regu Gerak Jalan Putri SD Inpres Abason menjadi kado manis bagi keluarga besar sekolah dalam memaknai peringatan HUT ke-81 Kemerdekaan RI tahun ini.`
 },
 {
        category: "Kegiatan",
        date: "17 Juli 2026",
        title: "Sambut Tahun Ajaran Baru, SD Inpres Abason Gelar MPLS bagi Siswa Kelas I",
        img: "foto/mpls-2026.jpeg",
        summary: "SD Inpres Abason menggelar Masa Pengenalan Lingkungan Sekolah (MPLS) bagi 10 siswa baru kelas I Tahun Ajaran 2026/2027 pada 13-17 Juli 2026, terdiri dari 4 siswa laki-laki dan 6 siswa perempuan.",
        body: `ABASON – SD Inpres Abason menggelar kegiatan Masa Pengenalan Lingkungan Sekolah (MPLS) bagi siswa baru kelas I Tahun Ajaran 2026/2027. Kegiatan ini dilaksanakan selama lima hari, mulai Senin, 13 Juli 2026 hingga Jumat, 17 Juli 2026, di lingkungan SD Inpres Abason, Desa Abason, Kecamatan Totikum, Kabupaten Banggai Kepulauan.

Kegiatan MPLS ini diikuti oleh 10 siswa baru kelas I yang terdiri dari 4 siswa laki-laki dan 6 siswa perempuan. Mereka tampak antusias mengikuti seluruh rangkaian kegiatan dengan mengenakan seragam merah putih lengkap dengan topi dan tanda pengenal peserta MPLS.

MPLS merupakan kegiatan awal tahun ajaran yang bertujuan membantu siswa baru beradaptasi dengan lingkungan sekolah, mengenal guru dan teman-teman baru, serta memahami tata tertib dan budaya sekolah. Dengan pengenalan yang menyenangkan, siswa diharapkan tidak lagi merasa canggung atau takut saat mulai belajar di bangku sekolah dasar.

Selama pelaksanaan MPLS, para siswa baru dikenalkan dengan ruang kelas, ruang guru, perpustakaan, halaman sekolah, serta fasilitas lainnya. Mereka juga dikenalkan dengan Kepala Sekolah dan seluruh dewan guru yang akan membimbing mereka selama menempuh pendidikan di SD Inpres Abason.

Selain pengenalan lingkungan, kegiatan MPLS juga diisi dengan berbagai aktivitas yang menyenangkan dan mendidik, seperti bernyanyi bersama, bermain sambil belajar, pengenalan alat tulis dan perlengkapan sekolah, pembiasaan antre, membuang sampah pada tempatnya, serta pembiasaan berdoa sebelum dan sesudah belajar.

Orang tua murid turut hadir dan mendampingi putra-putrinya selama masa pengenalan, terutama pada hari pertama. Kehadiran orang tua menjadi bentuk dukungan sekaligus menjalin silaturahmi dan kerja sama yang baik antara pihak sekolah dengan orang tua murid sejak awal tahun ajaran.

Pada hari terakhir, Jumat, 17 Juli 2026, kegiatan MPLS ditutup dengan foto bersama siswa baru kelas I beserta orang tua murid dan Kepala SD Inpres Abason, Ibu Rohayati, S.Pd.SD, di halaman sekolah. Para siswa tampak ceria mengenakan seragam merah putih lengkap dengan topi dan tanda pengenal peserta MPLS.

Melalui kegiatan MPLS ini, siswa baru kelas I SD Inpres Abason diharapkan dapat memulai Tahun Ajaran 2026/2027 dengan semangat, percaya diri, dan siap mengikuti proses pembelajaran dengan baik.`
    },
    {
        category: "Kegiatan",
        date: "27 Juni 2026",
        title: "SD Inpres Abason Gelar Penerimaan Rapor Semester Genap, Tekankan Sinergi Orang Tua dan Sekolah",
        img: "foto/orangtua_siswa.webp",
        summary: "SD Inpres Abason Gelar Penerimaan Rapor Semester Genap, Tekankan Sinergi Orang Tua dan Sekolah.",
        body: `ABASON – Suasana penuh kebersamaan dan haru mewarnai kegiatan penerimaan Rapor Semester Genap Tahun Pelajaran 2025/2026 di SD Inpres Abason, Sabtu (27/6/2026). Kegiatan yang digelar di ruang kelas sekolah tersebut dihadiri oleh seluruh orang tua/wali murid, Ketua Komite Sekolah, Pengawas SD, serta dewan guru.

Hadir dalam kegiatan tersebut Pengawas SD, Bapak Suriadi M. Ahmad, S.Pd.SD, dan Kepala SD Inpres Abason, Ibu Rohayati, S.Pd.SD, yang sekaligus membuka secara resmi acara penerimaan rapor.

Dalam sambutannya, Kepala SD Inpres Abason, Ibu Rohayati, S.Pd.SD, menyampaikan rasa syukur dan terima kasih atas dukungan orang tua selama satu tahun pelajaran.

"Rapor yang Bapak/Ibu terima hari ini bukan sekadar deretan angka, tetapi cerminan dari proses belajar, kedisiplinan, dan karakter anak-anak kita selama satu semester. Kami mengucapkan terima kasih atas kepercayaan dan kerja sama yang luar biasa dari orang tua. Keberhasilan anak tidak hanya ditentukan di sekolah, tetapi juga dari perhatian dan bimbingan di rumah," ujar Rohayati.

Ia juga berpesan agar orang tua tidak hanya melihat hasil akhir, tetapi menghargai proses dan perkembangan setiap anak. Bagi siswa yang berprestasi, diharapkan dapat mempertahankan, sementara bagi yang masih perlu peningkatan, agar terus didampingi dan dimotivasi tanpa membanding-bandingkan dengan anak lain.

"Libur semester ini manfaatkan untuk tetap membiasakan anak membaca, beribadah, dan membantu orang tua di rumah. Jauhkan anak dari penggunaan gawai yang berlebihan agar saat masuk tahun pelajaran baru, mereka kembali dengan semangat yang segar," tambahnya.

Sementara itu, Pengawas SD, Bapak Suriadi M. Ahmad, S.Pd.SD, dalam arahannya mengapresiasi kinerja kepala sekolah dan seluruh guru SD Inpres Abason yang telah melaksanakan pembelajaran dan penilaian sesuai dengan Kurikulum yang berlaku.

"Saya melihat kekompakan yang baik antara sekolah, komite, dan orang tua di SD Inpres Abason. Ini adalah modal utama untuk memajukan pendidikan. Penerimaan rapor yang dihadiri langsung oleh orang tua seperti ini sangat penting, karena di sinilah terjadi komunikasi dua arah tentang perkembangan anak," kata Suriadi.

Beliau juga menekankan pentingnya pendidikan karakter, literasi, dan numerasi sebagai fondasi di jenjang sekolah dasar. Menurutnya, peran pengawas bukan hanya melakukan supervisi, tetapi juga mendampingi sekolah untuk terus berinovasi.

"Ke depan, tantangan kita adalah memastikan tidak ada anak yang tertinggal dalam membaca dan berhitung. Untuk itu, saya titip pesan kepada Bapak/Ibu orang tua, luangkan waktu minimal 15 menit setiap hari untuk mendampingi anak belajar di rumah. Sinergi inilah yang akan melahirkan generasi Abason yang cerdas dan berakhlak mulia," tegasnya.

Ketua Komite Sekolah yang turut hadir juga menyampaikan dukungannya terhadap program-program sekolah dan mengajak seluruh orang tua untuk terus aktif mendukung kegiatan sekolah, baik dalam hal sarana prasarana maupun pengawasan belajar anak.

Kegiatan dilanjutkan dengan penyerahan rapor secara simbolis kepada perwakilan orang tua murid, kemudian dilanjutkan dengan pembagian rapor di masing-masing kelas oleh wali kelas. Acara ditutup dengan sesi foto bersama antara Pengawas SD, Kepala Sekolah, dewan guru, Ketua Komite, dan seluruh orang tua/wali murid sebagai tanda kebersamaan dalam mengawal pendidikan anak-anak SD Inpres Abason.

Dengan diterimanya rapor ini, maka secara resmi kegiatan pembelajaran Tahun Pelajaran 2025/2026 di SD Inpres Abason dinyatakan selesai, dan siswa akan memasuki masa libur semester genap sebelum memulai Tahun Pelajaran 2026/2027.`
    },
    {
        category: "Kegiatan",
        date: "6 Juni 2026",
        title: "Syukuran Kelulusan Kelas VI Tahun Pelajaran 2025/2026",
        img: "foto/syukuran-kelulusan-2026.webp",
        summary: "Penuh syukur dan haru, keluarga besar SD Inpres Abason menggelar syukuran atas kelulusan 12 siswa Kelas VI Tahun Pelajaran 2025/2026.",
        body: `ABASON – Keluarga besar SD Inpres Abason menggelar acara syukuran atas kelulusan siswa-siswi Kelas VI Tahun Pelajaran 2025/2026, Sabtu (6/6/2026). Kegiatan yang berlangsung sederhana namun penuh kekhidmatan di ruang kelas sekolah tersebut dihadiri oleh Kepala Sekolah, dewan guru, Ketua Komite, tokoh masyarakat, serta orang tua/wali murid.

Syukuran ini menjadi ungkapan rasa terima kasih kepada Allah SWT atas tuntasnya proses pendidikan selama enam tahun bagi 12 siswa Kelas VI, sekaligus menjadi momen perpisahan sebelum mereka melanjutkan pendidikan ke jenjang Sekolah Menengah Pertama (SMP).

Kepala SD Inpres Abason, Ibu Rohayati, S.Pd.SD, dalam sambutannya menyampaikan rasa bangga dan haru melepas para siswa yang telah dibimbing sejak kelas I.

"Enam tahun bukan waktu yang singkat. Kami menyaksikan anak-anak tumbuh dari yang belum bisa membaca, hingga kini siap melangkah ke jenjang yang lebih tinggi. Kelulusan ini adalah hasil kerja keras anak-anak, kesabaran Bapak/Ibu guru, dan doa serta dukungan orang tua di rumah," ujar Rohayati.

Ia berpesan agar para lulusan tidak berhenti belajar, menjaga akhlak, serta membawa nama baik almamater SD Inpres Abason di sekolah yang baru.

"Di mana pun kalian melanjutkan sekolah, jadilah anak yang jujur, disiplin, dan rajin beribadah. Jangan lupakan guru-gurumu, dan tetaplah rendah hati. Kami di sini selalu mendoakan kesuksesan kalian," tambahnya.

Acara syukuran diisi dengan pembacaan doa bersama untuk keselamatan dan kesuksesan para lulusan, dilanjutkan dengan ramah tamah dan makan bersama yang disiapkan secara gotong royong oleh orang tua murid.

Adapun 12 siswa Kelas VI SD Inpres Abason yang dinyatakan lulus pada Tahun Pelajaran 2025/2026 adalah: Ahmad Hisyam, Alfiah Tsuraya, As Shodiq, Cika, Elvira Khairunnisa, Kurnia Fitriani, Muhamad Azzaino Djano, Muhammad Arif Daeng Kanu, Nailla Nur'asyqah Y. H. Monggilo, Nur Jannah, Syahdu Fitri Banet, dan Ufaira Zajila.

Dengan digelarnya syukuran ini, diharapkan para lulusan dapat melanjutkan pendidikan dengan semangat baru dan kelak menjadi generasi penerus Desa Abason yang cerdas, berkarakter, dan membanggakan orang tua serta daerahnya.`
    },
    {
        category: "Prestasi",
        date: "Prestasi Sekolah",
        title: "Lolos OSN Matematika dan IPA Tingkat Kabupaten",
        img: "foto/logo.webp",
        summary: "Siswa kami lolos OSN tingkat kabupaten pada mata pelajaran Matematika dan IPA.",
        body: `Siswa SD Inpres Abason lolos Lomba OSN tingkat Kabupaten untuk mata pelajaran Matematika dan Ilmu Pengetahuan Alam (IPA).`
    },
];
