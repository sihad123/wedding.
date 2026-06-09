const brandIdentity = {
    whatsappNumber: '6283130200846',
    phoneDisplay: '+62 831-3020-0846',
    email: 'amsihad0@gmail.com',
    address: 'Bandung Timur, Indonesia',
    socialLinks: {
        tiktok: 'https://www.tiktok.com/@sh_project1?is_from_webapp=1&sender_device=pc',
    }
};
const whatsappNumber = brandIdentity.whatsappNumber;
const orderSheetsEndpoint = 'https://script.google.com/macros/s/AKfycbynO2EPOY377QyHhiW2hd125ui-D_ytc5jv-UTH5OBIWK2l9uOoiOANj5AlqQsiL_0A1Q/exec';

function whatsappLink(message = 'Halo SH_Project, saya ingin konsultasi undangan digital.') {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll('[data-social-link]').forEach((link) => {
    const socialName = link.dataset.socialLink;
    const socialUrl = brandIdentity.socialLinks[socialName];

    if (!socialUrl) {
        link.classList.add('hidden');
        link.setAttribute('aria-hidden', 'true');
        link.setAttribute('tabindex', '-1');
        return;
    }

    link.href = socialUrl;
});

document.querySelectorAll('[data-brand-text]').forEach((item) => {
    const key = item.dataset.brandText;
    item.textContent = brandIdentity[key] || item.textContent;
});

document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
    const currentUrl = new URL(link.href);
    const message = currentUrl.searchParams.get('text') || undefined;
    link.href = whatsappLink(message);
});

document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    link.rel = 'noopener noreferrer';
});

