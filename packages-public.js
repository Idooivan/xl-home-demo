
import "./promotions-public.js";

import { db } from "./firebase-config.js";
import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// Data cadangan jika Firestore tidak dapat diakses.
const FALLBACK = {
  fwa: [
    { speedMbps: 100, price: 243090, period: "1 bulan", active: true },
    { speedMbps: 100, price: 877000, period: "4 bulan", active: true },
    { speedMbps: 100, price: 1215450, period: "6 bulan", active: true },
    { speedMbps: 100, price: 2187810, period: "12 bulan", active: true },
    { speedMbps: 50, price: 1104450, period: "6 bulan", active: true },
    { speedMbps: 50, price: 1988000, period: "12 bulan", active: true }
  ],
  ftth: [
    { speedMbps: 250, price: 254190, period: "1 bulan", active: true },
    { speedMbps: 300, price: 265290, period: "1 bulan", active: true },
    { speedMbps: 400, price: 331890, period: "1 bulan", active: true },
    { speedMbps: 500, price: 442890, period: "1 bulan", active: true }
  ]
};

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

function renderPackages(containerId, packages) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.replaceChildren();

  packages.forEach((item) => {
    const row = document.createElement("div");
    row.className = "package-row";

    const speed = document.createElement("strong");
    speed.textContent = `${item.speedMbps} Mbps`;

    const price = document.createElement("span");
    price.textContent = rupiah.format(item.price);

    const period = document.createElement("small");
    period.textContent = item.period;

    row.append(speed, price, period);
    container.appendChild(row);
  });

  const card = container.closest(".package-card");

  if (card) {
    card.hidden = packages.length === 0;
  }
}

function updatePackageChoices(fwa, ftth) {
  const input = document.getElementById("selectedPackage");
  if (!input) return;

  let datalist = document.getElementById("availablePackages");

  if (!datalist) {
    datalist = document.createElement("datalist");
    datalist.id = "availablePackages";
    input.insertAdjacentElement("afterend", datalist);
  }

  input.setAttribute("list", "availablePackages");
  datalist.replaceChildren();

  const choices = [
    ...fwa.map((item) => ({
      type: "FWA",
      item
    })),
    ...ftth.map((item) => ({
      type: "FTTH",
      item
    }))
  ];

  choices.forEach(({ type, item }) => {
    const option = document.createElement("option");

    option.value =
      `${type} ${item.speedMbps} Mbps - ${rupiah.format(item.price)} (${item.period})`;

    datalist.appendChild(option);
  });
}

async function initializePackages() {
  const fwaContainer = document.getElementById("fwaPackageList");
  const ftthContainer = document.getElementById("ftthPackageList");

  if (!fwaContainer || !ftthContainer) return;

  try {
    const snapshot = await getDoc(
      doc(db, "site_content", "packages")
    );

    if (!snapshot.exists()) {
      console.info("Data paket belum tersedia. Menggunakan data cadangan.");
      return;
    }

    const data = snapshot.data();

    if (data.published !== true) {
      console.info("Paket belum dipublikasikan. Menggunakan data cadangan.");
      return;
    }

    const fwa = Array.isArray(data.fwa)
      ? data.fwa.filter((item) =>
          item.active === true &&
          Number.isFinite(Number(item.speedMbps)) &&
          Number(item.speedMbps) > 0 &&
          Number.isFinite(Number(item.price)) &&
          Number(item.price) > 0 &&
          typeof item.period === "string" &&
          item.period.trim()
        )
      : [];

    const ftth = Array.isArray(data.ftth)
      ? data.ftth.filter((item) =>
          item.active === true &&
          Number.isFinite(Number(item.speedMbps)) &&
          Number(item.speedMbps) > 0 &&
          Number.isFinite(Number(item.price)) &&
          Number(item.price) > 0 &&
          typeof item.period === "string" &&
          item.period.trim()
        )
      : [];

    renderPackages("fwaPackageList", fwa);
    renderPackages("ftthPackageList", ftth);
    updatePackageChoices(fwa, ftth);

    console.info("Data paket berhasil dimuat dari Firestore.");

  } catch (error) {
    console.error("Gagal memuat paket dari Firestore:", error);
    console.info("Website tetap menggunakan data paket cadangan.");
  }
}

initializePackages();
