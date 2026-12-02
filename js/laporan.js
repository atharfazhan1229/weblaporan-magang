const activityList = document.querySelector("#activity-list");
let currentVideoUrl = null;
let galleryImageUrls = [];
let currentImageIndex = 0;
const memberPhotoUrls = new Map();

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function updateHeaderState() {
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 520);
}

if (activityList) {
const activityDayCount = 60;
const journalStorageKey = "laporan-magang-jurnal-v1";
const searchInput = document.querySelector("#activity-search");
const emptyState = document.querySelector("#empty-state");
const resultsCount = document.querySelector("#results-count");
const monthButtons = [...document.querySelectorAll(".month-filter-button")];
const statusButtons = [...document.querySelectorAll(".status-filter-button")];
const statusCounts = [...document.querySelectorAll("[data-status-count]")];
const memberTabs = [...document.querySelectorAll(".journal-member-tab")];
const memberJournalCount = document.querySelector("#member-journal-count");
const journalSaveStatus = document.querySelector("#journal-save-status");
const linggaActivityDescriptions = [
  "Pengenalan tempat.",
  "Membuat kerangka web dan menyiapkan mesin.",
  "Melanjutkan membuat web.",
  "Libur (off).",
  "Meninjau proses cutting dan laminasi ID card.",
  "Melanjutkan proses cutting, mendesain website, dan membuat banner.",
  "Membantu membuat flyer kupon.",
  "Libur (off).",
  "Membuat konten promosi.",
  "Belajar mengoperasikan mesin serta membuat spanduk.",
  "Membuat konten promosi CIHO dan ID card.",
  "Membuat spanduk dan banner, lalu melanjutkan pembuatan website.",
  "Melanjutkan membuat website.",
  "Libur (off).",
  "Melanjutkan membuat website.",
  "Belajar mengoperasikan mesin dan melanjutkan membuat website.",
  "Melanjutkan membuat website.",
  "Membuat dan meng-cutting banner, serta melanjutkan membuat website.",
  "Membuat banner, menempel stiker, dan melanjutkan membuat website.",
  "Libur (off).",
  "Membagikan brosur, melanjutkan membuat website, dan melakukan cutting.",
  "Melanjutkan website, pergi ke event, menggunting stiker DTF, dan mengoperasikan mesin DTF.",
  "Melanjutkan dan merevisi website.",
  "Melanjutkan pembuatan website dan memperbaiki bug.",
  "Membuat spanduk dan shimming, melanjutkan website, serta melakukan promosi toko.",
  "Libur (off).",
  "Melanjutkan website, mendesain aplikasi, dan mempelajari mesin outdoor.",
  "Melakukan cutting ID card.",
  "Membuat lanyard ID card Suara Walikota.",
  "Melanjutkan pembuatan aplikasi dan website.",
  "Melanjutkan website dan membersihkan toko saat shift pagi.",
  "Libur (off).",
  "Membantu membereskan barang pindahan toko dan menggunting stiker.",
  "Mempelajari mesin cutting, melakukan promosi toko, melanjutkan website, dan cutting lembar buku.",
  "Membuat banner, cutting poster, melaminasi banner, dan melanjutkan website.",
  "Membuat banner dan melaminasi banner tersebut.",
  "Melanjutkan website, menggunakan mesin DTF, meliput, dan mengunggah video.",
  "Libur (off).",
  "Melanjutkan website, melakukan promosi toko, dan belajar menggunakan mesin A3.",
  "Melanjutkan website, melakukan promosi toko, dan mengoperasikan mesin A3.",
  "Sakit.",
  "Izin mengikuti psikotes.",
  "Sakit.",
  "Libur (off).",
  "Sakit.",
  "Sakit.",
  "Izin.",
  "Mencetak stiker menggunakan mesin A3, menyelesaikan website, dan cutting kartu ucapan.",
  "Membuat stiker menggunakan mesin A3 dan mempelajari mesin cutting plotter.",
  "Libur (off).",
  "Menyelesaikan dan melanjutkan website.",
  "Mencetak banner dan merevisi website.",
  "Mencetak menggunakan mesin A3 dan membuat paper bag.",
  "Membuat banner dan cutting stiker Hari Guru.",
  "Meng-cutting stiker dan merevisi website.",
  "Libur (off).",
  "Membuat, melaminasi, dan memasang banner; cutting stiker; membuat lanyard; serta merevisi website.",
  "Meng-cutting stiker menggunakan mesin cutting plotter.",
  "Libur (off).",
  "Perpisahan bersama karyawan kantor."
];
const defaultLinggaEntries = Object.fromEntries(
  linggaActivityDescriptions.map((description, index) => [index + 1, { description }])
);
const rikiActivityDescriptions = [
  "Pengenalan toko.",
  "Merancang dan membuat kerangka website CIHO serta mempelajari cara mengoperasikan mesin-mesin yang ada.",
  "Melanjutkan pembuatan kerangka website CIHO.",
  "Melanjutkan pembuatan website dan membuat konten promosi CIHO.",
  "Libur.",
  "Melakukan proses cutting dan membuat website, serta membantu membuat banner.",
  "Cutting, finishing, dan melanjutkan pembuatan website.",
  "Melanjutkan membuat aplikasi dan website CIHO.",
  "Libur.",
  "Belajar cara menggunakan dan menyalakan mesin, serta membuat spanduk.",
  "Membuat konten promosi CIHO dan membuat ID card.",
  "Membuat spanduk dan banner, lalu melanjutkan pembuatan website.",
  "Melanjutkan membuat website dan aplikasi CIHO.",
  "Melanjutkan membuat aplikasi dan website CIHO.",
  "Libur.",
  "Membuat konten promosi CIHO.",
  "Melanjutkan membuat aplikasi dan website CIHO.",
  "Melanjutkan membuat aplikasi dan website CIHO, serta membantu membuat banner.",
  "Membantu membuat X-banner untuk Bu Devi.",
  "Belajar menggunakan mesin outdoor dan membuat banner.",
  "Membuat konten promosi CIHO dan cutting stiker promosi CIHO.",
  "Libur.",
  "Melanjutkan pembuatan website.",
  "Melanjutkan pembuatan website.",
  "Membantu membuat spanduk dan shiming.",
  "Membantu membuat spanduk dan shiming.",
  "Libur.",
  "Membuat gelang M dan nametag untuk acara anniversary Sara Wijayanto.",
  "Membantu cutting.",
  "Melanjutkan pembuatan aplikasi.",
  "Melanjutkan pembuatan aplikasi.",
  "Cutting.",
  "Libur.",
  "Cutting sertifikat, belajar cutting menggunakan mesin, dan memasang logo UV.",
  "Membantu membuat spanduk dengan cutting dan membantu memasang logo UV.",
  "Cutting kartu nama, laminasi glossy foto BTS, dan cutting.",
  "Belajar menggunakan mesin press untuk menge-press baju.",
  "Cutting stiker es kuwut, laminasi glossy, dan cutting.",
  "Libur.",
  "Finishing tas hampers.",
  "Cutting.",
  "Izin mengikuti psikotes dari sekolah.",
  "Membantu membuat amplop dan cutting stiker.",
  "Membuat tali untuk amplop.",
  "Libur.",
  "Laminasi amplop.",
  "Izin ABM dari sekolah.",
  "Membantu membuat box crayon.",
  "Membantu membuat spanduk.",
  "Membantu membuat spanduk dan shiming, serta cutting.",
  "Libur.",
  "Cutting.",
  "Mencetak/print A3 dan membuat minibag.",
  "Cutting.",
  "Cutting undangan.",
  "Cutting.",
  "Libur.",
  "Cutting.",
  "Cutting menggunakan mesin dan secara manual.",
  "Perpisahan bersama karyawan CIHO Printshop Jakarta."
];
const defaultRikiEntries = Object.fromEntries(
  rikiActivityDescriptions.map((description, index) => [index + 1, { description }])
);
const wisnuActivityDescriptions = [
  "Pengenalan tempat magang.",
  "Membuat kerangka website dan mempelajari cara mengoperasikan mesin.",
  "Melanjutkan pengerjaan website.",
  "Membuat konten promosi dan melanjutkan proyek website.",
  "Libur (off).",
  "Melakukan proses cutting dan membuat banner.",
  "Melakukan cutting dan finishing.",
  "Melakukan cutting dan finishing.",
  "Melanjutkan proyek aplikasi dan website CIHO.",
  "Mempelajari cara kerja mesin spanduk.",
  "Libur (off).",
  "Melanjutkan proyek aplikasi.",
  "Melanjutkan pembuatan aplikasi.",
  "Melanjutkan pembuatan aplikasi.",
  "Melakukan cutting, laminasi, dan finishing.",
  "Melanjutkan pembuatan aplikasi.",
  "Libur (off).",
  "Melanjutkan pembuatan aplikasi dan membuat konten.",
  "Melanjutkan pembuatan aplikasi.",
  "Mencetak banner dan mengambil video.",
  "Membuat banner dan melanjutkan pembuatan aplikasi.",
  "Melakukan cutting dan melanjutkan pembuatan aplikasi.",
  "Libur (off).",
  "Melanjutkan pembuatan aplikasi.",
  "Mengerjakan spanduk dan shiming, serta melanjutkan pembuatan aplikasi.",
  "Mengerjakan spanduk dan shiming.",
  "Melanjutkan pembuatan aplikasi.",
  "Melengkapi desain aplikasi dan mempelajari mesin outdoor.",
  "Libur (off).",
  "Melakukan cutting dan melanjutkan pembuatan aplikasi.",
  "Melanjutkan proyek aplikasi.",
  "Mencetak menggunakan mesin A3 dan cutting brosur.",
  "Membantu membereskan barang pindahan toko.",
  "Libur (off).",
  "Menggunakan mesin laminasi dan melakukan cutting.",
  "Melakukan print menggunakan mesin A3.",
  "Menambahkan lapisan glossy pada kartu nama menggunakan mesin laminasi.",
  "Cutting stiker, brosur, dan kartu nama.",
  "Membantu mencetak banner menggunakan mesin outdoor.",
  "Libur (off).",
  "Melakukan shiming pada banner.",
  "Izin ke sekolah untuk mengikuti tes psikotes.",
  "Melakukan cutting dan laminasi.",
  "Melakukan laminasi pada hasil print A3.",
  "Cutting hasil print doff dan melakukan laminasi.",
  "Libur (off).",
  "Izin ke sekolah untuk mengikuti tes ABM dan pelatihan IT for Business.",
  "Mencetak tempat krayon dan cutting kartu ucapan.",
  "Membantu proses pembuatan banner.",
  "Melakukan cutting dan laminasi.",
  "Melakukan shiming pada spanduk.",
  "Libur (off).",
  "Melakukan laminasi dan cutting.",
  "Cutting dan menata bahan untuk pembuatan banner.",
  "Melakukan cutting dan laminasi.",
  "Melakukan cutting untuk kebutuhan event.",
  "Membuat banner dan melakukan laminasi.",
  "Libur (off).",
  "Membuat banner, cutting stiker menggunakan mesin, dan fotokopi dengan mesin A3.",
  "Perpisahan bersama karyawan CIHOPRINTSHOP."
];
const defaultWisnuEntries = Object.fromEntries(
  wisnuActivityDescriptions.map((description, index) => [index + 1, { description }])
);
const verdiActivityDescriptions = [
  "Pengenalan tempat.",
  "Merancang dan membuat kerangka website CIHO serta mengoperasikan mesin-mesin yang ada.",
  "Melanjutkan kerangka website CIHO.",
  "Melanjutkan pembuatan website dan membuat konten promosi CIHO.",
  "Libur (off).",
  "Melakukan proses cutting.",
  "Melakukan proses cutting dan finishing, serta melanjutkan pembuatan website.",
  "Melanjutkan pembuatan website dan membuat konten promosi.",
  "Melanjutkan pembuatan website.",
  "Libur (off).",
  "Melanjutkan pembuatan website.",
  "Melanjutkan pembuatan website.",
  "Melanjutkan pembuatan website.",
  "Melakukan proses cutting, laminasi, dan finishing.",
  "Melanjutkan pembuatan website.",
  "Libur (off).",
  "Melanjutkan pembuatan website dan membuat konten.",
  "Melanjutkan pembuatan website.",
  "Mengambil video, mencetak banner, melakukan shimming, dan melanjutkan website.",
  "Membuat banner dan website.",
  "Melakukan proses cutting dan melanjutkan website.",
  "Libur (off).",
  "Melanjutkan pembuatan website.",
  "Melanjutkan pembuatan website dan memperbaiki bug.",
  "Membantu membuat spanduk, melakukan shimming, dan melanjutkan website.",
  "Membantu membuat spanduk, melakukan shimming, dan melanjutkan website.",
  "Melanjutkan dan membuat desain untuk melengkapi website.",
  "Libur (off).",
  "Mempelajari dan mengoperasikan mesin A3, serta mencetak.",
  "Melakukan laminasi doff, mengunggah kode ke GitHub, dan cutting.",
  "Cutting voucher dan melanjutkan mengunggah kode ke GitHub.",
  "Mencetak brosur, melakukan cutting, mencetak dengan mesin A3, dan melanjutkan website.",
  "Membantu memindahkan barang dari gudang ke toko.",
  "Melakukan cutting website, membuat spanduk dan shimming, serta cutting barcode, buku, dan hasil cetak A3.",
  "Libur (off).",
  "Cutting postcard BTS dan stiker, serta melanjutkan website.",
  "Melanjutkan website dan melakukan cutting.",
  "Cutting kartu ucapan atau permohonan.",
  "Melanjutkan desain pada bagian utama website.",
  "Libur (off).",
  "Melanjutkan memperbaiki barisan kode pada bagian bawah website.",
  "Izin mengikuti tes psikotes yang diadakan sekolah.",
  "Membuat dan melipat amplop, serta cutting kartu ucapan.",
  "Membuat pita untuk amplop dan membantu membuat spanduk.",
  "Membuat buku dan amplop, serta membuat spanduk.",
  "Libur (off).",
  "Izin ke sekolah mengikuti ABM dan pelatihan IT for Business.",
  "Membentuk tempat krayon, mencetak, dan cutting kartu ucapan.",
  "Melanjutkan website, mengunggahnya ke Google, dan memastikan website dapat diakses.",
  "Membantu membuat spanduk, melakukan cutting, dan mencetak dengan mesin A3.",
  "Membantu membuat spanduk dan cutting hasil cetak A3.",
  "Libur (off).",
  "Mencetak dengan mesin A3, membuat paper bag, dan mini bag.",
  "Memperbaiki error yang terjadi di Vercel.",
  "Cutting undangan, membuat spanduk, dan melanjutkan finishing website.",
  "Melakukan proses cutting untuk event.",
  "Membuat banner, melakukan laminasi, dan cutting kartu nama.",
  "Libur (off).",
  "Membuat dan cutting spanduk, serta mencetak stiker A3.",
  "Perpisahan bersama karyawan Ciho Jakarta Printshop."
];
const defaultVerdiEntries = Object.fromEntries(
  verdiActivityDescriptions.map((description, index) => [index + 1, { description }])
);
let selectedMonth = "all";
let selectedStatus = "all";
let selectedMember = 1;
let journalData = {
  1: defaultLinggaEntries,
  3: defaultRikiEntries,
  4: defaultVerdiEntries,
  5: defaultWisnuEntries
};
let journalSaveTimer;

function getScheduledDate(dayNumber) {
  const date = new Date(Date.UTC(2026, 9, 2 + dayNumber - 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

function getMemberEntries(memberNumber) {
  if (!journalData[memberNumber]) journalData[memberNumber] = {};
  return journalData[memberNumber];
}

function formatActivityDate(dateValue) {
  const date = new Date(`${dateValue}T12:00:00`);
  return {
    day: new Intl.DateTimeFormat("id-ID", { day: "2-digit" }).format(date),
    month: new Intl.DateTimeFormat("id-ID", { month: "short" }).format(date).toUpperCase(),
    weekday: new Intl.DateTimeFormat("id-ID", { weekday: "long" }).format(date).toUpperCase()
  };
}

function isComplete(entry) {
  return Boolean(entry && typeof entry.description === "string" && entry.description.trim());
}

function matchesActivityFilters(dayNumber, entry, keyword) {
  const dateValue = getScheduledDate(dayNumber);
  const date = formatActivityDate(dateValue);
  const text = `${dateValue} ${date.weekday} ${date.day} ${date.month} ${entry.description || ""}`.toLocaleLowerCase("id-ID");
  const matchesMonth = selectedMonth === "all" || dateValue.startsWith(selectedMonth);
  const completed = isComplete(entry);
  const matchesStatus = selectedStatus === "all" || (selectedStatus === "filled" ? completed : !completed);
  return matchesMonth && matchesStatus && text.includes(keyword);
}

function updateMemberProgress() {
  const memberEntries = getMemberEntries(selectedMember);
  const allDays = Array.from({ length: activityDayCount }, (_, index) => index + 1);
  const completed = allDays.filter((dayNumber) => isComplete(memberEntries[dayNumber])).length;
  memberJournalCount.textContent = `${completed} / ${activityDayCount} hari terisi`;

  const monthDays = allDays.filter((dayNumber) => selectedMonth === "all" || getScheduledDate(dayNumber).startsWith(selectedMonth));
  const completedInMonth = monthDays.filter((dayNumber) => isComplete(memberEntries[dayNumber])).length;
  statusCounts.forEach((count) => {
    if (count.dataset.statusCount === "all") count.textContent = String(monthDays.length);
    if (count.dataset.statusCount === "filled") count.textContent = String(completedInMonth);
    if (count.dataset.statusCount === "empty") count.textContent = String(monthDays.length - completedInMonth);
  });

  memberTabs.forEach((item) => {
    const number = Number(item.dataset.member);
    const entries = getMemberEntries(number);
    const count = allDays.filter((dayNumber) => isComplete(entries[dayNumber])).length;
    item.textContent = `${item.dataset.memberName} · ${count}/60`;
  });
}

function renderActivities() {
  const keyword = searchInput.value.trim().toLocaleLowerCase("id-ID");
  const memberEntries = getMemberEntries(selectedMember);
  const days = Array.from({ length: activityDayCount }, (_, index) => {
    const dayNumber = index + 1;
    const entry = memberEntries[dayNumber] || {};
    return { dayNumber, date: formatActivityDate(getScheduledDate(dayNumber)), entry };
  }).filter(({ dayNumber, entry }) => matchesActivityFilters(dayNumber, entry, keyword));

  activityList.innerHTML = days.map(({ dayNumber, date, entry }) => {
    const completed = isComplete(entry);
    return `<details class="activity-entry" data-day="${dayNumber}">
      <summary>
        <span class="entry-day">HARI ${String(dayNumber).padStart(2, "0")}</span>
        <span class="entry-date-label">${date.weekday}, ${date.day} ${date.month}</span>
        <span class="entry-completion${completed ? " is-complete" : ""}">${completed ? "Terisi" : "Belum diisi"}</span>
      </summary>
      <div class="entry-fields">
        <label><span>Deskripsi pekerjaan</span><textarea data-field="description" rows="4" placeholder="Tuliskan pekerjaan yang dilakukan pada tanggal ini saja">${escapeHtml(entry.description || "")}</textarea></label>
      </div>
    </details>`;
  }).join("");

  emptyState.hidden = days.length > 0;
  const memberName = memberTabs.find((tab) => Number(tab.dataset.member) === selectedMember).dataset.memberName;
  resultsCount.textContent = `Menampilkan ${days.length} dari 60 hari · ${memberName}`;
  updateMemberProgress();
}

function saveJournalData() {
  try {
    localStorage.setItem(journalStorageKey, JSON.stringify(journalData));
    journalSaveStatus.textContent = "Perubahan tersimpan otomatis di browser ini.";
  } catch (error) {
    journalSaveStatus.textContent = "Penyimpanan browser gagal. Salin jurnal sebelum menutup halaman.";
    console.error("Jurnal tidak dapat disimpan ke penyimpanan browser.", error);
  }
}

function updateEntryCard(card, entry) {
  const completionLabel = card.querySelector(".entry-completion");
  const complete = isComplete(entry);
  completionLabel.textContent = complete ? "Terisi" : "Belum diisi";
  completionLabel.classList.toggle("is-complete", complete);
}

function mergeDefaultEntries(defaultEntries, savedEntries) {
  const mergedEntries = { ...defaultEntries };
  if (!savedEntries || typeof savedEntries !== "object" || Array.isArray(savedEntries)) {
    return mergedEntries;
  }

  Object.keys(defaultEntries).forEach((dayNumber) => {
    const savedEntry = savedEntries[dayNumber];
    if (savedEntry && typeof savedEntry.description === "string" && savedEntry.description.trim()) {
      mergedEntries[dayNumber] = { ...defaultEntries[dayNumber], ...savedEntry };
    }
  });
  return mergedEntries;
}

let shouldPersistJournal = false;
try {
  const savedJournal = localStorage.getItem(journalStorageKey);
  if (savedJournal) {
    const parsedJournal = JSON.parse(savedJournal);
    if (parsedJournal && typeof parsedJournal === "object" && !Array.isArray(parsedJournal)) {
      const linggaEntries = mergeDefaultEntries(defaultLinggaEntries, parsedJournal[1]);
      if (linggaEntries[1] && linggaEntries[1].description === "Pengenalan tempat magang.") {
        linggaEntries[1] = defaultLinggaEntries[1];
      }
      journalData = {
        ...journalData,
        ...parsedJournal,
        1: linggaEntries,
        3: mergeDefaultEntries(defaultRikiEntries, parsedJournal[3]),
        4: mergeDefaultEntries(defaultVerdiEntries, parsedJournal[4]),
        5: mergeDefaultEntries(defaultWisnuEntries, parsedJournal[5])
      };
      shouldPersistJournal = true;
    }
  } else {
    shouldPersistJournal = true;
  }
} catch (error) {
  journalSaveStatus.textContent = "Jurnal tersimpan sebelumnya tidak dapat dibaca.";
  console.error("Jurnal tersimpan tidak dapat dibaca dari browser.", error);
}
if (shouldPersistJournal) saveJournalData();

function chooseMember(memberNumber) {
  selectedMember = memberNumber;
  memberTabs.forEach((tab) => {
    const active = Number(tab.dataset.member) === memberNumber;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  activityList.setAttribute("aria-labelledby", `journal-tab-${memberNumber}`);
  renderActivities();
}

memberTabs.forEach((tab) => {
  tab.addEventListener("click", () => chooseMember(Number(tab.dataset.member)));
});
monthButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedMonth = button.dataset.month;
    monthButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderActivities();
  });
});
statusButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedStatus = button.dataset.status;
    statusButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderActivities();
  });
});
searchInput.addEventListener("input", renderActivities);