const templateData = [
    {
        name: "Royal Gold",
        desc: "Elegan dengan sentuhan emas kerajaan",
        img: "gambar/1.png",
        premium: true,
        themeClass: "preview-theme-royal",
        couple: "Romeo & Juliet",
        date: "Minggu, 24 Desember 2026",
        venue: "Royal Ballroom Bandung",
        styleNote: "Cocok untuk resepsi ballroom, black-tie wedding, dan acara dengan nuansa mewah berkelas.",
        sections: ["Opening premium", "Countdown", "Detail acara", "RSVP VIP"],
        features: ["Animasi opening elegan", "RSVP real-time", "Amplop digital", "Google Maps", "Galeri prewedding premium"]
    },
    {
        name: "Minimalist White",
        desc: "Bersih, modern, dan fokus pada tipografi",
        img: "gambar/2.png",
        premium: false,
        themeClass: "preview-theme-minimal",
        couple: "Alya & Rafi",
        date: "Sabtu, 12 Oktober 2026",
        venue: "Gedung Serbaguna Kota",
        styleNote: "Tampilan ringan dan clean untuk pasangan yang ingin undangan simple, cepat dibuka, dan mudah dibaca.",
        sections: ["Cover minimal", "Profil pengantin", "Jadwal acara", "Lokasi"],
        features: ["Loading cepat", "Layout bersih", "Google Maps", "Form ucapan", "Share link tamu"]
    },
    {
        name: "Islamic Premium",
        desc: "Ornamen kaligrafi dengan nuansa sakral",
        img: "gambar/3.png",
        premium: true,
        themeClass: "preview-theme-islamic",
        couple: "Hasan & Aisha",
        date: "Ahad, 8 November 2026",
        venue: "Masjid Agung Bandung",
        styleNote: "Dirancang untuk akad dan resepsi bernuansa islami dengan ornament lembut, ayat pembuka, dan suasana khidmat.",
        sections: ["Bismillah opening", "Akad nikah", "Resepsi", "Doa pengantin"],
        features: ["Ayat atau doa pembuka", "Jadwal akad & resepsi", "RSVP keluarga", "Maps masjid", "Amplop digital syariah"]
    },
    {
        name: "Floral Garden",
        desc: "Desain cantik dengan bunga cat air",
        img: "gambar/4.png",
        premium: false,
        themeClass: "preview-theme-floral",
        couple: "Nadia & Fajar",
        date: "Minggu, 19 Juli 2026",
        venue: "Taman Anggrek Venue",
        styleNote: "Pas untuk garden party, akad outdoor, atau tema romantis dengan bunga lembut dan warna hangat.",
        sections: ["Cover floral", "Love story", "Galeri", "Ucapan tamu"],
        features: ["Galeri foto", "Love story timeline", "Countdown acara", "Form ucapan", "Maps outdoor venue"]
    },
    {
        name: "Dark Elegant",
        desc: "Nuansa gelap eksklusif seperti website ini",
        img: "gambar/5.png",
        premium: true,
        themeClass: "preview-theme-dark",
        couple: "Arkan & Maya",
        date: "Jumat, 6 Februari 2026",
        venue: "The Grand Hall",
        styleNote: "Tema eksklusif untuk acara malam, ballroom, dan konsep modern luxury dengan kontras kuat.",
        sections: ["Dark cover", "Event detail", "Gallery grid", "RSVP"],
        features: ["Efek transisi mewah", "Musik latar", "RSVP online", "Amplop digital", "Galeri dark mode"]
    },
    {
        name: "Korean Aesthetic",
        desc: "Warna pastel lembut ala drakor",
        img: "gambar/1.png",
        premium: false,
        themeClass: "preview-theme-korean",
        couple: "Dara & Joon",
        date: "Sabtu, 14 Maret 2026",
        venue: "Cafe Terrace Garden",
        styleNote: "Nuansa pastel lembut, cocok untuk intimate wedding, akad rumahan, atau konsep modern casual.",
        sections: ["Soft opening", "Cerita singkat", "Foto pasangan", "Ucapan"],
        features: ["Warna pastel custom", "Love story singkat", "Galeri simple", "Countdown", "Share WhatsApp"]
    },
    {
        name: "Vintage Classic",
        desc: "Nostalgia dengan tekstur kertas kuno",
        img: "gambar/2.png",
        premium: true,
        themeClass: "preview-theme-vintage",
        couple: "Surya & Ratih",
        date: "Kamis, 21 Mei 2026",
        venue: "Pendopo Heritage",
        styleNote: "Gaya klasik seperti surat undangan lama, cocok untuk tema heritage, semi adat, atau venue pendopo.",
        sections: ["Letter opening", "Profil pengantin", "Rundown", "Buku tamu"],
        features: ["Efek kertas klasik", "Rundown acara", "Buku tamu digital", "Maps venue", "Amplop digital"]
    },
    {
        name: "Nature Outdoor",
        desc: "Tema dedaunan rustic untuk outdoor",
        img: "gambar/3.png",
        premium: false,
        themeClass: "preview-theme-nature",
        couple: "Laras & Bagas",
        date: "Minggu, 30 Agustus 2026",
        venue: "Pine Hill Garden",
        styleNote: "Dibuat untuk wedding outdoor, rustic, garden, atau venue alam dengan kesan segar dan natural.",
        sections: ["Nature cover", "Detail lokasi", "Dress code", "Maps"],
        features: ["Highlight lokasi outdoor", "Dress code tamu", "Google Maps", "Countdown", "Galeri alam"]
    },
    {
        name: "Traditional Indonesia",
        desc: "Kaya akan motif batik dan adat nusantara",
        img: "gambar/4.png",
        premium: true,
        themeClass: "preview-theme-traditional",
        couple: "Dewi & Arya",
        date: "Sabtu, 17 Januari 2026",
        venue: "Balai Adat Nusantara",
        styleNote: "Mengangkat motif batik dan warna adat untuk pernikahan tradisional, siraman, akad, hingga resepsi adat.",
        sections: ["Opening adat", "Rangkaian acara", "Galeri adat", "Lokasi"],
        features: ["Motif adat custom", "Rangkaian acara lengkap", "Galeri busana adat", "RSVP keluarga", "Maps venue"]
    },
    {
        name: "Cinematic Interactive",
        desc: "Animasi penuh seperti trailer film layar lebar",
        img: "gambar/5.png",
        premium: true,
        themeClass: "preview-theme-cinematic",
        couple: "Raka & Kirana",
        date: "Sabtu, 28 November 2026",
        venue: "Skyline Rooftop",
        styleNote: "Preview dibuat seperti trailer wedding, cocok untuk pasangan yang ingin pengalaman interaktif dan dramatis.",
        sections: ["Trailer opening", "Scene love story", "Gallery cinematic", "Final RSVP"],
        features: ["Opening ala film", "Animasi section", "Musik dramatis", "Galeri cinematic", "RSVP interaktif"]
    }
];

