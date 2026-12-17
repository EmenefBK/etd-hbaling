// ============================================================================
// Data Lengkap Portal Jabatan Kecemasan & Trauma Hospital Baling
// ============================================================================

export const departmentInfo = {
  shortCode: "JKT",
  name: "JABATAN KECEMASAN & TRAUMA",
  subtitle: "HOSPITAL BALING",
  phone: "+604-470 1333",
  email: "kecemasan.hbaling@moh.gov.my",
  website: "www.hbaling-etd.gov.my",
  address: "Jalan Hospital, 09100 Baling, Kedah",
  tagline: "Jabatan Kecemasan & Trauma Hospital Baling  |  Pantas. Tepat. Penyayang."
};

export const statsData = [
  { id: "staf", value: "14", label: "Staf & Pakar Teras", icon: "users" },
  { id: "polisi", value: "8+", label: "Polisi & SOP Aktif", icon: "shield" },
  { id: "program", value: "12+", label: "Program & Kursus", icon: "rocket" },
  { id: "kepuasan", value: "98%", label: "Indeks Kesejahteraan Staf", icon: "star" }
];

export const modulesSummary = [
  {
    id: "direktori-staf",
    title: "Senarai Nama Staf",
    desc: "Direktori lengkap pegawai, jawatan, gred, unit, sambungan telefon & status kehadiran masa nyata.",
    meta: "14 Pegawai Aktif",
    colorClass: "icon-cyan",
    icon: "users"
  },
  {
    id: "polisi-jabatan",
    title: "Polisi Jabatan",
    desc: "Akses pantas dasar pentadbiran, keselamatan ICT, kerja fleksibel & pengesahan bacaan SOP.",
    meta: "8 Dokumen Rasmi",
    colorClass: "icon-mint",
    icon: "shield"
  },
  {
    id: "program-jabatan",
    title: "Program Jabatan",
    desc: "Takwim inisiatif strategik, Hari Inovasi, kebajikan staf & pendaftaran penyertaan RSVP.",
    meta: "6 Program Utama",
    colorClass: "icon-purple",
    icon: "calendar"
  },
  {
    id: "kursus-jabatan",
    title: "Kursus di Jabatan",
    desc: "Akademi latihan dalaman, bengkel AI, jam kredit CPD, silibus penuh & tempahan tempat.",
    meta: "6 Modul Latihan",
    colorClass: "icon-amber",
    icon: "academic"
  },
  {
    id: "galeri-jabatan",
    title: "Gallery Jabatan",
    desc: "Koleksi foto rasmi acara jabatan, bengkel kolaborasi, team building & majlis anugerah.",
    meta: "8 Album Terpilih",
    colorClass: "icon-coral",
    icon: "camera"
  },
  {
    id: "carta-organisasi",
    title: "Carta Organisasi",
    desc: "Struktur kepimpinan interaktif daripada Pengarah hingga ke ketua unit dan pasukan operasi.",
    meta: "4 Unit Strategik",
    colorClass: "icon-blue",
    icon: "sitemap"
  }
];

