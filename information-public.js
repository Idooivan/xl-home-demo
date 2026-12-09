
import { db } from "./firebase-config.js";

import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// Informasi awal sebagai cadangan apabila Firestore tidak tersedia.
const defaults = {
  heroTitle: "XL HOME",
  heroHeadline: "Internet Rumah Cepat, Stabil dan Terjangkau",
  heroDescription:
    "Nikmati pilihan koneksi internet fiber optik dan tanpa kabel untuk streaming, gaming, belajar, serta bekerja dari rumah.",

  benefitsTitle:
    "Internet yang Mendukung Aktivitas di Rumah",
  benefitsDescription:
    "Satu koneksi untuk berbagai kebutuhan digital keluarga.",

  benefits: [
    {
      title: "Streaming & hiburan",
      description:
        "Nikmati hiburan digital dengan pilihan kecepatan yang sesuai kebutuhan."
    },
    {
      title: "Gaming & belajar",
      description:
        "Dukung aktivitas belajar dan permainan daring."
    },
    {
      title: "Kerja dari rumah",
      description:
        "Terhubung untuk rapat online dan produktivitas sehari-hari."
    },
    {
      title: "Banyak perangkat",
      description:
        "Dukung berbagai perangkat dan kebutuhan smart home."
    }
  ],

  stepsTitle: "Cara Berlangganan",
  stepsDescription:
    "Proses pendaftaran dilakukan melalui tahapan berikut.",

  steps: [
    {
      title: "Isi data pelanggan",
      description:
        "Lengkapi informasi pendaftaran melalui proses resmi."
    },
    {
      title: "Verifikasi email",
      description:
        "Pelanggan melakukan verifikasi melalui email."
    },
    {
      title: "Lakukan pembayaran",
      description:
        "Ikuti instruksi pembayaran melalui kanal resmi yang tersedia."
    },
    {
      title: "Jadwalkan pemasangan",
      description:
        "Tim terkait membantu proses penjadwalan pemasangan."
    }
  ],

  requirementsTitle: "Persyaratan Pemasangan",
  requirementsDescription:
    "Siapkan informasi berikut agar proses pendaftaran dan pengecekan lokasi lebih mudah.",

  requirements: [
    "Foto KTP",
    "Email aktif",
    "Nomor HP utama",
    "Nomor HP alternatif",
    "Alamat lengkap",
    "Share location / titik lokasi",
    "Foto rumah"
  ]
};

function updateText(selector, value) {
  const element = document.querySelector(selector);

  if (element && typeof value === "string" && value.trim()) {
    element.textContent = value;
  }
}

function updateCards(selector, items) {
  const cards = document.querySelectorAll(selector);

  if (!Array.isArray(items) || items.length !== cards.length) {
    return;
  }

  items.forEach((item, index) => {
    if (
      !item ||
      typeof item.title !== "string" ||
      typeof item.description !== "string" ||
      !item.title.trim() ||
      !item.description.trim()
    ) {
      return;
    }

    const card = cards[index];
    const title = card.querySelector("h3");
    const description = card.querySelector("p");

    if (title) title.textContent = item.title;
    if (description) description.textContent = item.description;
  });
}

function updateRequirements(items) {
  const list = document.querySelector("#syarat .check-list");

  if (
    !list ||
    !Array.isArray(items) ||
    items.length === 0 ||
    !items.every(
      item => typeof item === "string" && item.trim()
    )
  ) {
    return;
  }

  list.replaceChildren();

  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function applyInformation(data) {
  // Beranda
  updateText(".hero-text h1", data.heroTitle);
  updateText(".hero-text h2", data.heroHeadline);
  updateText(".hero-text .hero-lead", data.heroDescription);

  // Keunggulan
  updateText(
    ".benefits-section .section-heading h2",
    data.benefitsTitle
  );

  updateText(
    ".benefits-section .section-heading > p:not(.eyebrow)",
    data.benefitsDescription
  );

  updateCards(
    ".benefits-section .benefit-grid article",
    data.benefits
  );

  // Cara berlangganan
  updateText(
    "#cara .section-heading h2",
    data.stepsTitle
  );

  updateText(
    "#cara .section-heading > p:not(.eyebrow)",
    data.stepsDescription
  );

  updateCards(
    "#cara .steps article",
    data.steps
  );

  // Persyaratan pemasangan
  updateText(
    "#syarat .requirements-layout h2",
    data.requirementsTitle
  );

  updateText(
    "#syarat .requirements-layout > div > p:not(.eyebrow)",
    data.requirementsDescription
  );

  updateRequirements(data.requirements);
}

async function loadInformation() {
  try {
    const infoRef = doc(db, "site_content", "information");
    const snapshot = await getDoc(infoRef);

    if (!snapshot.exists()) {
      console.info(
        "Informasi website belum tersedia. Menggunakan konten awal."
      );
      return;
    }

    const saved = snapshot.data();

    if (saved.published !== true) {
      console.info(
        "Informasi website belum dipublikasikan. Menggunakan konten awal."
      );
      return;
    }

    const data = {
      ...defaults,
      ...saved,
      benefits: Array.isArray(saved.benefits)
        ? saved.benefits
        : defaults.benefits,
      steps: Array.isArray(saved.steps)
        ? saved.steps
        : defaults.steps,
      requirements: Array.isArray(saved.requirements)
        ? saved.requirements
        : defaults.requirements
    };

    applyInformation(data);

    console.info(
      "Informasi website berhasil dimuat dari Firestore."
    );

  } catch (error) {
    console.error(
      "Gagal memuat informasi website. Konten awal tetap digunakan.",
      error
    );
  }
}

loadInformation();