const templateContainer = document.getElementById('template-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const templateModal = document.getElementById('template-modal');
const modalClose = document.getElementById('modal-close');
const modalWebsitePreview = document.getElementById('modal-website-preview');
const modalBadge = document.getElementById('modal-badge');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalStyleNote = document.getElementById('modal-style-note');
const modalFeatures = document.getElementById('modal-features');
const modalDemo = document.getElementById('modal-demo');
const modalOrder = document.getElementById('modal-order');
const weddingDataForm = document.getElementById('wedding-data-form');
const selectedTemplate = document.getElementById('selected-template');
const orderFormStatus = document.getElementById('order-form-status');
const orderProgressBar = document.getElementById('order-progress-bar');
const orderProgressText = document.getElementById('order-progress-text');
const orderDraftStatus = document.getElementById('order-draft-status');
const orderDraftKey = 'shihadWeddingOrderDraft';
const requiredOrderFields = ['buyerName', 'buyerPhone', 'selectedPackage', 'selectedTemplate', 'brideName', 'groomName', 'weddingDate'];

function getTemplateBadge(item) {
    return item.premium
        ? `<div class="absolute top-4 right-4 bg-gradient-to-r from-gold-400 to-gold-600 text-dark-900 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">Premium</div>`
        : `<div class="absolute top-4 right-4 bg-white/20 backdrop-blur text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Standar</div>`;
}

function renderTemplates(filter = 'all') {
    const filteredTemplates = templateData.filter((item) => {
        if (filter === 'premium') return item.premium;
        if (filter === 'standard') return !item.premium;
        return true;
    });

    templateContainer.innerHTML = filteredTemplates.map((item, index) => {
        const templateIndex = templateData.indexOf(item);
        const delayClass = index % 3 === 1 ? 'reveal-delay-100' : index % 3 === 2 ? 'reveal-delay-200' : '';
        const demoUrl = `demo.html?template=${encodeURIComponent(item.name)}`;

        return `
        <article class="glass-panel rounded-2xl overflow-hidden card-hover reveal ${delayClass} group relative">
            <div class="relative aspect-[3/4] overflow-hidden">
                <img src="${item.img}" alt="Contoh tampilan template ${escapeHTML(item.name)}" class="template-card-image w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100">
                ${getTemplateBadge(item)}
            </div>
            <div class="p-6 border-t border-white/5">
                <h4 class="font-serif text-xl font-bold mb-2 group-hover:text-gold-400 transition-colors">${item.name}</h4>
                <p class="text-gray-400 text-sm mb-4">${item.desc}</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <button type="button" class="preview-btn inline-flex items-center justify-center rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20" data-template-index="${templateIndex}">
                        <i class="fas fa-eye mr-2"></i>Quick View
                    </button>
                    <a href="${demoUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center rounded-xl bg-gold-500 px-4 py-2.5 text-sm font-bold text-dark-900 transition-colors hover:bg-gold-400">
                        <i class="fas fa-up-right-from-square mr-2"></i>Demo Website
                    </a>
                </div>
                <a href="#order-data" data-template-choice="${escapeHTML(item.name)}" class="template-choice block w-full py-2.5 rounded-xl bg-white/5 hover:bg-gold-500 hover:text-dark-900 text-center transition-all font-semibold text-sm border border-white/10 hover:border-transparent">
                    Isi Data Template Ini
                </a>
            </div>
        </article>
    `;
    }).join('');

    reveal();
}

function escapeHTML(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function getPreviewContent(item) {
    const name = item.name.toLowerCase();
    const base = {
        heroLabel: item.premium ? 'Premium Wedding Invitation' : 'Digital Wedding Invitation',
        titleLine: 'The Wedding Of',
        quote: 'Dengan penuh cinta, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan menjadi bagian dari hari bahagia kami.',
        groomParent: 'Bapak Hendra & Ibu Sari',
        brideParent: 'Bapak Ahmad & Ibu Lina',
        eventOne: 'Akad Nikah',
        eventTwo: 'Resepsi',
        eventOneTime: '08.00 WIB',
        eventTwoTime: '11.00 WIB',
        dressCode: 'Gold, black, atau earth tone',
        giftTitle: 'Amplop Digital',
        rsvpTitle: 'Konfirmasi Kehadiran',
        mapTitle: 'Google Maps Venue',
        galleryTitle: 'Galeri Prewedding',
        storyTitle: 'Perjalanan Cinta',
        closingTitle: 'Terima Kasih',
        accentIcon: 'fa-heart'
    };

    if (name.includes('minimalist')) {
        return {
            ...base,
            heroLabel: 'Clean Invitation',
            titleLine: 'A Simple Love Story',
            quote: 'Sederhana, rapi, dan hangat untuk kabar bahagia yang mudah dibaca semua tamu.',
            dressCode: 'Putih, abu, atau navy',
            accentIcon: 'fa-circle'
        };
    }

    if (name.includes('islamic')) {
        return {
            ...base,
            heroLabel: 'Bismillahirrahmanirrahim',
            titleLine: 'Walimatul Ursy',
            quote: 'Semoga Allah menghimpun yang terserak dari keduanya, memberkahi mereka, dan meningkatkan kualitas keturunannya.',
            eventOne: 'Akad Nikah',
            eventTwo: 'Walimatul Ursy',
            eventTwoTime: '11.30 WIB',
            dressCode: 'Putih, emerald, atau gold',
            giftTitle: 'Amplop Digital Syariah',
            closingTitle: 'Jazakumullahu Khairan',
            accentIcon: 'fa-mosque'
        };
    }

    if (name.includes('floral')) {
        return {
            ...base,
            heroLabel: 'Garden Wedding',
            titleLine: 'Blooming Together',
            quote: 'Di antara bunga dan doa terbaik, kisah kami bertumbuh menuju janji seumur hidup.',
            dressCode: 'Pastel, rose, atau sage',
            galleryTitle: 'Galeri Garden',
            storyTitle: 'Bunga, Doa, dan Janji',
            accentIcon: 'fa-spa'
        };
    }

    if (name.includes('dark')) {
        return {
            ...base,
            heroLabel: 'Evening Reception',
            titleLine: 'Modern Luxury Invitation',
            quote: 'Sebuah malam penuh cahaya, musik, dan cerita cinta yang ingin kami rayakan bersama.',
            dressCode: 'Black formal atau champagne',
            galleryTitle: 'Galeri Malam',
            accentIcon: 'fa-gem'
        };
    }

    if (name.includes('korean')) {
        return {
            ...base,
            heroLabel: 'Soft Romantic Day',
            titleLine: 'Sweet Wedding Day',
            quote: 'Hari kecil yang hangat, penuh senyum, foto manis, dan ucapan dari orang-orang terdekat.',
            dressCode: 'Blush, cream, atau soft blue',
            accentIcon: 'fa-cloud'
        };
    }

    if (name.includes('vintage')) {
        return {
            ...base,
            heroLabel: 'Classic Love Letter',
            titleLine: 'A Letter to Forever',
            quote: 'Seperti surat lama yang disimpan baik-baik, kami ingin mengabadikan janji ini bersama keluarga tercinta.',
            dressCode: 'Cokelat, ivory, atau maroon',
            accentIcon: 'fa-feather'
        };
    }

    if (name.includes('nature')) {
        return {
            ...base,
            heroLabel: 'Outdoor Wedding',
            titleLine: 'Nature & Love',
            quote: 'Di bawah langit terbuka dan udara segar, kami memulai babak baru kehidupan.',
            dressCode: 'Sage, olive, atau linen',
            galleryTitle: 'Galeri Alam',
            storyTitle: 'Jejak di Alam',
            accentIcon: 'fa-leaf'
        };
    }

    if (name.includes('traditional')) {
        return {
            ...base,
            heroLabel: 'Pernikahan Adat Nusantara',
            titleLine: 'Pernikahan Adat',
            quote: 'Dengan hormat dan bahagia, kami mengundang keluarga besar untuk menyaksikan rangkaian acara adat kami.',
            eventTwo: 'Resepsi Adat',
            eventTwoTime: '12.00 WIB',
            dressCode: 'Batik atau busana formal',
            storyTitle: 'Rangkaian Adat',
            accentIcon: 'fa-fan'
        };
    }

    if (name.includes('cinematic')) {
        return {
            ...base,
            heroLabel: 'A Wedding Story',
            titleLine: 'A Cinematic Journey',
            quote: 'Satu layar, satu cerita, satu hari yang akan diputar ulang dalam ingatan selamanya.',
            eventOne: 'Premiere Ceremony',
            eventTwo: 'Reception Scene',
            dressCode: 'Black, red, atau silver',
            galleryTitle: 'Cinematic Gallery',
            storyTitle: 'Scene by Scene',
            closingTitle: 'The End Credits',
            accentIcon: 'fa-film'
        };
    }

    return base;
}

function getTemplateGallery(item) {
    const images = ['gambar/1.png', 'gambar/2.png', 'gambar/3.png', 'gambar/4.png', 'gambar/5.png'];
    const startIndex = Math.max(0, images.indexOf(item.img));
    return images.map((_, index) => images[(startIndex + index) % images.length]);
}

function openTemplateModal(templateIndex) {
    const item = templateData[templateIndex];
    if (!item) return;

    modalWebsitePreview.innerHTML = `
        <iframe
            title="Quick View ${escapeHTML(item.name)}"
            src="demo.html?template=${encodeURIComponent(item.name)}"
            class="block h-[78vh] min-h-[620px] w-full rounded-2xl border-0 bg-black"
            loading="lazy"
        ></iframe>
    `;
    modalTitle.textContent = item.name;
    modalDesc.textContent = item.desc;
    modalStyleNote.textContent = item.styleNote;
    modalFeatures.innerHTML = item.features.map((feature) => `
        <li class="flex items-start gap-3">
            <i class="fas fa-check-circle mt-0.5 text-gold-500"></i>
            <span>${escapeHTML(feature)}</span>
        </li>
    `).join('');
    modalDemo.href = `demo.html?template=${encodeURIComponent(item.name)}`;
    modalOrder.href = '#order-data';
    modalOrder.dataset.templateChoice = item.name;
    modalBadge.textContent = item.premium ? 'Premium' : 'Standar';
    modalBadge.className = item.premium
        ? 'w-fit mb-4 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-dark-900'
        : 'w-fit mb-4 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white';
    templateModal.classList.remove('hidden');
    templateModal.classList.add('flex');
    document.body.classList.add('modal-open');

    // Reset scroll position modal content if any
    const modalContent = templateModal.querySelector('.glass-panel');
    if (modalContent) modalContent.scrollTop = 0;
}

function closeTemplateModal() {
    templateModal.classList.add('hidden');
    templateModal.classList.remove('flex');
    document.body.classList.remove('modal-open');
}

function fillTemplateOptions() {
    if (!selectedTemplate) return;
    selectedTemplate.insertAdjacentHTML('beforeend', templateData.map((item) => (
        `<option>${escapeHTML(item.name)}</option>`
    )).join(''));
}

function getFormValue(formData, key, fallback = '-') {
    const value = String(formData.get(key) || '').trim();
    return value || fallback;
}

function getFileSummary(inputId) {
    const input = document.getElementById(inputId);
    if (!input || !input.files.length) return 'Belum dipilih';

    const names = Array.from(input.files).map((file) => file.name);
    if (names.length === 1) return names[0];
    return `${names.length} file: ${names.slice(0, 4).join(', ')}${names.length > 4 ? ', dst.' : ''}`;
}

function formatOrderRows(rows) {
    const labelWidth = Math.max(...rows.map(([label]) => label.length));

    return rows.map(([label, value]) => {
        const cleanValue = String(value || '-').replace(/\s+/g, ' ').trim() || '-';
        return `${label.padEnd(labelWidth, ' ')} : ${cleanValue}`;
    }).join('\n');
}

function formatOrderSection(title, rows) {
    return `*${title}*\n\`\`\`\n${formatOrderRows(rows)}\n\`\`\``;
}

function buildOrderMessage(form) {
    const formData = new FormData(form);
    const sections = [
        formatOrderSection('DATA PEMESAN', [
            ['Nama', getFormValue(formData, 'buyerName')],
            ['WhatsApp', getFormValue(formData, 'buyerPhone')],
            ['Paket', getFormValue(formData, 'selectedPackage')],
            ['Template', getFormValue(formData, 'selectedTemplate')]
        ]),
        formatOrderSection('DATA PENGANTIN', [
            ['Pengantin Wanita', getFormValue(formData, 'brideName')],
            ['Pengantin Pria', getFormValue(formData, 'groomName')],
            ['Orang Tua Wanita', getFormValue(formData, 'brideParents')],
            ['Orang Tua Pria', getFormValue(formData, 'groomParents')]
        ]),
        formatOrderSection('DETAIL ACARA', [
            ['Tanggal', getFormValue(formData, 'weddingDate')],
            ['Jam', getFormValue(formData, 'eventTime')],
            ['Venue', getFormValue(formData, 'venueName')],
            ['Alamat', getFormValue(formData, 'venueAddress')],
            ['Google Maps', getFormValue(formData, 'mapsLink')]
        ]),
        formatOrderSection('FOTO & MEDIA', [
            ['Foto Cover', getFileSummary('cover-photo')],
            ['Galeri', getFileSummary('gallery-photos')],
            ['Link Drive Foto', getFormValue(formData, 'driveLink')],
            ['Musik', getFormValue(formData, 'musicRequest')]
        ]),
        formatOrderSection('FITUR TAMBAHAN', [
            ['Amplop Digital', getFormValue(formData, 'digitalEnvelope')],
            ['Rekening / QRIS', getFormValue(formData, 'bankAccount')],
            ['Dress Code', getFormValue(formData, 'dressCode')],
            ['Domain / Link', getFormValue(formData, 'domainRequest')]
        ]),
        formatOrderSection('LOVE STORY', [
            ['Cerita', getFormValue(formData, 'loveStory')]
        ]),
        formatOrderSection('CATATAN DESAIN', [
            ['Catatan', getFormValue(formData, 'designNotes')]
        ])
    ];

    return [
        '*ORDER UNDANGAN DIGITAL*',
        'Halo SHIHAD_Project, saya ingin mengirim data undangan pernikahan.',
        '',
        ...sections,
        '',
        '_Catatan: file foto asli akan saya kirim terpisah lewat WhatsApp atau Google Drive._'
    ].join('\n\n');
}

function buildOrderPayload(form) {
    const formData = new FormData(form);
    const getValue = (key) => getFormValue(formData, key, '');

    return {
        submittedAt: new Date().toISOString(),
        pageUrl: window.location.href,
        buyerName: getValue('buyerName'),
        buyerPhone: getValue('buyerPhone'),
        selectedPackage: getValue('selectedPackage'),
        selectedTemplate: getValue('selectedTemplate'),
        brideName: getValue('brideName'),
        groomName: getValue('groomName'),
        brideParents: getValue('brideParents'),
        groomParents: getValue('groomParents'),
        weddingDate: getValue('weddingDate'),
        eventTime: getValue('eventTime'),
        venueName: getValue('venueName'),
        venueAddress: getValue('venueAddress'),
        mapsLink: getValue('mapsLink'),
        coverPhoto: getFileSummary('cover-photo'),
        galleryPhotos: getFileSummary('gallery-photos'),
        driveLink: getValue('driveLink'),
        musicRequest: getValue('musicRequest'),
        digitalEnvelope: getValue('digitalEnvelope'),
        bankAccount: getValue('bankAccount'),
        dressCode: getValue('dressCode'),
        domainRequest: getValue('domainRequest'),
        loveStory: getValue('loveStory'),
        designNotes: getValue('designNotes')
    };
}

function getOrderDraftData() {
    const formData = new FormData(weddingDataForm);
    const data = {};

    formData.forEach((value, key) => {
        if (typeof value === 'string') data[key] = value;
    });

    return data;
}

function saveOrderDraft() {
    localStorage.setItem(orderDraftKey, JSON.stringify(getOrderDraftData()));
    if (orderDraftStatus) {
        orderDraftStatus.textContent = 'Draft tersimpan otomatis. Pelanggan bisa lanjut isi kapan saja di browser ini.';
    }
}

function restoreOrderDraft() {
    const rawDraft = localStorage.getItem(orderDraftKey);
    if (!rawDraft) return;

    try {
        const draft = JSON.parse(rawDraft);
        Object.entries(draft).forEach(([name, value]) => {
            const field = weddingDataForm.elements[name];
            if (field && field.type !== 'file' && !field.value) {
                field.value = value;
            }
        });
        if (orderDraftStatus) {
            orderDraftStatus.textContent = 'Draft sebelumnya dipulihkan otomatis.';
        }
    } catch (error) {
        localStorage.removeItem(orderDraftKey);
    }
}

function updateOrderProgress() {
    const filledCount = requiredOrderFields.filter((name) => {
        const field = weddingDataForm.elements[name];
        return field && String(field.value || '').trim();
    }).length;
    const progress = Math.round((filledCount / requiredOrderFields.length) * 100);

    if (orderProgressBar) orderProgressBar.style.width = `${progress}%`;
    if (orderProgressText) orderProgressText.textContent = `${progress}%`;
}

function setOrderStatus(message, type = 'info') {
    orderFormStatus.textContent = message;
    orderFormStatus.classList.remove('hidden', 'border-red-500/30', 'bg-red-500/10', 'text-red-200', 'border-green-500/30', 'bg-green-500/10', 'text-green-200', 'border-gold-500/20', 'bg-gold-500/10', 'text-gold-200');

    if (type === 'error') {
        orderFormStatus.classList.add('border-red-500/30', 'bg-red-500/10', 'text-red-200');
    } else if (type === 'success') {
        orderFormStatus.classList.add('border-green-500/30', 'bg-green-500/10', 'text-green-200');
    } else {
        orderFormStatus.classList.add('border-gold-500/20', 'bg-gold-500/10', 'text-gold-200');
    }
}

async function submitOrderToSheets(payload) {
    if (!orderSheetsEndpoint || orderSheetsEndpoint.includes('AKfycbxxxx')) {
        return { saved: false, skipped: true };
    }

    try {
        // Menggunakan mode: 'no-cors' karena Apps Script Web App seringkali 
        // tidak memberikan header CORS yang tepat pada response POST langsung.
        await fetch(orderSheetsEndpoint, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8'
            },
            body: JSON.stringify(payload)
        });

        // Dengan no-cors, kita tidak bisa membaca response body, 
        // tapi jika tidak ada error throw, kita anggap request terkirim.
        return { saved: true, skipped: false };
    } catch (error) {
        console.error('Error submitting to Sheets:', error);
        throw error;
    }
}