export const staffDirectory = [
  {
    id: "staf-01",
    initials: "DR",
    color: "linear-gradient(135deg, #0d7e8d, #0f525e)",
    name: "Dato' Dr. Razak Bin Mansor",
    role: "Pengarah Jabatan",
    grade: "JUSA C",
    unit: "Pengurusan Tertinggi",
    email: "razak.mansor@jabatan.gov.my",
    ext: "4501",
    room: "Bilik Pengarah, Aras 10",
    status: "Di Pejabat",
    statusTone: "green",
    skills: ["Transformasi Digital", "Dasar Strategik", "Kepimpinan"],
    bio: "Menerajui hala tuju strategik Jabatan Kecemasan & Trauma Hospital Baling selama 14 tahun dengan fokus kepada kecemerlangan perkhidmatan klinikal dan budaya kerja berimpak tinggi.",
    currentProject: "Pelan Induk Pendigitalan Jabatan 2026–2030",
    officeHours: "Isnin – Khamis, 9:00 PG – 5:00 PTG"
  },
  {
    id: "staf-02",
    initials: "NH",
    color: "linear-gradient(135deg, #14b8c4, #0d7e8d)",
    name: "Puan Norhayati Binti Halim",
    role: "Timbalan Pengarah (Operasi & Dasar)",
    grade: "M52",
    unit: "Pengurusan Tertinggi",
    email: "norhayati.halim@jabatan.gov.my",
    ext: "4502",
    room: "Aras 10, Sayap Timur",
    status: "Di Pejabat",
    statusTone: "green",
    skills: ["Tadbir Urus", "Pengurusan Dasar", "Audit Kualiti"],
    bio: "Menyelaras pematuhan polisi jabatan, pengurusan sumber manusia, serta penyampaian perkhidmatan korporat yang cekap dan mesra staf.",
    currentProject: "Semakan Semula Polisi Kerja Hibrid & SOP Dalaman",
    officeHours: "Isnin – Jumaat, 8:30 PG – 5:30 PTG"
  },
  {
    id: "staf-03",
    initials: "FA",
    color: "linear-gradient(135deg, #3b93f6, #1d5ed6)",
    name: "Encik Farhan Bin Azman",
    role: "Timbalan Pengarah (Teknologi & Inovasi)",
    grade: "F52",
    unit: "Pengurusan Tertinggi",
    email: "farhan.azman@jabatan.gov.my",
    ext: "4503",
    room: "Aras 9, Makmal Inovasi",
    status: "Mesyuarat",
    statusTone: "amber",
    skills: ["Seni Bina Awan", "Kecerdasan Buatan", "Keselamatan Siber"],
    bio: "Memacu pembangunan infrastruktur digital, automasi aliran kerja jabatan, dan program inovasi teknologi untuk semua unit.",
    currentProject: "Hab Automasi AI Dalaman & Keselamatan Data",
    officeHours: "Isnin – Jumaat, 9:00 PG – 5:30 PTG"
  },
  {
    id: "staf-04",
    initials: "SL",
    color: "linear-gradient(135deg, #9b87f5, #6c55d6)",
    name: "Cik Siti Liyana Binti Yusof",
    role: "Ketua Unit Strategi & Dasar",
    grade: "M48",
    unit: "Strategi & Dasar",
    email: "liyana.yusof@jabatan.gov.my",
    ext: "4510",
    room: "Aras 10, Zon B",
    status: "Di Pejabat",
    statusTone: "green",
    skills: ["Analisis Dasar", "KPI Jabatan", "Penulisan Strategik"],
    bio: "Bertanggungjawab merangka dasar operasi jabatan, menyelaras pelaporan prestasi suku tahunan, dan memantau pematuhan standard ISO.",
    currentProject: "Papan Pemuka KPI Jabatan Suku Ke-4",
    officeHours: "Isnin – Jumaat, 8:30 PG – 5:00 PTG"
  },
  {
    id: "staf-05",
    initials: "AM",
    color: "linear-gradient(135deg, #2ec98e, #129c68)",
    name: "Encik Amirul Mukminin Bin Salleh",
    role: "Pegawai Tadbir (Dasar & Integriti)",
    grade: "M44",
    unit: "Strategi & Dasar",
    email: "amirul.salleh@jabatan.gov.my",
    ext: "4512",
    room: "Aras 10, Zon B",
    status: "Bekerja Dari Rumah",
    statusTone: "blue",
    skills: ["Integriti", "Pengurusan Risiko", "Dokumentasi SOP"],
    bio: "Mengendalikan semakan pematuhan tatakelola, pengurusan risiko organisasi, dan saluran integriti staf.",
    currentProject: "Kempen Kesedaran Etika & Integriti 2026",
    officeHours: "Isnin – Jumaat, 8:30 PG – 5:30 PTG"
  },
  {
    id: "staf-06",
    initials: "KJ",
    color: "linear-gradient(135deg, #0ea5e9, #0284c7)",
    name: "Puan Kavitha A/P Jeyakumar",
    role: "Ketua Unit Teknologi & AI",
    grade: "F48",
    unit: "Teknologi & AI",
    email: "kavitha.j@jabatan.gov.my",
    ext: "4520",
    room: "Aras 9, Suite Digital",
    status: "Di Pejabat",
    statusTone: "green",
    skills: ["Full-Stack Web", "Integrasi AI", "UI/UX Sistem"],
    bio: "Mengetuai pasukan pembangunan portal jabatan, automasi borang digital, dan integrasi AI generatif yang selamat untuk kegunaan harian staf.",
    currentProject: "Portal Pintar Jabatan & Chatbot Meja Bantuan",
    officeHours: "Isnin – Jumaat, 9:00 PG – 6:00 PTG"
  },
  {
    id: "staf-07",
    initials: "HF",
    color: "linear-gradient(135deg, #06b6d4, #0e7490)",
    name: "Encik Hafizuddin Bin Fauzi",
    role: "Jurutera Sistem & Keselamatan",
    grade: "F44",
    unit: "Teknologi & AI",
    email: "hafiz.fauzi@jabatan.gov.my",
    ext: "4522",
    room: "Aras 9, Bilik Pelayan",
    status: "Di Pejabat",
    statusTone: "green",
    skills: ["Rangkaian", "Zero-Trust", "Pemantauan Awan"],
    bio: "Memastikan infrastruktur rangkaian, VPN staf, dan perlindungan keselamatan siber jabatan beroperasi 99.9% tanpa gangguan.",
    currentProject: "Peningkatan Pengesahan Dwi-Faktor (2FA) Jabatan",
    officeHours: "Isnin – Jumaat, 8:00 PG – 5:00 PTG"
  },
  {
    id: "staf-08",
    initials: "DN",
    color: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
    name: "Cik Dayang Nurul Ain Binti Abang",
    role: "Pereka Pengalaman Pengguna (UI/UX)",
    grade: "F41",
    unit: "Teknologi & AI",
    email: "dayang.ain@jabatan.gov.my",
    ext: "4525",
    room: "Aras 9, Studio Kreatif",
    status: "Di Pejabat",
    statusTone: "green",
    skills: ["Figma", "Sistem Reka Bentuk", "Kebolehcapaian Web"],
    bio: "Mereka bentuk antara muka aplikasi dalaman yang ceria, mudah digunakan dan mesra peranti mudah alih untuk keselesaan semua warga jabatan.",
    currentProject: "Penyeragaman Sistem Reka Bentuk Portal JKT",
    officeHours: "Isnin – Jumaat, 9:00 PG – 5:30 PTG"
  },
  {
    id: "staf-09",
    initials: "ZH",
    color: "linear-gradient(135deg, #f59e0b, #d97706)",
    name: "Puan Zulaikha Binti Hassan",
    role: "Ketua Unit Latihan & Pembangunan Bakat",
    grade: "S48",
    unit: "Latihan & Bakat",
    email: "zulaikha.hassan@jabatan.gov.my",
    ext: "4530",
    room: "Aras 8, Akademi JKT",
    status: "Di Pejabat",
    statusTone: "green",
    skills: ["Kurikulum Latihan", "Bimbingan Kerjaya", "Pengurusan CPD"],
    bio: "Merancang kalendar kursus tahunan jabatan, menyelia jam kredit latihan (CPD), dan membimbing pembangunan kompetensi masa hadapan staf.",
    currentProject: "Program Upskilling AI & Produktiviti Staf 2026",
    officeHours: "Isnin – Jumaat, 8:30 PG – 5:00 PTG"
  },
  {
    id: "staf-10",
    initials: "WL",
    color: "linear-gradient(135deg, #f97316, #ea580c)",
    name: "Encik Wong Wei Lun",
    role: "Penyelaras Kursus & Fasilitator",
    grade: "S44",
    unit: "Latihan & Bakat",
    email: "weilun.wong@jabatan.gov.my",
    ext: "4533",
    room: "Aras 8, Bilik Latihan 2",
    status: "Tugas Luar",
    statusTone: "amber",
    skills: ["Fasilitasi Bengkel", "E-Pembelajaran", "Penilaian Latihan"],
    bio: "Mengurus pendaftaran kursus, penyediaan modul pembelajaran digital dan penilaian impak latihan selepas kursus.",
    currentProject: "Siri Bengkel Kepimpinan Muda & Komunikasi",
    officeHours: "Isnin – Jumaat, 8:30 PG – 5:30 PTG"
  },
  {
    id: "staf-11",
    initials: "NS",
    color: "linear-gradient(135deg, #ec4899, #db2777)",
    name: "Cik Nur Syafiqah Binti Ismail",
    role: "Pegawai Pembangunan Bakat",
    grade: "S41",
    unit: "Latihan & Bakat",
    email: "syafiqah.ismail@jabatan.gov.my",
    ext: "4536",
    room: "Aras 8, Akademi JKT",
    status: "Di Pejabat",
    statusTone: "green",
    skills: ["Pementoran Staf", "Orientasi Staf Baru", "Kesejahteraan Kerja"],
    bio: "Menyelaras program induksi staf baharu, sesi perkongsian ilmu bulanan ('JKT KopiTalk'), dan inisiatif kesejahteraan mental.",
    currentProject: "Buku Panduan Staf Baharu Edisi Digital",
    officeHours: "Isnin – Jumaat, 8:30 PG – 5:00 PTG"
  },
  {
    id: "staf-12",
    initials: "IR",
    color: "linear-gradient(135deg, #10b981, #059669)",
    name: "Encik Iskandar Bin Rosli",
    role: "Ketua Unit Operasi & Khidmat Korporat",
    grade: "N48",
    unit: "Khidmat Korporat",
    email: "iskandar.rosli@jabatan.gov.my",
    ext: "4540",
    room: "Aras 8, Kaunter Utama",
    status: "Di Pejabat",
    statusTone: "green",
    skills: ["Pengurusan Acara", "Logistik Pejabat", "Komunikasi Korporat"],
    bio: "Memastikan kelancaran operasi harian pejabat, pengurusan aset, kewangan jabatan, serta pelaksanaan majlis rasmi dan program kebajikan.",
    currentProject: "Penganjuran Hari Inovasi & Anugerah JKT 2026",
    officeHours: "Isnin – Jumaat, 8:00 PG – 5:00 PTG"
  },
  {
    id: "staf-13",
    initials: "MR",
    color: "linear-gradient(135deg, #f43f5e, #e11d48)",
    name: "Puan Maisarah Binti Ridzuan",
    role: "Pegawai Komunikasi & Galeri",
    grade: "N41",
    unit: "Khidmat Korporat",
    email: "maisarah.ridzuan@jabatan.gov.my",
    ext: "4544",
    room: "Aras 8, Sudut Media",
    status: "Di Pejabat",
    statusTone: "green",
    skills: ["Fotografi Acara", "Buletin Jabatan", "Media Sosial"],
    bio: "Merakam dan mendokumentasikan setiap program rasmi jabatan ke dalam galeri digital serta menerbitkan buletin bulanan warga JKT.",
    currentProject: "Arkib Galeri Digital & Buletin Q4",
    officeHours: "Isnin – Jumaat, 8:30 PG – 5:30 PTG"
  },
  {
    id: "staf-14",
    initials: "AZ",
    color: "linear-gradient(135deg, #14b8a6, #0f766e)",
    name: "Encik Azim Bin Zulkifli",
    role: "Penolong Pegawai Tadbir & Kebajikan",
    grade: "N32",
    unit: "Khidmat Korporat",
    email: "azim.zulkifli@jabatan.gov.my",
    ext: "4548",
    room: "Aras 8, Pejabat Am",
    status: "Cuti Rehat",
    statusTone: "rose",
    skills: ["Tempahan Bilik", "Kebajikan Staf", "Aset & Stor"],
    bio: "Mengurus tempahan kemudahan pejabat, kenderaan jabatan, serta kebajikan kelab sukan dan sosial staf.",
    currentProject: "Sistem Tempahan Bilik Mesyuarat Pintar",
    officeHours: "Isnin – Jumaat, 8:00 PG – 5:00 PTG"
  }
];