activityList.addEventListener("input", (event) => {
  const field = event.target.dataset.field;
  const card = event.target.closest(".activity-entry");
  if (!field || !card) return;
  const dayNumber = Number(card.dataset.day);
  const memberEntries = getMemberEntries(selectedMember);
  if (!memberEntries[dayNumber]) memberEntries[dayNumber] = {};
  memberEntries[dayNumber][field] = event.target.value;
  updateEntryCard(card, memberEntries[dayNumber]);
  updateMemberProgress();
  window.clearTimeout(journalSaveTimer);
  journalSaveTimer = window.setTimeout(saveJournalData, 250);
});

activityList.addEventListener("change", (event) => {
  if (!event.target.matches("[data-field]")) return;
  const card = event.target.closest(".activity-entry");
  if (!card) return;
  const dayNumber = Number(card.dataset.day);
  const entry = getMemberEntries(selectedMember)[dayNumber] || {};
  const keyword = searchInput.value.trim().toLocaleLowerCase("id-ID");
  card.hidden = !matchesActivityFilters(dayNumber, entry, keyword);
  const visibleCount = activityList.querySelectorAll(".activity-entry:not([hidden])").length;
  emptyState.hidden = visibleCount > 0;
  const memberName = memberTabs.find((tab) => Number(tab.dataset.member) === selectedMember).dataset.memberName;
  resultsCount.textContent = `Menampilkan ${visibleCount} dari 60 hari · ${memberName}`;
});

