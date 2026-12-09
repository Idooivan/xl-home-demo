
import { db } from "./firebase-config.js";

import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const areasRef = doc(db, "site_content", "areas");

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

function addStyles() {
  if (document.getElementById("public-areas-styles")) return;

  const style = document.createElement("style");
  style.id = "public-areas-styles";

  style.textContent = `
    .public-areas-section {
      padding: 55px 20px;
      background: #f1f7fc;
    }

    .public-areas-container {
      max-width: 1100px;
      margin: 0 auto;
    }

    .public-areas-heading {
      text-align: center;
      margin-bottom: 28px;
    }

    .public-areas-heading h2 {
      color: #0755a5;
      font-size: 26px;
      margin: 0 0 10px;
    }

    .public-areas-heading p {
      color: #64748b;
      font-size: 14px;
      line-height: 1.7;
      margin: 0;
    }

    .public-areas-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 15px;
    }

    .public-area-card {
      background: white;
      border: 1px solid #dbeafe;
      border-radius: 12px;
      padding: 19px;
    }

    .public-area-card h3 {
      color: #0755a5;
      font-size: 17px;
      margin: 0 0 7px;
    }

    .public-area-card p {
      color: #64748b;
      font-size: 13px;
      line-height: 1.6;
      margin: 5px 0 0;
    }

    .public-area-label {
      display: inline-block;
      background: #dcfce7;
      color: #166534;
      border-radius: 20px;
      padding: 5px 9px;
      font-size: 11px;
      font-weight: bold;
      margin-top: 12px;
    }

    .public-areas-note {
      color: #64748b;
      font-size: 12px;
      line-height: 1.6;
      text-align: center;
      margin: 22px 0 0;
    }

    @media (max-width: 650px) {
      .public-areas-section {
        padding: 40px 16px;
      }

      .public-areas-heading h2 {
        font-size: 22px;
      }

      .public-areas-grid {
        grid-template-columns: 1fr;
      }
    }
  `;

  document.head.appendChild(style);
}

function renderAreas(areas) {
  const existing = document.getElementById("public-areas-section");

  if (existing) existing.remove();

  const activeAreas = areas
    .filter((area) =>
      area &&
      area.active === true &&
      typeof area.city === "string" &&
      area.city.trim() &&
      typeof area.province === "string" &&
      area.province.trim()
    )
    .sort((a, b) => {
      const provinceCompare = a.province.localeCompare(b.province, "id");
      return provinceCompare || a.city.localeCompare(b.city, "id");
    });

  if (activeAreas.length === 0) return;

  addStyles();

  const section = createElement("section", "public-areas-section");
  section.id = "public-areas-section";
  section.setAttribute("aria-labelledby", "public-areas-title");

  const container = createElement("div", "public-areas-container");

  const heading = createElement("div", "public-areas-heading");
  const title = createElement("h2", "", "Wilayah Pemasaran XL HOME");
  title.id = "public-areas-title";

  const description = createElement(
    "p",
    "",
    "Berikut wilayah pemasaran yang telah dikonfirmasi dan dipublikasikan."
  );

  heading.append(title, description);

  const grid = createElement("div", "public-areas-grid");

  activeAreas.forEach((area) => {
    const card = createElement("article", "public-area-card");

    card.appendChild(
      createElement("h3", "", area.city)
    );

    card.appendChild(
      createElement("p", "", "Provinsi: " + area.province)
    );

    if (area.district && area.district.trim()) {
      card.appendChild(
        createElement("p", "", "Kecamatan: " + area.district)
      );
    }

    if (area.description && area.description.trim()) {
      card.appendChild(
        createElement("p", "", area.description)
      );
    }

    card.appendChild(
      createElement("span", "public-area-label", "Wilayah aktif")
    );

    grid.appendChild(card);
  });

  const note = createElement(
    "p",
    "public-areas-note",
    "Ketersediaan layanan di alamat pemasangan tetap perlu dikonfirmasi melalui WhatsApp XL HOME."
  );

  container.append(heading, grid, note);
  section.appendChild(container);

  const areaChecker = document.getElementById("area");
  const stepsSection = document.getElementById("cara");

  if (areaChecker) {
    areaChecker.insertAdjacentElement("afterend", section);
  } else if (stepsSection) {
    stepsSection.insertAdjacentElement("beforebegin", section);
  } else {
    document.body.appendChild(section);
  }
}

async function loadPublicAreas() {
  try {
    const snapshot = await getDoc(areasRef);

    if (!snapshot.exists()) return;

    const data = snapshot.data();

    if (data.published !== true || !Array.isArray(data.areas)) {
      return;
    }

    renderAreas(data.areas);
  } catch (error) {
    console.error("Gagal memuat wilayah pemasaran:", error);
  }
}

loadPublicAreas();