export const policiesData = [
  {
    id: "pol-01",
    code: "POL-HR-01",
    category: "Sumber Manusia",
    title: "Dasar Bekerja Fleksibel & Hibrid (BDR)",
    version: "v3.2",
    updatedAt: "15 Nov 2026",
    mandatory: true,
    summary: "Garis panduan kelayakan bekerja dari rumah sehingga 2 hari seminggu, waktu teras kehadiran dan standard komunikasi atas talian.",
    clauses: [
      "Staf tetap dan kontrak yang telah berkhidmat melebihi 3 bulan layak memohon jadual hibrid sehingga maksimum 2 hari seminggu dengan kelulusan Ketua Unit.",
      "Waktu teras (Core Hours) bagi semua staf yang Bekerja Dari Rumah adalah dari jam 9:30 pagi hingga 4:00 petang dan status aktif mesti dikemaskini di portal.",
      "Kehadiran fizikal adalah wajib pada hari mesyuarat unit mingguan dan program rasmi jabatan yang ditetapkan.",
      "Semua dokumen kerja hendaklah disimpan di storan awan rasmi jabatan dan bukan di peranti peribadi."
    ],
    owner: "Puan Norhayati Binti Halim (Timbalan Pengarah Operasi)"
  },
  {
    id: "pol-02",
    code: "POL-ICT-02",
    category: "Keselamatan ICT",
    title: "Polisi Keselamatan Siber, Kata Laluan & Penggunaan AI",
    version: "v4.0",
    updatedAt: "02 Dis 2026",
    mandatory: true,
    summary: "Standard penggunaan pengesahan dwi-faktor (2FA), larangan memuat naik data terperingkat ke alat AI awam, dan pengendalian peranti rasmi.",
    clauses: [
      "Setiap akaun emel dan sistem jabatan wajib mengaktifkan Pengesahan Dwi-Faktor (2FA) serta menukar kata laluan sekurang-kurangnya setiap 180 hari.",
      "Staf dilarang sama sekali memasukkan maklumat peribadi staf, data kewangan atau dokumen terperingkat ke dalam platform AI awam yang tidak diluluskan.",
      "Gunakan hab AI dalaman Jabatan untuk pemprosesan draf surat rasmi, ringkasan mesyuarat dan analisis data operasi.",
      "Sebarang emel pancingan data (phishing) atau insiden kehilangan peranti mesti dilaporkan dalam tempoh 2 jam kepada Unit Teknologi & AI (Ext. 4522)."
    ],
    owner: "Puan Kavitha A/P Jeyakumar (Ketua Unit Teknologi & AI)"
  },
  {
    id: "pol-03",
    code: "POL-ETK-03",
    category: "Etika & Integriti",
    title: "Kod Etika Warga Kerja, Anti-Gangguan & Integriti",
    version: "v2.5",
    updatedAt: "20 Okt 2026",
    mandatory: true,
    summary: "Komitmen jabatan terhadap persekitaran kerja yang hormat, sifar toleransi terhadap gangguan, serta pengisytiharan konflik kepentingan.",
    clauses: [
      "Semua warga jabatan hendaklah memelihara adab profesional, keterangkuman dan saling menghormati tanpa mengira gred atau jawatan.",
      "Jabatan mengamalkan dasar sifar toleransi terhadap sebarang bentuk buli, diskriminasi atau gangguan di pejabat mahupun dalam ruang digital.",
      "Sebarang penerimaan hadiah atau keraian daripada pembekal melebihi nilai RM100 hendaklah diisytiharkan kepada Pegawai Integriti dalam masa 48 jam.",
      "Aduan integriti boleh dikemukakan secara sulit dan identiti pengadu dilindungi di bawah saluran perlindungan pemberi maklumat."
    ],
    owner: "Encik Amirul Mukminin Bin Salleh (Pegawai Integriti)"
  },
  {
    id: "pol-04",
    code: "POL-HR-04",
    category: "Sumber Manusia",
    title: "Garis Panduan Permohonan Cuti & Kesejahteraan Staf",
    version: "v2.1",
    updatedAt: "08 Okt 2026",
    mandatory: false,
    summary: "Tatacara permohonan cuti rehat, cuti kecemasan, cuti menjaga keluarga serta hak 'Hak Untuk Tidak Dihubungi' selepas waktu kerja.",
    clauses: [
      "Permohonan cuti rehat terancang hendaklah dikemukakan sekurang-kurangnya 3 hari bekerja lebih awal bagi memudahkan agihan tugas pengganti.",
      "Staf yang sedang bercuti atau di luar waktu pejabat (selepas 6:00 petang dan hujung minggu) tidak diwajibkan membalas mesej kerja kecuali kes kecemasan tahap kritikal.",
      "Jabatan menyediakan 2 hari Cuti Kesejahteraan Diri setahun bagi menyokong keseimbangan kerja-kehidupan warga kerja."
    ],
    owner: "Puan Norhayati Binti Halim (Timbalan Pengarah Operasi)"
  },
  {
    id: "pol-05",
    code: "POL-KEW-05",
    category: "Kewangan",
    title: "Prosedur Tuntutan Perjalanan & Perolehan Segera",
    version: "v3.0",
    updatedAt: "18 Sep 2026",
    mandatory: false,
    summary: "Jadual penghantaran tuntutan elaun perjalanan, penggunaan kad korporat jabatan dan had kelulusan pembelian terus unit.",
    clauses: [
      "Semua tuntutan perjalanan rasmi dan resit sokongan digital hendaklah dihantar sebelum 5 haribulan bulan berikutnya.",
      "Perolehan terus di bawah RM3,000 memerlukan sekurang-kurangnya dua sebut harga perbandingan sebelum kelulusan Ketua Unit.",
      "Resit elektronik bertarikh sah diterima sepenuhnya tanpa perlu cetakan kertas selaras inisiatif pejabat hijau jabatan."
    ],
    owner: "Encik Iskandar Bin Rosli (Ketua Unit Khidmat Korporat)"
  },
  {
    id: "pol-06",
    code: "POL-OP-06",
    category: "Operasi Harian",
    title: "Standard Kualiti Layanan Pelanggan & Masa Respon",
    version: "v1.8",
    updatedAt: "01 Sep 2026",
    mandatory: false,
    summary: "Piagam pelanggan dalaman dan luaran bagi pengurusan aduan teknikal, pertanyaan emel rasmi serta peminjaman aset pejabat.",
    clauses: [
      "Setiap pertanyaan emel atau tiket meja bantuan hendaklah diberikan pengakuan penerimaan dalam tempoh 4 jam waktu bekerja.",
      "Permohonan penyelesaian teknikal tahap standard disasarkan selesai dalam tempoh 1 hari bekerja.",
      "Bilik mesyuarat yang ditempah hendaklah dikosongkan tepat pada waktunya dan dipulihkan susun atur bersih sebelum keluar."
    ],
    owner: "Cik Siti Liyana Binti Yusof (Ketua Unit Strategi & Dasar)"
  },
  {
    id: "pol-07",
    code: "POL-LAT-07",
    category: "Sumber Manusia",
    title: "Polisi Pembangunan Kompetensi & Jam Kredit CPD",
    version: "v2.0",
    updatedAt: "12 Ogos 2026",
    mandatory: true,
    summary: "Sasaran minima 40 jam latihan tahunan bagi setiap staf, tajaan pensijilan profesional dan perkongsian ilmu selepas kursus.",
    clauses: [
      "Setiap staf diwajibkan melengkapkan sekurang-kurangnya 40 jam kredit latihan (CPD) setahun merangkumi latihan teras, digital dan insaniah.",
      "Staf yang menghadiri kursus tajaan penuh jabatan dikehendaki menganjurkan sesi perkongsian ilmu 30 minit bersama unit masing-masing dalam tempoh 14 hari.",
      "Kursus dalam talian yang diiktiraf Akademi JKT boleh direkodkan terus melalui sijil digital."
    ],
    owner: "Puan Zulaikha Binti Hassan (Ketua Unit Latihan & Bakat)"
  },
  {
    id: "pol-08",
    code: "POL-ICT-08",
    category: "Keselamatan ICT",
    title: "Garis Panduan Pengurusan Dokumen & Aset Digital",
    version: "v1.5",
    updatedAt: "25 Jul 2026",
    mandatory: false,
    summary: "Konvensyen penamaan fail rasmi, kawalan akses folder unit dan prosedur sandaran berkala.",
    clauses: [
      "Semua fail rasmi perlu mengikut format penamaan YYYYMMDD_KodUnit_TajukRingkas_vX untuk carian pantas.",
      "Hak akses folder sensitif disemak setiap suku tahun dan dibatalkan serta-merta apabila berlaku pertukaran unit.",
      "Sandaran automatik pelayan jabatan dijalankan setiap malam pada jam 1:00 pagi."
    ],
    owner: "Encik Hafizuddin Bin Fauzi (Jurutera Sistem & Keselamatan)"
  }
];