window.addEventListener("beforeunload", () => {
  window.clearTimeout(journalSaveTimer);
  saveJournalData();
});

renderActivities();
}

const galleryImages = [
  { src: "../assets/foto-dokumentasi-kelompok.png", title: "Foto bersama peserta magang", category: "FOTO DOKUMENTASI" },
  { src: "../assets/foto-magang-mesin-cetak.png", title: "Mesin cetak di tempat magang", category: "FOTO DOKUMENTASI" },
  { src: "../assets/foto-etalase-plakat-produk.png", title: "Etalase plakat dan produk custom", category: "PRODUK CUSTOM" },
  { src: "../assets/foto-magang-mengoperasikan-mesin.png", title: "Mengoperasikan mesin cetak", category: "FOTO DOKUMENTASI" },
  { src: "../assets/foto-magang-merakit-komputer.png", title: "Merakit komputer", category: "FOTO DOKUMENTASI" },
  { src: "../assets/foto-magang-pengemasan.png", title: "Mengemas produk cetak", category: "FOTO DOKUMENTASI" },
  { src: "../assets/foto-magang-pengerjaan-website.png", title: "Pengerjaan website perusahaan", category: "FOTO DOKUMENTASI" },
  { src: "../assets/foto-powerbank-custom.png", title: "Powerbank custom", category: "PRODUK CUSTOM" },
  { src: "../assets/foto-mesin-fotokopi.png", title: "Mesin fotokopi digital", category: "FOTO DOKUMENTASI" },
  { src: "../assets/foto-lanyard-custom.png", title: "Lanyard dan medali custom", category: "PRODUK CUSTOM" }
];

