
import { db } from "./firebase-config.js";
import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

function getLocalDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function isValidDateString(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function formatDate(value) {
  const [year, month, day] = value.split("-").map(Number);

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(year, month - 1, day));
}

function isPromotionValid(item, today) {
  if (
    !item ||
    item.active !== true ||
    typeof item.title !== "string" ||
    !item.title.trim() ||
    typeof item.description !== "string" ||
    !item.description.trim()
  ) {
    return false;
  }

  if (item.startDate) {
    if (
      !isValidDateString(item.startDate) ||
      item.startDate > today
    ) {
      return false;
    }
  }

  if (item.endDate) {
    if (
      !isValidDateString(item.endDate) ||
      item.endDate < today
    ) {
      return false;
    }
  }

  return true;
}

function addPromotionStyles() {
  if (document.getElementById("promotion-public-styles")) {
    return;
  }

  const style = document.createElement("style");
  style.id = "promotion-public-styles";

  style.textContent = `
    .promotion-public-section {
      padding: 65px 0;
      background: linear-gradient(135deg, #edf8ff, #f0fff9);
    }

    .promotion-public-section .section-heading {
      margin-bottom: 30px;
    }

    .promotion-public-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
    }

    .promotion-public-card {
      padding: 24px;
      border: 1px solid #d8e8f5;
      border-radius: 17px;
      background: #ffffff;
      box-shadow: 0 10px 28px rgba(23, 62, 115, 0.09);
    }

    .promotion-public-type {
      display: inline-block;
      margin-bottom: 12px;
      padding: 5px 12px;
      border-radius: 30px;
      background: #d9f8ed;
      color: #006b54;
      font-size: 0.75rem;
      font-weight: 850;
    }

    .promotion-public-card h3 {
      margin: 0 0 10px;
      color: #0646a8;
      font-size: 1.3rem;
      line-height: 1.35;
    }

    .promotion-public-description {
      margin: 0;
      color: #536982;
      white-space: pre-line;
    }

    .promotion-public-discount {
      margin-top: 17px;
      padding: 12px 15px;
      border-left: 4px solid #09c58e;
      border-radius: 7px;
      background: #effcf7;
      color: #006b54;
      font-weight: 800;
    }

    .promotion-public-date {
      margin: 15px 0 0;
      color: #74849a;
      font-size: 0.82rem;
    }

    @media (max-width: 650px) {
      .promotion-public-section {
        padding: 48px 0;
      }

      .promotion-public-grid {
        grid-template-columns: 1fr;
      }

      .promotion-public-card {
        padding: 20px;
      }
    }
  `;

  document.head.appendChild(style);
}

function createPromotionCard(item) {
  const card = document.createElement("article");
  card.className = "promotion-public-card";

  if (typeof item.type === "string" && item.type.trim()) {
    const type = document.createElement("span");
    type.className = "promotion-public-type";
    type.textContent = item.type;
    card.appendChild(type);
  }

  const title = document.createElement("h3");
  title.textContent = item.title.trim();

  const description = document.createElement("p");
  description.className = "promotion-public-description";
  description.textContent = item.description.trim();

  card.append(title, description);

  if (
    typeof item.discountInfo === "string" &&
    item.discountInfo.trim()
  ) {
    const discount = document.createElement("div");
    discount.className = "promotion-public-discount";
    discount.textContent = item.discountInfo.trim();
    card.appendChild(discount);
  }

  if (item.startDate || item.endDate) {
    const dateInfo = document.createElement("p");
    dateInfo.className = "promotion-public-date";

    if (item.startDate && item.endDate) {
      dateInfo.textContent =
        `Berlaku ${formatDate(item.startDate)} sampai ${formatDate(item.endDate)}`;
    } else if (item.startDate) {
      dateInfo.textContent =
        `Mulai berlaku ${formatDate(item.startDate)}`;
    } else {
      dateInfo.textContent =
        `Berlaku sampai ${formatDate(item.endDate)}`;
    }

    card.appendChild(dateInfo);
  }

  return card;
}

function renderPromotions(promotions) {
  const validPromotions = promotions.filter((item) =>
    isPromotionValid(item, getLocalDateString())
  );

  if (validPromotions.length === 0) {
    console.info("Tidak ada promosi aktif untuk ditampilkan.");
    return;
  }

  const hero = document.getElementById("beranda");
  if (!hero) return;

  addPromotionStyles();

  const section = document.createElement("section");
  section.className = "promotion-public-section section";
  section.id = "promosi";

  const container = document.createElement("div");
  container.className = "container";

  const heading = document.createElement("div");
  heading.className = "section-heading";

  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = "INFORMASI TERBARU";

  const title = document.createElement("h2");
  title.textContent = "Promosi dan Penawaran XL HOME";

  const subtitle = document.createElement("p");
  subtitle.textContent =
    "Informasi promosi yang sedang berlaku. Hubungi Sales untuk konfirmasi ketentuan dan ketersediaan.";

  heading.append(eyebrow, title, subtitle);

  const grid = document.createElement("div");
  grid.className = "promotion-public-grid";

  validPromotions.forEach((item) => {
    grid.appendChild(createPromotionCard(item));
  });

  container.append(heading, grid);
  section.appendChild(container);

  hero.insertAdjacentElement("afterend", section);

  console.info("Promosi aktif berhasil ditampilkan.");
}

async function initializePromotions() {
  try {
    const snapshot = await getDoc(
      doc(db, "site_content", "promotions")
    );

    if (!snapshot.exists()) {
      console.info("Belum ada data promosi.");
      return;
    }

    const data = snapshot.data();

    if (
      data.published !== true ||
      !Array.isArray(data.promotions)
    ) {
      console.info("Data promosi belum dipublikasikan.");
      return;
    }

    renderPromotions(data.promotions);

  } catch (error) {
    console.error(
      "Gagal memuat promosi dari Firestore:",
      error
    );
  }
}

initializePromotions();