function initWeddingDataForm() {
    if (!weddingDataForm) return;

    fillTemplateOptions();
    restoreOrderDraft();
    updateOrderProgress();

    const orderSection = document.getElementById('order-data');
    const scrollToOrderForm = () => {
        orderSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const params = new URLSearchParams(window.location.search);
    const templateFromUrl = params.get('template');
    const packageFromUrl = params.get('package');

    if (templateFromUrl && Array.from(selectedTemplate.options).some((option) => option.value === templateFromUrl)) {
        selectedTemplate.value = templateFromUrl;
        saveOrderDraft();
        updateOrderProgress();
    }
    if (packageFromUrl) {
        const packageSelect = document.getElementById('selected-package');
        if (Array.from(packageSelect.options).some((option) => option.value === packageFromUrl)) {
            packageSelect.value = packageFromUrl;
            saveOrderDraft();
            updateOrderProgress();
        }
    }
    if (window.location.hash === '#order-data' && (templateFromUrl || packageFromUrl)) {
        window.setTimeout(scrollToOrderForm, 250);
    }

    document.querySelectorAll('[data-package-choice]').forEach((button) => {
        button.addEventListener('click', () => {
            document.getElementById('selected-package').value = button.dataset.packageChoice;
            saveOrderDraft();
            updateOrderProgress();
            scrollToOrderForm();
        });
    });

    document.addEventListener('click', (event) => {
        const templateButton = event.target.closest('[data-template-choice]');
        if (!templateButton) return;

        event.preventDefault();
        selectedTemplate.value = templateButton.dataset.templateChoice;
        saveOrderDraft();
        updateOrderProgress();
        closeTemplateModal();
        scrollToOrderForm();
    });

    weddingDataForm.addEventListener('input', () => {
        saveOrderDraft();
        updateOrderProgress();
    });

    weddingDataForm.addEventListener('change', () => {
        saveOrderDraft();
        updateOrderProgress();
    });

    document.querySelectorAll('.order-file-input').forEach((input) => {
        input.addEventListener('change', () => {
            const label = document.querySelector(`[data-file-name-for="${input.id}"]`);
            if (!label) return;
            label.textContent = getFileSummary(input.id);
        });
    });

    weddingDataForm.addEventListener('reset', () => {
        window.setTimeout(() => {
            document.querySelectorAll('.file-name').forEach((label) => {
                label.textContent = 'Belum ada file dipilih';
            });
            orderFormStatus.classList.add('hidden');
            orderFormStatus.textContent = '';
            localStorage.removeItem(orderDraftKey);
            if (orderDraftStatus) orderDraftStatus.textContent = 'Draft dikosongkan. Isi ulang data dari awal.';
            updateOrderProgress();
        }, 0);
    });

    weddingDataForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!weddingDataForm.reportValidity()) return;

        const submitButton = weddingDataForm.querySelector('button[type="submit"]');
        const message = buildOrderMessage(weddingDataForm);
        const payload = buildOrderPayload(weddingDataForm);

        submitButton.disabled = true;
        submitButton.classList.add('opacity-70', 'cursor-not-allowed');
        setOrderStatus('Sedang mengirim data order. Mohon tunggu sebentar...');

        try {
            const result = await submitOrderToSheets(payload);
            if (result.skipped) {
                setOrderStatus('Endpoint Google Sheets belum diisi, jadi data tidak disimpan otomatis. WhatsApp akan terbuka sebagai fallback.', 'info');
            } else {
                setOrderStatus('Permintaan pengiriman sudah dibuka ke endpoint Google Sheets. WhatsApp akan terbuka untuk konfirmasi ke admin.', 'success');
            }
            localStorage.removeItem(orderDraftKey);
            window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
        } catch (error) {
            setOrderStatus('Data belum berhasil tersimpan ke Google Sheets. WhatsApp tetap dibuka agar order tidak hilang.', 'error');
            window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
        } finally {
            submitButton.disabled = false;
            submitButton.classList.remove('opacity-70', 'cursor-not-allowed');
        }
    });
}