export const programsData = [
  {
    id: "prog-01",
    title: "Hari Inovasi & Pameran Digital JKT 2026",
    category: "Inovasi",
    status: "Akan Datang",
    statusTone: "teal",
    day: "28",
    month: "DIS",
    dateFull: "28 Disember 2026",
    time: "8:30 PG – 4:30 PTG",
    location: "Dewan Perdana, Hospital Baling",
    lead: "Encik Farhan Bin Azman",
    quota: "120 / 150 Staf Berdaftar",
    summary: "Showcase tahunan projek automasi, prototaip AI jabatan, pertandingan idea kreatif antara unit dan penyampaian hadiah inovasi.",
    objectives: [
      "Mengiktiraf penyelesaian digital paling kreatif yang menjimatkan masa kerja unit.",
      "Memberi ruang demonstrasi langsung prototaip baharu kepada seluruh warga jabatan.",
      "Memupuk budaya mencuba dan inovasi kolaboratif rentas bahagian."
    ],
    agenda: [
      "08:30 PG — Pendaftaran & Lawatan Reruai Pameran Unit",
      "09:30 PG — Ucaptama Pengarah & Pelancaran Hab Automasi JKT",
      "10:45 PG — Pembentangan Akhir Pertandingan Idea Inovasi",
      "02:30 PTG — Sesi Demonstrasi AI Produktiviti & Kuiz Interaktif",
      "04:00 PTG — Majlis Penyampaian Anugerah Inovasi & Bergambar"
    ]
  },
  {
    id: "prog-02",
    title: "JKT KopiTalk: AI Selamat Dalam Tugasan Harian",
    category: "Strategik",
    status: "Sedang Berlangsung",
    statusTone: "green",
    day: "17",
    month: "DIS",
    dateFull: "17 Disember 2026",
    time: "10:00 PG – 11:30 PG",
    location: "Ruang Santai Ilmu, Aras 9 & Penstriman Hibrid",
    lead: "Puan Kavitha A/P Jeyakumar",
    quota: "45 / 50 Tempat",
    summary: "Sesi santai bulanan berkongsi teknik penulisan prompt yang berkesan serta pematuhan polisi privasi data semasa menggunakan AI.",
    objectives: [
      "Menunjukkan contoh sebenar meringkaskan minit mesyuarat dalam 2 minit.",
      "Memastikan staf memahami sempadan data terperingkat mengikut POL-ICT-02."
    ],
    agenda: [
      "10:00 PG — Minum Pagi & Pengenalan Tema",
      "10:15 PG — Demo Langsung Automasi Surat & Ringkasan Laporan",
      "11:00 PG — Soal Jawab Terbuka Bersama Unit Teknologi"
    ]
  },
  {
    id: "prog-03",
    title: "Kempen Kesejahteraan & Saringan Kesihatan Staf",
    category: "Kebajikan",
    status: "Akan Datang",
    statusTone: "teal",
    day: "08",
    month: "JAN",
    dateFull: "8 Januari 2027",
    time: "8:00 PG – 1:00 PTG",
    location: "Lobi Utama & Bilik Serbaguna Aras 8",
    lead: "Cik Nur Syafiqah Binti Ismail",
    quota: "68 / 100 Staf Berdaftar",
    summary: "Pemeriksaan kesihatan percuma, konsultasi ergonomik tempat kerja, senamrobik ceria pagi dan sudut pemakanan sihat.",
    objectives: [
      "Menggalakkan saringan kesihatan berkala untuk semua peringkat umur staf.",
      "Memberi panduan postur duduk dan ergonomik skrin bagi mengelakkan sakit belakang."
    ],
    agenda: [
      "08:00 PG — Senaman Ceria Pagi JKT (15 minit)",
      "08:30 PG — Saringan Kesihatan & Tekanan Darah",
      "10:30 PG — Ceramah Ergonomik & Pengurusan Stres",
      "12:00 TGH — Jamuan Tengah Hari Menu Sihat"
    ]
  },
  {
    id: "prog-04",
    title: "Program Komuniti Hijau & Gotong-Royong Digital",
    category: "Komuniti",
    status: "Akan Datang",
    statusTone: "teal",
    day: "22",
    month: "JAN",
    dateFull: "22 Januari 2027",
    time: "8:30 PG – 12:30 TGH",
    location: "Taman Rekreasi Baling & Zon Kerja Jabatan",
    lead: "Encik Iskandar Bin Rosli",
    quota: "52 / 80 Sukarelawan",
    summary: "Gabungan aktiviti penanaman pokok komuniti dan pembersihan arkib kertas lama menuju sasaran pejabat tanpa kertas 95%.",
    objectives: [
      "Mengurangkan jejak karbon pejabat dan kitar semula sisa elektronik (e-waste).",
      "Mengeratkan hubungan silaturahim warga jabatan bersama komuniti setempat."
    ],
    agenda: [
      "08:30 PG — Berkumpul & Agihan Kit Sukarelawan",
      "09:00 PG — Penanaman Pokok & Kutipan E-Waste Jabatan",
      "11:30 PG — Jamuan Ringan & Penyerahan Sijil Penyertaan"
    ]
  },
  {
    id: "prog-05",
    title: "Team Building & Retreat Strategik JKT 2026",
    category: "Kebajikan",
    status: "Selesai",
    statusTone: "blue",
    day: "14",
    month: "NOV",
    dateFull: "14–15 November 2026",
    time: "2 Hari 1 Malam",
    location: "Resort Tasik Eco, Hulu Langat",
    lead: "Encik Wong Wei Lun",
    quota: "96% Kehadiran Staf",
    summary: "Aktiviti pengukuhan pasukan luar bangunan, bengkel penetapan sasaran 2027 dan malam apresiasi warga jabatan.",
    objectives: [
      "Memperkukuh kepercayaan dan komunikasi rentas unit dalam suasana santai.",
      "Menyelaras pelan tindakan awal jabatan bagi suku pertama 2027."
    ],
    agenda: [
      "Hari 1 — Sesi Ice-Breaking, Eksplorasi Berpasukan & Makan Malam Apresiasi",
      "Hari 2 — Bengkel Hala Tuju 2027 & Sesi Refleksi"
    ]
  },
  {
    id: "prog-06",
    title: "Majlis Anugerah Perkhidmatan Cemerlang (APC)",
    category: "Strategik",
    status: "Selesai",
    statusTone: "blue",
    day: "29",
    month: "OKT",
    dateFull: "29 Oktober 2026",
    time: "2:00 PTG – 5:30 PTG",
    location: "Auditorium Utama Hospital Baling",
    lead: "Puan Maisarah Binti Ridzuan",
    quota: "100% Warga Jabatan",
    summary: "Pengiktirafan berprestij kepada staf cemerlang sepanjang tahun serta penghargaan kepada penerima pingat inovasi.",
    objectives: [
      "Meraikan dedikasi dan prestasi luar biasa warga kerja JKT.",
      "Menjadi inspirasi kecemerlangan berterusan kepada semua unit."
    ],
    agenda: [
      "02:00 PTG — Ketibaan Tetamu & Persembahan Montaj Tahunan",
      "03:00 PTG — Penyampaian Trofi & Sijil APC 2026",
      "04:30 PTG — Jamuan Minum Petang & Sesi Fotografi"
    ]
  }
];

