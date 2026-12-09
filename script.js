
const WHATSAPP_NUMBER = "6282260188892";

// ========================================
// NAVIGASI MOBILE
// ========================================

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

// ========================================
// TAHUN OTOMATIS DI FOOTER
// ========================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ========================================
// FUNGSI MEMBUKA WHATSAPP
// ========================================

function sendToWhatsApp(message) {
  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}

// ========================================
// FORM CEK AREA LAYANAN
// ========================================

const areaForm = document.getElementById("areaForm");

areaForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const city = document.getElementById("city")?.value.trim();
  const address = document.getElementById("address")?.value.trim();

  if (!city || !address) {
    alert("Mohon lengkapi wilayah dan alamat terlebih dahulu.");
    return;
  }

  const message = [
    "Halo Sales XL HOME, saya ingin mengecek ketersediaan jaringan.",
    "",
    `Wilayah: ${city}`,
    `Kecamatan / Alamat: ${address}`,
    "",
    "Mohon dibantu pengecekan ketersediaan jaringan XL HOME. Terima kasih."
  ].join("\n");

  sendToWhatsApp(message);
});

// ========================================
// FORM PENGAJUAN PEMASANGAN
// ========================================

const applicationForm = document.getElementById("applicationForm");

applicationForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const customerName =
    document.getElementById("customerName")?.value.trim();

  const customerEmail =
    document.getElementById("customerEmail")?.value.trim();

  const phonePrimary =
    document.getElementById("phonePrimary")?.value.trim();

  const phoneAlternative =
    document.getElementById("phoneAlternative")?.value.trim();

  const city =
    document.getElementById("applicationCity")?.value.trim();

  const connectionType =
    document.getElementById("connectionType")?.value.trim();

  const selectedPackage =
    document.getElementById("selectedPackage")?.value.trim();

  const locationLink =
    document.getElementById("locationLink")?.value.trim();

  const fullAddress =
    document.getElementById("fullAddress")?.value.trim();

  const dataConsent =
    document.getElementById("dataConsent")?.checked;

  // SHARE LOCATION TIDAK WAJIB DIISI

  if (
    !customerName ||
    !customerEmail ||
    !phonePrimary ||
    !city ||
    !connectionType ||
    !selectedPackage ||
    !fullAddress ||
    !dataConsent
  ) {
    alert("Mohon lengkapi data wajib dan berikan persetujuan.");
    return;
  }

  // PESAN SHARE LOCATION SESUAI ISIAN PELANGGAN

  const locationMessage = locationLink
    ? `Share Location: ${locationLink}`
    : "Share Location: Belum dikirim. Saya akan mengirimkan titik lokasi melalui WhatsApp.";

  // MEMBUAT RANGKUMAN PENGAJUAN

  const message = [
    "PENGAJUAN PEMASANGAN XL HOME",
    "================================",
    "",
    "DATA CALON PELANGGAN",
    `Nama lengkap: ${customerName}`,
    `Email: ${customerEmail}`,
    `Nomor HP utama: ${phonePrimary}`,
    `Nomor HP alternatif: ${phoneAlternative || "-"}`,
    "",
    "DETAIL PEMASANGAN",
    `Wilayah: ${city}`,
    `Jenis koneksi: ${connectionType}`,
    `Paket diminati: ${selectedPackage}`,
    `Alamat lengkap: ${fullAddress}`,
    locationMessage,
    "",
    "================================",
    "Saya telah menyetujui penerusan data ini kepada Sales XL HOME untuk keperluan konsultasi dan pengecekan pengajuan.",
    "",
    "Mohon informasi mengenai ketersediaan jaringan dan proses pendaftaran selanjutnya.",
    "",
    "Terima kasih."
  ].join("\n");

  sendToWhatsApp(message);
});