if (document.querySelector("#gallery-grid")) {
const galleryGrid = document.querySelector("#gallery-grid");
const lightbox = document.querySelector("#image-lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");

function renderGallery() {
  galleryGrid.innerHTML = galleryImages.map((image, index) => `
    <button class="gallery-item" type="button" data-image-index="${index}" aria-label="Perbesar foto: ${escapeHtml(image.title)}">
      <img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.title)} — ${escapeHtml(image.category)}" loading="lazy">
      <span class="gallery-overlay"><span><small>${escapeHtml(image.category)}</small>${escapeHtml(image.title)}</span><span class="gallery-expand" aria-hidden="true">↗</span></span>
    </button>`).join("");
}

function showLightboxImage(index) {
  currentImageIndex = (index + galleryImages.length) % galleryImages.length;
  const image = galleryImages[currentImageIndex];
  lightboxImage.src = image.src;
  lightboxImage.alt = image.title;
  const sourceLabel = image.category === "FOTO DOKUMENTASI" ? "Dokumentasi kegiatan magang" : "Referensi portofolio CIHOPRINTSHOP";
  lightboxCaption.textContent = `${image.title} · ${image.category} · ${sourceLabel}`;
}

renderGallery();

document.querySelector("#photo-upload").addEventListener("change", (event) => {
  const files = [...event.target.files];
  const photoStatus = document.querySelector("#photo-upload-status");
  if (files.length === 0) return;
  if (files.some((file) => !file.type.startsWith("image/"))) {
    photoStatus.textContent = "File tidak valid. Pilih file gambar untuk dokumentasi.";
    event.target.value = "";
    return;
  }
  galleryImageUrls.forEach((url) => URL.revokeObjectURL(url));
  galleryImageUrls = files.map((file) => URL.createObjectURL(file));
  galleryImages.splice(0, galleryImages.length, ...files.map((file, index) => ({
    src: galleryImageUrls[index],
    title: file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
    category: "FOTO DOKUMENTASI"
  })));
  renderGallery();
  photoStatus.textContent = files.length >= 10
    ? `${files.length} foto dipilih. Pastikan caption menjelaskan kegiatan yang terlihat.`
    : `${files.length} foto dipilih; tambahkan minimal ${10 - files.length} foto lagi.`;
  event.target.value = "";
});

galleryGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-image-index]");
  if (!button) return;
  showLightboxImage(Number(button.dataset.imageIndex));
  lightbox.showModal();
});
document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
document.querySelector(".lightbox-prev").addEventListener("click", () => showLightboxImage(currentImageIndex - 1));
document.querySelector(".lightbox-next").addEventListener("click", () => showLightboxImage(currentImageIndex + 1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") showLightboxImage(currentImageIndex - 1);
  if (event.key === "ArrowRight") showLightboxImage(currentImageIndex + 1);
});
}