renderTemplates();
initWeddingDataForm();

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        filterButtons.forEach((item) => item.classList.remove('active'));
        button.classList.add('active');
        renderTemplates(button.dataset.filter);
    });
});

templateContainer.addEventListener('click', (event) => {
    const previewButton = event.target.closest('.preview-btn');
    if (!previewButton) return;
    openTemplateModal(Number(previewButton.dataset.templateIndex));
});

modalClose.addEventListener('click', closeTemplateModal);
templateModal.addEventListener('click', (event) => {
    if (event.target === templateModal) closeTemplateModal();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeTemplateModal();
});

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
    }, 800);
});

const cursorGlow = document.getElementById('cursor-glow');
if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });
}

function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);
reveal();

const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg', 'bg-dark-900/90');
        navbar.classList.remove('bg-dark-900/70');
    } else {
        navbar.classList.remove('shadow-lg', 'bg-dark-900/90');
        navbar.classList.add('bg-dark-900/70');
    }

    if (window.scrollY > 500) {
        backToTop.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTop.classList.add('opacity-100', 'translate-y-0');
    } else {
        backToTop.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTop.classList.remove('opacity-100', 'translate-y-0');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');
let menuOpen = false;

mobileBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    if (menuOpen) {
        mobileMenu.classList.add('open');
        mobileBtn.innerHTML = '<i class="fas fa-times text-2xl"></i>';
        mobileBtn.setAttribute('aria-label', 'Tutup menu navigasi');
        mobileBtn.setAttribute('title', 'Tutup menu navigasi');
        document.body.style.overflow = 'hidden';
    } else {
        mobileMenu.classList.remove('open');
        mobileBtn.innerHTML = '<i class="fas fa-bars text-2xl"></i>';
        mobileBtn.setAttribute('aria-label', 'Buka menu navigasi');
        mobileBtn.setAttribute('title', 'Buka menu navigasi');
        document.body.style.overflow = 'auto';
    }
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileBtn.innerHTML = '<i class="fas fa-bars text-2xl"></i>';
        mobileBtn.setAttribute('aria-label', 'Buka menu navigasi');
        mobileBtn.setAttribute('title', 'Buka menu navigasi');
        document.body.style.overflow = 'auto';
        menuOpen = false;
    });
});