export const coursesData = [
  {
    id: "kursus-01",
    title: "AI Generatif & Automasi Produktiviti Pejabat",
    category: "Teknologi & AI",
    mode: "Hibrid",
    level: "Asas – Pertengahan",
    cpd: 12,
    instructor: "Puan Kavitha A/P Jeyakumar",
    nextDate: "12–13 Jan 2027",
    seatsLeft: 7,
    totalSeats: 30,
    summary: "Kuasai teknik merangka prompt, automasi jadual hamparan, ringkasan dokumen dan penggunaan alat AI rasmi secara beretika.",
    modules: [
      "Modul 1: Asas AI Generatif & Garis Panduan Keselamatan Data",
      "Modul 2: Kejuruteraan Prompt untuk Surat, Minit & Laporan Dasar",
      "Modul 3: Automasi Aliran Kerja Tanpa Kod & Integrasi Borang",
      "Modul 4: Bengkel Praktikal Projek Mini Unit"
    ]
  },
  {
    id: "kursus-02",
    title: "Kesedaran Keselamatan Siber & Pertahanan Phishing",
    category: "Keselamatan Siber",
    mode: "Dalam Talian",
    level: "Asas (Wajib)",
    cpd: 6,
    instructor: "Encik Hafizuddin Bin Fauzi",
    nextDate: "20 Jan 2027",
    seatsLeft: 18,
    totalSeats: 50,
    summary: "Latihan praktikal mengenal pasti pautan berbahaya, kejuruteraan sosial, pengurusan kata laluan dan tindakan pantas insiden.",
    modules: [
      "Modul 1: Anatomi Serangan Phishing & Ransomware Terkini",
      "Modul 2: Keselamatan Peranti Mudah Alih & Wi-Fi Awam",
      "Modul 3: Simulasi Uji Emel Mencurigakan & Kuiz Pensijilan"
    ]
  },
  {
    id: "kursus-03",
    title: "Kepimpinan Empati & Pengurusan Pasukan Hibrid",
    category: "Kepimpinan",
    mode: "Bersemuka",
    level: "Pertengahan",
    cpd: 14,
    instructor: "Puan Zulaikha Binti Hassan",
    nextDate: "26–27 Jan 2027",
    seatsLeft: 5,
    totalSeats: 24,
    summary: "Dirangka khas untuk Ketua Unit dan penyelia bagi mengurus prestasi berasaskan hasil, komunikasi empati dan motivasi pasukan.",
    modules: [
      "Modul 1: Anjakan Minda Pengurusan Masa kepada Pengurusan Hasil",
      "Modul 2: Teknik Sesi Semakan 1-on-1 Yang Bermakna",
      "Modul 3: Menangani Konflik & Keletihan Digital Staf"
    ]
  },
  {
    id: "kursus-04",
    title: "Reka Bentuk Antara Muka (UI/UX) Untuk Bukan Pereka",
    category: "Teknologi & AI",
    mode: "Bersemuka",
    level: "Asas",
    cpd: 8,
    instructor: "Cik Dayang Nurul Ain",
    nextDate: "04 Feb 2027",
    seatsLeft: 9,
    totalSeats: 20,
    summary: "Pelajari prinsip susun atur bersih, hierarki tipografi, pemilihan warna harmoni dan kebolehcapaian untuk slaid serta portal dalaman.",
    modules: [
      "Modul 1: Psikologi Warna, Ruang Putih & Tipografi Moden",
      "Modul 2: Membina Borang & Infografik Yang Jelas",
      "Modul 3: Kritikan Reka Bentuk & Penambahbaikan Slaid Sebenar"
    ]
  },
  {
    id: "kursus-05",
    title: "Pengurusan Projek Tangkas (Agile) Sektor Awam",
    category: "Pengurusan Projek",
    mode: "Hibrid",
    level: "Lanjutan",
    cpd: 16,
    instructor: "Encik Farhan Bin Azman",
    nextDate: "10–11 Feb 2027",
    seatsLeft: 11,
    totalSeats: 25,
    summary: "Kaedah mengurus projek berskala sederhana dengan kitaran sprint pendek, papan Kanban dan pengurusan risiko proaktif.",
    modules: [
      "Modul 1: Prinsip Agile & Adaptasi Dalam Tadbir Urus Jabatan",
      "Modul 2: Perancangan Sprint, Backlog & Mesyuarat Standup",
      "Modul 3: Pengukuran Nilai & Kajian Retrospektif"
    ]
  },
  {
    id: "kursus-06",
    title: "Komunikasi Korporat & Pembentangan Berimpak Tinggi",
    category: "Komunikasi",
    mode: "Bersemuka",
    level: "Pertengahan",
    cpd: 10,
    instructor: "Encik Wong Wei Lun",
    nextDate: "18 Feb 2027",
    seatsLeft: 4,
    totalSeats: 20,
    summary: "Tingkatkan keyakinan berucap di hadapan pengurusan tertinggi, teknik penceritaan data dan penyampaian visual yang meyakinkan.",
    modules: [
      "Modul 1: Struktur Naratif 3-Minit Untuk Pengurusan Eksekutif",
      "Modul 2: Kawalan Suara, Bahasa Badan & Menjawab Soalan Sukar",
      "Modul 3: Rakaman Latihan Pembentangan & Maklum Balas Individu"
    ]
  }
];