document.querySelectorAll(".member-photo-input").forEach((input) => {
  input.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const label = document.querySelector(`label[for="${event.target.id}"]`);
    const hint = label.querySelector(".photo-hint");
    if (!file.type.startsWith("image/")) {
      hint.textContent = "File tidak valid";
      event.target.value = "";
      return;
    }
    const previousUrl = memberPhotoUrls.get(event.target.id);
    if (previousUrl) URL.revokeObjectURL(previousUrl);
    const photoUrl = URL.createObjectURL(file);
    memberPhotoUrls.set(event.target.id, photoUrl);
    const photo = label.querySelector("img");
    photo.src = photoUrl;
    photo.alt = label.nextElementSibling.nextElementSibling.querySelector("h2, h3").textContent;
    photo.hidden = false;
    label.querySelector(".member-avatar").hidden = true;
    hint.textContent = "Ganti foto";
    event.target.value = "";
  });
});

const printButton = document.querySelector(".print-button");
if (printButton) printButton.addEventListener("click", () => window.print());
const backToTop = document.querySelector(".back-to-top");
if (backToTop) backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", updateHeaderState, { passive: true });
updateHeaderState();

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
if (menuToggle && primaryNav) menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  primaryNav.classList.toggle("is-open", isOpen);
});
if (primaryNav && menuToggle) primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu");
  }
});