const musicBtn = document.getElementById('music-toggle');
const musicStatus = document.getElementById('music-status');
const backgroundMusic = document.getElementById('background-music');
let isPlaying = false;

backgroundMusic.volume = 0.55;

function syncMusicButton(playing) {
    const icon = musicBtn.querySelector('i');
    isPlaying = playing;

    icon.classList.toggle('fa-music', !playing);
    icon.classList.toggle('fa-pause', playing);
    musicStatus.classList.toggle('hidden', !playing);
    musicStatus.classList.toggle('flex', playing);
    musicBtn.setAttribute('aria-label', playing ? 'Jeda musik latar' : 'Putar musik latar');
    musicBtn.setAttribute('aria-pressed', String(playing));
    musicBtn.setAttribute('title', playing ? 'Jeda musik latar' : 'Putar musik latar');
}

function playBackgroundMusic() {
    return backgroundMusic.play()
        .then(() => {
            syncMusicButton(true);
            return true;
        })
        .catch(() => false);
}

function pauseBackgroundMusic() {
    backgroundMusic.pause();
    syncMusicButton(false);
}

function enableMusicOnFirstInteraction() {
    const playOnce = () => {
        playBackgroundMusic().then((played) => {
            if (played) {
                document.removeEventListener('pointerdown', playOnce);
                document.removeEventListener('keydown', playOnce);
                document.removeEventListener('touchstart', playOnce);
            }
        });
    };

    document.addEventListener('pointerdown', playOnce, { once: true });
    document.addEventListener('keydown', playOnce, { once: true });
    document.addEventListener('touchstart', playOnce, { once: true });
}

window.addEventListener('load', () => {
    playBackgroundMusic().then((played) => {
        if (!played) enableMusicOnFirstInteraction();
    });
});

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseBackgroundMusic();
    } else {
        playBackgroundMusic();
    }
});

const detailsElements = document.querySelectorAll("details");
detailsElements.forEach((targetDetail) => {
    targetDetail.addEventListener("click", () => {
        detailsElements.forEach((detail) => {
            if (detail !== targetDetail) {
                detail.removeAttribute("open");
            }
        });
    });
});