export const galleryData = [
  {
    id: "gal-01",
    title: "Hari Inovasi & Pameran Kiosk Pintar",
    category: "Hari Inovasi",
    date: "10 Disember 2026",
    photographer: "Puan Maisarah Ridzuan",
    photoCount: "24 Foto",
    image: "assets/images/gallery-innovation.jpg",
    featured: true,
    caption: "Pasukan jabatan memperagakan prototaip kiosk khidmat pelanggan pintar di ruang legar Hospital Baling dengan sambutan hangat seluruh warga jabatan."
  },
  {
    id: "gal-02",
    title: "Bengkel Praktikal AI & Produktiviti Staf",
    category: "Bengkel & Latihan",
    date: "03 Disember 2026",
    photographer: "Unit Media JKT",
    photoCount: "18 Foto",
    image: "assets/images/gallery-workshop.jpg",
    featured: false,
    caption: "Kolaborasi ceria peserta daripada pelbagai unit berkongsi penyelesaian automasi dokumen di Bilik Latihan Akademi JKT."
  },
  {
    id: "gal-03",
    title: "Team Building & Hari Keluarga Tasik Eco",
    category: "Team Building",
    date: "14 November 2026",
    photographer: "Encik Azim Zulkifli",
    photoCount: "42 Foto",
    image: "assets/images/gallery-teambuilding.jpg",
    featured: false,
    caption: "Gelak tawa dan semangat berpasukan warga JKT dalam aktiviti eksplorasi luar bangunan bertemakan warna korporat teal."
  },
  {
    id: "gal-04",
    title: "Majlis Anugerah Perkhidmatan Cemerlang",
    category: "Majlis Anugerah",
    date: "29 Oktober 2026",
    photographer: "Puan Maisarah Ridzuan",
    photoCount: "36 Foto",
    image: "assets/images/gallery-awards.jpg",
    featured: false,
    caption: "Detik penuh kebanggaan penerima trofi kristal Anugerah Perkhidmatan Cemerlang 2026 di Auditorium Utama."
  },
  {
    id: "gal-05",
    title: "Sesi JKT KopiTalk & Perkongsian UI/UX",
    category: "Bengkel & Latihan",
    date: "18 Oktober 2026",
    photographer: "Cik Dayang Nurul Ain",
    photoCount: "12 Foto",
    image: "assets/images/gallery-workshop.jpg",
    featured: false,
    caption: "Perbincangan interaktif bersama pereka antara muka mengenai penyeragaman reka bentuk mesra pengguna untuk portal jabatan."
  },
  {
    id: "gal-06",
    title: "Pameran Reruai Inovasi Rentas Bahagian",
    category: "Hari Inovasi",
    date: "02 Oktober 2026",
    photographer: "Unit Media JKT",
    photoCount: "29 Foto",
    image: "assets/images/gallery-innovation.jpg",
    featured: false,
    caption: "Setiap unit menampilkan inovasi aliran kerja terbaharu bagi penilaian juri jemputan dan undian pilihan warga jabatan."
  },
  {
    id: "gal-07",
    title: "Aktiviti Cabaran Strategi Kumpulan",
    category: "Team Building",
    date: "15 November 2026",
    photographer: "Encik Wong Wei Lun",
    photoCount: "21 Foto",
    image: "assets/images/gallery-teambuilding.jpg",
    featured: false,
    caption: "Kerjasama pantas ahli kumpulan menyelesaikan tugasan komunikasi tanpa suara semasa sesi retreat tahunan."
  },
  {
    id: "gal-08",
    title: "Malam Apresiasi & Penghargaan Warga JKT",
    category: "Majlis Anugerah",
    date: "14 November 2026",
    photographer: "Puan Maisarah Ridzuan",
    photoCount: "31 Foto",
    image: "assets/images/gallery-awards.jpg",
    featured: false,
    caption: "Penghargaan khas kepada staf paling inovatif dan pasukan paling ceria sepanjang tahun 2026."
  }
];

export const orgStructure = {
  directorId: "staf-01",
  deputies: ["staf-02", "staf-03"],
  units: [
    {
      name: "Unit Strategi & Dasar",
      headId: "staf-04",
      memberIds: ["staf-05"]
    },
    {
      name: "Unit Teknologi & AI",
      headId: "staf-06",
      memberIds: ["staf-07", "staf-08"]
    },
    {
      name: "Unit Latihan & Bakat",
      headId: "staf-09",
      memberIds: ["staf-10", "staf-11"]
    },
    {
      name: "Unit Khidmat Korporat",
      headId: "staf-12",
      memberIds: ["staf-13", "staf-14"]
    }
  ]
};