const themeToggle = document.querySelector(".theme-toggle");
if (themeToggle) themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-mode");
  themeToggle.setAttribute("aria-label", isLight ? "Aktifkan tema gelap" : "Aktifkan tema terang");
  try {
    localStorage.setItem("laporan-magang-theme", isLight ? "light" : "dark");
  } catch (error) {
    console.error("Preferensi tema tidak dapat disimpan.", error);
  }
});
try {
  const savedTheme = localStorage.getItem("laporan-magang-theme");
  if (savedTheme === "light" && themeToggle) {
    document.body.classList.add("light-mode");
    themeToggle.setAttribute("aria-label", "Aktifkan tema gelap");
  }
} catch (error) {
  console.error("Preferensi tema tidak dapat dibaca.", error);
}

const navLinks = [...document.querySelectorAll(".primary-nav a")];
const navSections = navLinks
  .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
  .filter(({ section }) => section);
function setCurrentSection(sectionId) {
  navLinks.forEach((link) => {
    const isCurrent = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("is-current", isCurrent);
    if (isCurrent) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
if (window.location.hash && document.querySelector(window.location.hash)) {
  setCurrentSection(window.location.hash.slice(1));
}
if ("IntersectionObserver" in window && navSections.length > 0) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visibleSection = entries
      .filter((entry) => entry.isIntersecting)
      .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top)[0];
    if (visibleSection) setCurrentSection(visibleSection.target.id);
  }, { rootMargin: "-25% 0px -65% 0px" });
  navSections.forEach(({ section }) => sectionObserver.observe(section));
}

const videoUpload = document.querySelector("#video-upload");
if (videoUpload) videoUpload.addEventListener("change", (event) => {
  const file = event.target.files[0];
  const uploadStatus = document.querySelector("#upload-status");
  if (!file) return;
  if (!file.type.startsWith("video/")) {
    uploadStatus.textContent = "File tidak dikenali sebagai video. Silakan pilih file video.";
    event.target.value = "";
    return;
  }
  if (currentVideoUrl) URL.revokeObjectURL(currentVideoUrl);
  currentVideoUrl = URL.createObjectURL(file);
  const video = document.querySelector("#activity-video");
  video.src = currentVideoUrl;
  document.querySelector("#video-placeholder").hidden = true;
  uploadStatus.textContent = `Video siap diputar: ${file.name}`;
  video.load();
  video.controls = true;
});
window.addEventListener("beforeunload", () => {
  if (currentVideoUrl) URL.revokeObjectURL(currentVideoUrl);
  galleryImageUrls.forEach((url) => URL.revokeObjectURL(url));
  memberPhotoUrls.forEach((url) => URL.revokeObjectURL(url));
});