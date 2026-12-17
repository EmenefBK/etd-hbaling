// ============================================================================
// Data Portal Jabatan Kecemasan & Trauma Hospital Baling (Tanpa Akaun Demo)
// Disimpan ke window.PORTAL_DATA agar serasi melalui http:// mahupun file://
// ============================================================================

window.PORTAL_DATA = {
  // Tetapan Sinkronisasi Awan (Isi supabaseUrl & supabaseAnonKey untuk sinkronisasi masa nyata semua peranti)
  cloudSync: {
    supabaseUrl: "",
    supabaseAnonKey: "",
    supabaseTable: "portal_store",
    supabaseRowId: "jkt_hbaling",
    githubDbUrl: "data/portal-db.json",
    githubRepo: "",
    githubBranch: "main",
    githubDbPath: "data/portal-db.json"
  },

  departmentInfo: {
    shortCode: "JKT",
    name: "JABATAN KECEMASAN & TRAUMA",
    subtitle: "HOSPITAL BALING",
    phone: "+604-470 1333",
    email: "kecemasan.hbaling@moh.gov.my",
    website: "www.hbaling-etd.gov.my",
    address: "Jalan Hospital, 09100 Baling, Kedah",
    tagline: "Jabatan Kecemasan & Trauma Hospital Baling  |  Pantas. Tepat. Penyayang.",
    heroEyebrow: "IDEA -> STRATEGI -> KECEMERLANGAN",
    heroTitleTop: "Visi Anda",
    heroTitleHighlight: "Portal Jabatan Kita",
    heroDesc:
      "Hab bersepadu warga Jabatan Kecemasan & Trauma Hospital Baling untuk mendaftar staf, menyemak polisi & SOP, menyertai kursus serta mengikuti program dan galeri jabatan dalam satu paparan moden dan ceria."
  },

  departmentUnits: [
    "Pengurusan Tertinggi",
    "Zon Merah (Resusitasi)",
    "Zon Kuning (Separa Kritikal)",
    "Zon Hijau (Bukan Kritikal)",
    "Pra-Hospital & Ambulans (PHC)",
    "Latihan, Kualiti & Pentadbiran"
  ],

  orgRoleOptions: [
    { value: "Ketua Jabatan", label: "Ketua Jabatan (Peringkat Tertinggi)" },
    { value: "Timbalan Ketua Jabatan", label: "Timbalan Ketua Jabatan" },
    { value: "Ketua Unit", label: "Ketua Unit / Penyelia Zon" },
    { value: "Ahli Unit", label: "Staf / Anggota Unit" }
  ],

  staffStatusOptions: [
    { value: "Bertugas", tone: "green" },
    { value: "Syif Pagi", tone: "green" },
    { value: "Syif Petang", tone: "teal" },
    { value: "Syif Malam", tone: "blue" },
    { value: "Atas Panggilan (On-Call)", tone: "amber" },
    { value: "Tugas Luar", tone: "amber" },
    { value: "Cuti Rehat", tone: "rose" }
  ],

  avatarGradients: [
    "linear-gradient(135deg, #0d7e8d, #0f525e)",
    "linear-gradient(135deg, #14b8c4, #0d7e8d)",
    "linear-gradient(135deg, #3b93f6, #1d5ed6)",
    "linear-gradient(135deg, #9b87f5, #6c55d6)",
    "linear-gradient(135deg, #2ec98e, #129c68)",
    "linear-gradient(135deg, #f59e0b, #d97706)",
    "linear-gradient(135deg, #ec4899, #db2777)",
    "linear-gradient(135deg, #f43f5e, #e11d48)"
  ],

  statsData: [
    { id: "staf", value: "0", label: "Staf Berdaftar", icon: "users" },
    { id: "polisi", value: "8+", label: "Polisi & SOP Aktif", icon: "shield" },
    { id: "program", value: "12+", label: "Program & Kursus", icon: "rocket" },
    { id: "kepuasan", value: "98%", label: "Indeks Kesejahteraan Staf", icon: "star" }
  ],

  modulesSummary: [
    {
      id: "direktori-staf",
      title: "Senarai Nama Staf",
      desc: "Pendaftaran staf jabatan serta direktori pegawai, jawatan, gred, zon bertugas & status semasa.",
      meta: "0 Staf Berdaftar",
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
      desc: "Akademi latihan dalaman, bengkel klinikal & digital, jam kredit CPD serta tempahan tempat.",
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
      desc: "Struktur kepimpinan dinamik yang terbina secara automatik daripada pendaftaran staf jabatan.",
      meta: "Carta Dinamik",
      colorClass: "icon-blue",
      icon: "sitemap"
    }
  ],

  // Tiada akaun demo — staf jabatan mendaftar melalui borang Daftar Staf
  initialStaffDirectory: [],

  policiesData: [
    {
      id: "pol-01",
      code: "POL-HR-01",
      category: "Sumber Manusia",
      title: "Dasar Penjadualan Syif & Kehadiran Bertugas",
      version: "v3.2",
      updatedAt: "15 Nov 2026",
      mandatory: true,
      summary: "Garis panduan giliran syif pagi, petang, malam dan atas panggilan (on-call) serta pertukaran tugas terancang.",
      clauses: [
        "Semua warga kerja wajib mematuhi jadual syif yang dikeluarkan oleh Penyelia Zon sekurang-kurangnya 2 minggu sebelum bulan baharu.",
        "Sebarang permohonan pertukaran syif sesama staf hendaklah dimaklumkan secara bertulis sekurang-kurangnya 48 jam lebih awal.",
        "Serah tugas (handover) klinikal dan peralatan kritikal mesti disempurnakan sebelum menamatkan syif bertugas.",
        "Status bertugas semasa hendaklah dikemaskini dalam direktori portal bagi memudahkan rujukan pasukan."
      ],
      owner: "Pengurusan & Penyelia Zon JKT"
    },
    {
      id: "pol-02",
      code: "POL-ICT-02",
      category: "Keselamatan ICT",
      title: "Polisi Keselamatan Data Pesakit, Kata Laluan & Penggunaan AI",
      version: "v4.0",
      updatedAt: "02 Dis 2026",
      mandatory: true,
      summary: "Standard kerahsiaan maklumat klinikal, pengaktifan kata laluan selamat serta larangan memuat naik data pesakit ke alat AI awam.",
      clauses: [
        "Setiap akaun emel dan sistem jabatan wajib menggunakan kata laluan yang kukuh serta tidak dikongsi dengan pihak lain.",
        "Staf dilarang sama sekali memasukkan maklumat pengenalan pesakit, rekod klinikal atau dokumen terperingkat ke dalam platform AI awam.",
        "Gunakan saluran rasmi hospital untuk pemprosesan draf surat rasmi, ringkasan mesyuarat dan laporan operasi.",
        "Sebarang insiden keselamatan siber atau kehilangan peranti rasmi mesti dilaporkan dalam tempoh 2 jam kepada Unit ICT Hospital."
      ],
      owner: "Penyelaras ICT & Keselamatan Data"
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
        "Jabatan mengamalkan dasar sifar toleransi terhadap sebarang bentuk buli, diskriminasi atau gangguan di tempat kerja mahupun ruang digital.",
        "Sebarang penerimaan hadiah atau keraian daripada pembekal hendaklah mematuhi pekeliling integriti perkhidmatan awam.",
        "Aduan integriti boleh dikemukakan secara sulit dan identiti pengadu dilindungi."
      ],
      owner: "Unit Integriti & Tadbir Urus"
    },
    {
      id: "pol-04",
      code: "POL-HR-04",
      category: "Sumber Manusia",
      title: "Garis Panduan Permohonan Cuti & Kesejahteraan Staf",
      version: "v2.1",
      updatedAt: "08 Okt 2026",
      mandatory: false,
      summary: "Tatacara permohonan cuti rehat, cuti kecemasan, cuti menjaga keluarga serta sokongan kesejahteraan mental warga kerja.",
      clauses: [
        "Permohonan cuti rehat terancang hendaklah dikemukakan sekurang-kurangnya 3 hari bekerja lebih awal bagi memudahkan agihan tugas pengganti.",
        "Staf yang mengalami keletihan syif atau tekanan kerja digalakkan menggunakan saluran sokongan kaunseling dan kesihatan pekerjaan hospital.",
        "Rekod status cuti perlu dikemaskini agar penyelarasan operasi zon berjalan lancar."
      ],
      owner: "Unit Pentadbiran & Kebajikan Staf"
    },
    {
      id: "pol-05",
      code: "POL-KEW-05",
      category: "Kewangan",
      title: "Prosedur Tuntutan Elaun Tugas Atas Panggilan & Perolehan",
      version: "v3.0",
      updatedAt: "18 Sep 2026",
      mandatory: false,
      summary: "Jadual penghantaran tuntutan elaun kerja lebih masa/on-call serta tatacara perolehan peralatan guna habis jabatan.",
      clauses: [
        "Semua borang tuntutan elaun rasmi dan dokumen sokongan hendaklah disahkan penyelia sebelum 5 haribulan bulan berikutnya.",
        "Permohonan perolehan peralatan klinikal atau alat tulis unit hendaklah melalui semakan Ketua Unit Pentadbiran.",
        "Salinan rekod digital perlu disimpan untuk tujuan semakan audit tahunan."
      ],
      owner: "Unit Kewangan & Aset Jabatan"
    },
    {
      id: "pol-06",
      code: "POL-OP-06",
      category: "Operasi Harian",
      title: "Standard Kualiti Triage, Masa Respon & Layanan Pesakit",
      version: "v1.8",
      updatedAt: "01 Sep 2026",
      mandatory: false,
      summary: "Piagam pelanggan dan sasaran masa penilaian awal triage bagi kes Zon Merah, Zon Kuning dan Zon Hijau.",
      clauses: [
        "Kes Zon Merah hendaklah menerima penilaian serta rawatan resusitasi serta-merta (0 minit) sebaik tiba di Jabatan Kecemasan.",
        "Kes Zon Kuning disasarkan menerima penilaian pegawai perubatan dalam tempoh tidak melebihi 15 minit.",
        "Komunikasi berhemah dan makluman berkala kepada waris pesakit hendaklah sentiasa diamalkan."
      ],
      owner: "Ketua Unit Klinikal & Kualiti"
    },
    {
      id: "pol-07",
      code: "POL-LAT-07",
      category: "Sumber Manusia",
      title: "Polisi Pembangunan Kompetensi & Jam Kredit CPD",
      version: "v2.0",
      updatedAt: "12 Ogos 2026",
      mandatory: true,
      summary: "Sasaran minima 40 jam latihan tahunan (CPD/CME) bagi setiap staf serta perkongsian ilmu selepas kursus.",
      clauses: [
        "Setiap staf diwajibkan melengkapkan sekurang-kurangnya 40 jam kredit latihan (CPD) setahun merangkumi latihan klinikal, digital dan insaniah.",
        "Staf yang menghadiri kursus tajaan jabatan digalakkan menganjurkan sesi CME atau perkongsian ilmu 30 minit bersama unit masing-masing.",
        "Sijil penyertaan kursus dalaman boleh direkodkan terus untuk pengiraan jam CPD."
      ],
      owner: "Unit Latihan & CME Jabatan"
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
        "Hak akses folder sensitif disemak setiap suku tahun dan dikemaskini apabila berlaku pertukaran staf.",
        "Sandaran berkala rekod operasi jabatan dilaksanakan mengikut jadual penyelenggaraan."
      ],
      owner: "Unit Rekod & ICT Jabatan"
    }
  ],

  programsData: [
    {
      id: "prog-01",
      title: "Hari Inovasi & Pameran Kualiti JKT 2026",
      category: "Inovasi",
      status: "Akan Datang",
      statusTone: "teal",
      day: "28",
      month: "DIS",
      dateFull: "28 Disember 2026",
      time: "8:30 PG – 4:30 PTG",
      location: "Dewan Perdana, Hospital Baling",
      lead: "Jawatankuasa Inovasi & Kualiti JKT",
      quota: "Terbuka kepada Semua Staf",
      summary: "Showcase tahunan projek peningkatan kualiti (QA/KIK), prototaip digital pengurusan pesakit dan penyampaian anugerah inovasi zon.",
      objectives: [
        "Mengiktiraf penyelesaian kreatif yang mempercepatkan aliran kerja klinikal dan pentadbiran.",
        "Memberi ruang demonstrasi projek KIK & inovasi kepada seluruh warga jabatan.",
        "Memupuk budaya penambahbaikan berterusan rentas zon."
      ],
      agenda: [
        "08:30 PG — Pendaftaran & Lawatan Reruai Pameran Zon",
        "09:30 PG — Ucaptama Ketua Jabatan & Pelancaran Portal Staf",
        "10:45 PG — Pembentangan Akhir Pertandingan Idea Inovasi",
        "02:30 PTG — Sesi Perkongsian Penambahbaikan Aliran Kerja",
        "04:00 PTG — Majlis Penyampaian Anugerah & Bergambar"
      ]
    },
    {
      id: "prog-02",
      title: "JKT KopiTalk: AI & Produktiviti Selamat Dalam Tugas Harian",
      category: "Strategik",
      status: "Sedang Berlangsung",
      statusTone: "green",
      day: "17",
      month: "DIS",
      dateFull: "17 Disember 2026",
      time: "10:00 PG – 11:30 PG",
      location: "Bilik Seminar JKT & Penstriman Hibrid",
      lead: "Unit Latihan & CME Jabatan",
      quota: "50 Tempat Disediakan",
      summary: "Sesi santai bulanan berkongsi teknik penyediaan laporan, pengurusan jadual serta pematuhan polisi privasi data.",
      objectives: [
        "Menunjukkan contoh sebenar penyediaan draf minit dan laporan unit dengan lebih pantas.",
        "Memastikan staf memahami sempadan kerahsiaan data pesakit mengikut POL-ICT-02."
      ],
      agenda: [
        "10:00 PG — Minum Pagi & Pengenalan Tema",
        "10:15 PG — Demo Langsung Automasi Dokumen & Ringkasan Laporan",
        "11:00 PG — Soal Jawab Terbuka Bersama Pasukan Penyelaras"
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
      location: "Lobi Utama & Bilik Serbaguna Hospital Baling",
      lead: "Jawatankuasa Kebajikan & Kesihatan Pekerjaan",
      quota: "100 Tempat Disediakan",
      summary: "Pemeriksaan kesihatan percuma, konsultasi ergonomik tempat kerja, senamrobik ceria pagi dan sudut pemakanan sihat.",
      objectives: [
        "Menggalakkan saringan kesihatan berkala untuk semua peringkat warga kerja.",
        "Memberi panduan pengendalian beban kerja fizikal dan kesihatan mental petugas syif."
      ],
      agenda: [
        "08:00 PG — Senaman Ceria Pagi JKT (15 minit)",
        "08:30 PG — Saringan Kesihatan & Tekanan Darah",
        "10:30 PG — Ceramah Ergonomik & Pengurusan Stres Petugas Barisan Hadapan",
        "12:00 TGH — Jamuan Tengah Hari Menu Sihat"
      ]
    },
    {
      id: "prog-04",
      title: "Program Komuniti Hijau & Gotong-Royong Jabatan",
      category: "Komuniti",
      status: "Akan Datang",
      statusTone: "teal",
      day: "22",
      month: "JAN",
      dateFull: "22 Januari 2027",
      time: "8:30 PG – 12:30 TGH",
      location: "Taman Rekreasi Baling & Zon Kerja Jabatan",
      lead: "Unit Operasi & Komuniti JKT",
      quota: "80 Sukarelawan",
      summary: "Gabungan aktiviti keceriaan komuniti setempat dan pengemaskinian ruang kerja 5S di setiap zon Jabatan Kecemasan.",
      objectives: [
        "Memastikan persekitaran kerja jabatan sentiasa kemas, bersih dan selamat (EKSA/5S).",
        "Mengeratkan hubungan silaturahim warga jabatan bersama komuniti Baling."
      ],
      agenda: [
        "08:30 PG — Berkumpul & Agihan Kit Sukarelawan",
        "09:00 PG — Aktiviti Komuniti & Pengemaskinian Ruang Kerja",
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
      location: "Resort Tasik Eco",
      lead: "Kelab Sukan & Kebajikan JKT",
      quota: "96% Kehadiran Staf",
      summary: "Aktiviti pengukuhan pasukan luar bangunan, bengkel penetapan sasaran 2027 dan malam apresiasi warga jabatan.",
      objectives: [
        "Memperkukuh kepercayaan dan komunikasi rentas zon dalam suasana santai.",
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
      lead: "Jawatankuasa Pengurusan & Apresiasi",
      quota: "Semua Warga Jabatan",
      summary: "Pengiktirafan berprestij kepada staf cemerlang sepanjang tahun serta penghargaan kepada penerima pingat inovasi.",
      objectives: [
        "Meraikan dedikasi dan prestasi luar biasa warga kerja JKT.",
        "Menjadi inspirasi kecemerlangan berterusan kepada semua zon."
      ],
      agenda: [
        "02:00 PTG — Ketibaan Tetamu & Persembahan Montaj Tahunan",
        "03:00 PTG — Penyampaian Trofi & Sijil APC 2026",
        "04:30 PTG — Jamuan Minum Petang & Sesi Fotografi"
      ]
    }
  ],

  coursesData: [
    {
      id: "kursus-01",
      title: "Bantuan Hayat Lanjutan & Pengurusan Trauma (ALS / ATLS)",
      category: "Klinikal & Trauma",
      mode: "Bersemuka",
      level: "Pertengahan – Lanjutan",
      cpd: 16,
      instructor: "Pasukan Pakar & Fasilitator Trauma JKT",
      nextDate: "12–13 Jan 2027",
      seatsLeft: 10,
      totalSeats: 30,
      summary: "Latihan praktikal resusitasi kardiopulmonari lanjutan, pengurusan saluran pernafasan dan koordinasi pasukan kod merah.",
      modules: [
        "Modul 1: Penilaian Primer & Sekunder Pesakit Trauma Akut",
        "Modul 2: Pengurusan Saluran Pernafasan & Defibrilasi Pantas",
        "Modul 3: Simulasi Kod Resusitasi Berpasukan",
        "Modul 4: Penilaian Kemahiran Praktikal & Debriefing"
      ]
    },
    {
      id: "kursus-02",
      title: "Kesedaran Keselamatan Siber & Kerahsiaan Data Klinikal",
      category: "Keselamatan Siber",
      mode: "Dalam Talian",
      level: "Asas (Wajib)",
      cpd: 6,
      instructor: "Penyelaras ICT & Keselamatan Data",
      nextDate: "20 Jan 2027",
      seatsLeft: 25,
      totalSeats: 50,
      summary: "Latihan praktikal mengenal pasti pautan berbahaya, perlindungan rekod pesakit dan pematuhan polisi keselamatan digital.",
      modules: [
        "Modul 1: Anatomi Serangan Phishing & Ancaman Siber Hospital",
        "Modul 2: Perlindungan Data Peribadi & Kerahsiaan Rekod Pesakit",
        "Modul 3: Simulasi Uji Emel Mencurigakan & Kuiz Pensijilan"
      ]
    },
    {
      id: "kursus-03",
      title: "Kepimpinan Empati & Pengurusan Pasukan Syif",
      category: "Kepimpinan",
      mode: "Bersemuka",
      level: "Pertengahan",
      cpd: 14,
      instructor: "Unit Latihan & Pembangunan Bakat",
      nextDate: "26–27 Jan 2027",
      seatsLeft: 8,
      totalSeats: 24,
      summary: "Dirangka khas untuk Ketua Unit dan penyelia zon bagi mengurus prestasi, komunikasi empati dan ketahanan emosi pasukan.",
      modules: [
        "Modul 1: Komunikasi Berkesan Semasa Situasi Kecemasan Sibuk",
        "Modul 2: Teknik Sesi Semakan & Bimbingan Staf Baharu",
        "Modul 3: Menangani Konflik & Keletihan Kerja Syif"
      ]
    },
    {
      id: "kursus-04",
      title: "Triage Tepat & Komunikasi Krisis Barisan Hadapan",
      category: "Klinikal & Trauma",
      mode: "Bersemuka",
      level: "Asas – Pertengahan",
      cpd: 10,
      instructor: "Pasukan Penyelia Triage & Klinikal JKT",
      nextDate: "04 Feb 2027",
      seatsLeft: 12,
      totalSeats: 24,
      summary: "Penyeragaman penilaian tahap keseriusan pesakit (Zon Merah, Kuning, Hijau) serta teknik de-eskalasi situasi tegang bersama waris.",
      modules: [
        "Modul 1: Kriteria Penilaian Pantas Triage & Bendera Merah Klinikal",
        "Modul 2: Teknik Komunikasi Tenang Dengan Pesakit & Waris",
        "Modul 3: Latihan Senario Kes Sebenar & Maklum Balas"
      ]
    },
    {
      id: "kursus-05",
      title: "Pengurusan Bencana Dalaman & Respons Pra-Hospital",
      category: "Pengurusan Bencana",
      mode: "Hibrid",
      level: "Lanjutan",
      cpd: 16,
      instructor: "Unit Pra-Hospital & Ambulans (PHC)",
      nextDate: "10–11 Feb 2027",
      seatsLeft: 14,
      totalSeats: 25,
      summary: "Koordinasi tindak balas kemalangan beramai-ramai (MCI), rantaian arahan zon dan komunikasi pasukan ambulans.",
      modules: [
        "Modul 1: Pelan Tindakan Kecemasan & Pengaktifan Zon Bencana",
        "Modul 2: Triage Lapangan & Pengagihan Pesakit",
        "Modul 3: Latihan Meja (Tabletop Exercise) & Kajian Selepas Tindakan"
      ]
    },
    {
      id: "kursus-06",
      title: "Komunikasi Korporat & Pembentangan Audit Kualiti",
      category: "Komunikasi",
      mode: "Bersemuka",
      level: "Pertengahan",
      cpd: 10,
      instructor: "Unit Kualiti & Komunikasi JKT",
      nextDate: "18 Feb 2027",
      seatsLeft: 9,
      totalSeats: 20,
      summary: "Tingkatkan keyakinan membentangkan dapatan audit klinikal, penceritaan data KPI dan penyampaian visual yang meyakinkan.",
      modules: [
        "Modul 1: Struktur Pembentangan Ringkas Untuk Mesyuarat Pengurusan",
        "Modul 2: Visualisasi Data KPI & Petunjuk Prestasi Jabatan",
        "Modul 3: Latihan Pembentangan & Maklum Balas Konstruktif"
      ]
    }
  ],

  galleryData: [
    {
      id: "gal-01",
      title: "Hari Inovasi & Pameran Kualiti Jabatan",
      category: "Hari Inovasi",
      date: "10 Disember 2026",
      photographer: "Unit Media JKT",
      photoCount: "24 Foto",
      image: "assets/images/gallery-innovation.jpg",
      featured: true,
      caption: "Pasukan jabatan memperagakan prototaip sistem pengurusan maklumat pintar di ruang legar Hospital Baling dengan sambutan hangat seluruh warga jabatan."
    },
    {
      id: "gal-02",
      title: "Bengkel Praktikal & Perkongsian Produktiviti Staf",
      category: "Bengkel & Latihan",
      date: "03 Disember 2026",
      photographer: "Unit Media JKT",
      photoCount: "18 Foto",
      image: "assets/images/gallery-workshop.jpg",
      featured: false,
      caption: "Kolaborasi ceria peserta daripada pelbagai unit berkongsi penyelesaian dokumentasi digital di Bilik Latihan Akademi JKT."
    },
    {
      id: "gal-03",
      title: "Team Building & Hari Keluarga Tasik Eco",
      category: "Team Building",
      date: "14 November 2026",
      photographer: "Kelab Kebajikan JKT",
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
      photographer: "Unit Media JKT",
      photoCount: "36 Foto",
      image: "assets/images/gallery-awards.jpg",
      featured: false,
      caption: "Detik penuh kebanggaan penerima trofi kristal Anugerah Perkhidmatan Cemerlang 2026 di Auditorium Utama."
    },
    {
      id: "gal-05",
      title: "Sesi JKT KopiTalk & Bengkel Komunikasi",
      category: "Bengkel & Latihan",
      date: "18 Oktober 2026",
      photographer: "Unit Latihan JKT",
      photoCount: "12 Foto",
      image: "assets/images/gallery-workshop.jpg",
      featured: false,
      caption: "Perbincangan interaktif bersama staf pelbagai zon mengenai penyeragaman aliran kerja dan penyampaian khidmat mesra pesakit."
    },
    {
      id: "gal-06",
      title: "Pameran Reruai Kualiti Rentas Zon",
      category: "Hari Inovasi",
      date: "02 Oktober 2026",
      photographer: "Unit Media JKT",
      photoCount: "29 Foto",
      image: "assets/images/gallery-innovation.jpg",
      featured: false,
      caption: "Setiap zon menampilkan inisiatif penambahbaikan terbaharu bagi penilaian juri jemputan dan undian pilihan warga jabatan."
    },
    {
      id: "gal-07",
      title: "Aktiviti Cabaran Strategi Kumpulan",
      category: "Team Building",
      date: "15 November 2026",
      photographer: "Kelab Kebajikan JKT",
      photoCount: "21 Foto",
      image: "assets/images/gallery-teambuilding.jpg",
      featured: false,
      caption: "Kerjasama pantas ahli kumpulan menyelesaikan tugasan komunikasi berpasukan semasa sesi retreat tahunan."
    },
    {
      id: "gal-08",
      title: "Malam Apresiasi & Penghargaan Warga JKT",
      category: "Majlis Anugerah",
      date: "14 November 2026",
      photographer: "Unit Media JKT",
      photoCount: "31 Foto",
      image: "assets/images/gallery-awards.jpg",
      featured: false,
      caption: "Penghargaan khas kepada staf paling berdedikasi dan pasukan paling ceria sepanjang tahun 2026."
    }
  ]
};
