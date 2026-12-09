window.CELOE_THEME_CONFIG = {
    // 1. CUSTOM LOGO NAVBAR & TAB ICON
    customLogoUrl: "https://media.tenor.com/fc4WBHISEP0AAAAM/yuzuha-smug-yuzuha-zzz.gif",
    customLogoHeight: "38px",
    customLogoHref: "#top",
    customFaviconUrl: "",

    // 2. URL WALLPAPER
    wallpaperSilk: "../assets/wallpaper-silk.jpg",
    wallpaperVelvet: "../assets/wallpaper-velvet.jpg",

    // 3. KONFIGURASI X, Y, Z WALLPAPER & PARALLAX
    silkPos: "center 30%",
    silkZoom: 1.0,
    velvetPos: "center 30%",
    velvetZoom: 1.0,
    parallaxDepth: 14,

    // 4. IDENTITAS USER & WARNA TEMA
    userName: "Student Explorer",
    subtitle: "Informatics • Telkom University",
    primary: "#cf4f76",
    primaryDark: "#9e3354",
    primaryLight: "#ff85a9",
    ivory: "#FFFDF7",

    // 5. HORIZONTAL AGENT DOSSIER CARD
    charCard: {
        enabled: true,
        tilt3D: true,
        portrait: "https://media1.tenor.com/m/_pAFWscz2z4AAAAd/zenless-zone-zero-ukinami-yuzuha.gif",
        portraitPos: "center 12%",
        rank: "S",
        name: "Ukinami Yuzuha",
        game: "Zenless Zone Zero",
        faction: "Spook Shack",
        specialty: "Physical • Support",
        moods: {
            smug: {
                label: "😏 Smug",
                badge: "😏 SMUG MODE",
                accent: "#cf4f76",
                glow: "rgba(207, 79, 118, 0.36)",
                quotes: [
                    "\"Fufufu~ lihat tuh progress bar matkulnya makin naik. Pertahankan terus ya!\"",
                    "\"Hehe, lagi ngejar deadline tugas ya? Tenang, Spook Shack selalu mantau dari balik layar~\"",
                    "\"Satu modul lagi kelar hari ini—ritme belajarmu sudah di jalur yang tepat!\""
                ]
            },
            chill: {
                label: "🍵 Chill",
                badge: "🍵 CHILL VIBES",
                accent: "#38a889",
                glow: "rgba(56, 168, 137, 0.34)",
                quotes: [
                    "\"Jangan lupa istirahat sebentar! Otak juga butuh recharge biar nggak overheat.\"",
                    "\"Kalau materi kuliah hari ini bikin pusing, pelan-pelan tapi pasti tembus~\"",
                    "\"Tarik napas dulu, nyalain Hollow Radio di atas, terus kerjain pelan-pelan~\""
                ]
            },
            hype: {
                label: "⚡ Hype",
                badge: "⚡ FULL HYPE",
                accent: "#f59e0b",
                glow: "rgba(245, 158, 11, 0.36)",
                quotes: [
                    "\"Baru buka dashboard? Sini aku kasih buff Physical Support biar ngodingnya makin sat-set!\"",
                    "\"Kamanosuke bilang tugas hari ini kelar semua kok. Percaya aja deh!\"",
                    "\"Catatan di Spook Shack Sticky Notes jangan cuma dipajang loh, dicentang satu-satu biar lega~\""
                ]
            },
            sleepy: {
                label: "🌙 Sleepy",
                badge: "🌙 NIGHT SHIFT",
                accent: "#9b6bce",
                glow: "rgba(155, 107, 206, 0.38)",
                quotes: [
                    "\"Begadang boleh, asal ditemenin aku sama Kamanosuke. Kalau udah ngantuk banget, wajib tidur ya!\"",
                    "\"Hoaaam~ udah malam tapi masih mantengin dashboard? Satu tugas lagi habis itu istirahat ya~\"",
                    "\"Mode malam aktif... lampu kamar diredupin dikit biar mata kamu nggak gampang lelah~\""
                ]
            }
        },
        quotes: [
            "\"Hehe, lagi ngejar deadline tugas ya? Tenang, Spook Shack selalu mantau dari balik layar~\"",
            "\"Jangan lupa istirahat sebentar! Otak juga butuh recharge biar nggak overheat.\"",
            "\"Kamanosuke bilang tugas hari ini kelar semua kok. Percaya aja deh!\""
        ],
        bioSpecs: [
            { label: "Additional Code", value: "ES-07" },
            { label: "Gender & Species", value: "Female • Human" },
            { label: "Height", value: "162cm (5'4\")" },
            { label: "Birthday", value: "November 2nd" },
            { label: "Faction", value: "Spook Shack" },
            { label: "Specialty", value: "Physical • Support" }
        ],
        gearSpecs: [
            { label: "Affiliation", value: "Mystic Wares" },
            { label: "Exclusive W-Engine", value: "Metanukimorphosis" },
            { label: "Namecard", value: "Proof of Companionship" },
            { label: "Inter-Knot Alias", value: "Yuzupepper" },
            { label: "Godfinger Alias", value: "Kamanosuke" },
            { label: "Release Version", value: "Version 2.1" }
        ],
        interKnotLinks: [
            { code: "IK-01", title: "Academic Portal", desc: "Portal Akademik, Nilai & Transkrip", url: "#" },
            { code: "IK-02", title: "My Courses LMS", desc: "Daftar Lengkap Mata Kuliah", url: "#" },
            { code: "IK-03", title: "Digital Library", desc: "Katalog Jurnal & Referensi", url: "#" },
            { code: "IK-04", title: "Calendar & Schedule", desc: "Kalender Tenggat Tugas LMS", url: "#" },
            { code: "IK-05", title: "GitHub Workspace", desc: "Repositori & Proyek Koding", url: "https://github.com/" },
            { code: "IK-06", title: "Cloud Drive", desc: "Berkas Kelompok & Laporan", url: "https://drive.google.com/" }
        ]
    },

    // 6. STICKY NOTES BOARD & SPOOK SHACK VAULT
    stickyNotes: {
        enabled: true,
        title: "Spook Shack Sticky Notes",
        subtitle: "Catatan cepat pribadi • Tersimpan otomatis & mendukung backup .json",
        defaultNotes: [
            {
                id: "note-1",
                title: "Target Minggu Ini ✨",
                body: "- Cicil Assignment 3 Arsitektur Sistem\n- Review materi Keamanan Jaringan\n- Tekan Alt+K untuk membuka Inter-Knot Command Palette!",
                color: "rose",
                pinned: true,
                updatedAt: "Pinned Memo"
            },
            {
                id: "note-2",
                title: "Tips Produktivitas 🎀",
                body: "Klik langsung teks di kotak ini untuk mengedit catatan. Gunakan tombol Export/Import Vault di kanan atas untuk cadangan data .json.",
                color: "amber",
                pinned: false,
                updatedAt: "Starter Note"
            }
        ]
    },

    // 7. LIVE DEADLINE COUNTDOWN, HOLLOW THREAT & DYNAMIC TAB ALERT
    hollowAlert: {
        enabled: true,
        urgentHours: 24,
        tabAlertHours: 48,
        tabAlertTitle: "⚠️ [Deadline <48j] Dashboard",
        urgentQuotes: [
            "\"⚠️ HOLLOW THREAT DETECTED! Deadline kurang dari 24 jam lagi! Ayo fokus selesaikan sekarang!\"",
            "\"Kamanosuke panik tuh liat timer-nya! Gas kerjain tugas terdekat dulu sebelum Hollow-nya melebar~\"",
            "\"Mode siaga aktif! Tutup tab distraksi sebentar, kita beresin deadline ini bareng Spook Shack!\""
        ]
    },

    // 8. AMBIENT FIREFLIES, CURSOR TRAIL RING & UI SFX
    ambientFx: {
        firefliesDefault: true,
        fireflyCount: 24,
        cursorTrailDefault: true,
        uiSfxDefault: true
    },

    // 9. HOLLOW DIVE POMODORO TIMER
    hollowDive: {
        enabled: true,
        presets: [
            { id: "25-5", label: "25/5m", focusMin: 25, breakMin: 5 },
            { id: "50-10", label: "50/10m", focusMin: 50, breakMin: 10 }
        ],
        completeQuotes: [
            "\"🎉 Hollow Dive selesai! Streak fokusmu nambah lagi nih. Istirahat dulu 5 menit ya~\"",
            "\"Fufufu~ fokus penuh tanpa distraksi! Yuzuha & Kamanosuke bangga sama progresmu hari ini!\"",
            "\"Sesi selesai! Tarik napas, minum air putih, siap lanjut ke ronde berikutnya kalau masih semangat~\""
        ]
    },

    // 10. HOLLOW RADIO (OFFLINE WEB AUDIO SYNTH)
    hollowRadio: {
        enabled: true,
        defaultVolume: 0.25
    },

    // 11. KAMANOSUKE CORNER COMPANION
    kamanosuke: {
        enabled: true,
        name: "Kamanosuke",
        customAvatarUrl: "",
        messages: [
            "Pon-poko! Jangan lupa cek Timeline sebelum tutup dashboard ya~",
            "Yuzuha titip pesan: minum air putih dulu biar fokus ngoding & ngerjain tugasnya!",
            "Klik aku kapan aja kalau butuh hujan kelopak bunga buat penyemangat~ 🌸",
            "Coba nyalain Hollow Dive Pomodoro di atas biar sesi belajarmu makin terukur!",
            "Tekan Alt + K atau Ctrl + K untuk membuka Inter-Knot Command Palette!"
        ]
    },

    // 12. WARNA TOMBOL AKSESIBILITAS POJOK KIRI BAWAH
    a11yButton: {
        recolor: true,
        filterCss: "hue-rotate(115deg) saturate(1.15) brightness(0.96)"
    }
};