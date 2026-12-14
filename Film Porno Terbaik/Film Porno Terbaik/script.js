// ==========================================
// 1. FUNGSI DASAR
// ==========================================

const $ = (s, root = document) =>
  root.querySelector(s);

const $$ = (s, root = document) =>
  [...root.querySelectorAll(s)];


// ==========================================
// 2. MOBILE NAVIGATION
// ==========================================

const menuToggle = $("#menuToggle");
const navMenu = $("#navMenu");

menuToggle.addEventListener("click", () => {

  const open = navMenu.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(open)
  );

});


// Menutup menu setelah navigasi diklik

$$(".nav-menu a").forEach(a => {

  a.addEventListener("click", () => {

    navMenu.classList.remove("open");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

  });

});


// ==========================================
// 3. DATA TOOLS
// FIGMA, CANVA, XAMPP, WORDPRESS
// ==========================================

const toolData = {

  figma: {
    title: "FIGMA",

    symbol: "assets/figma.png",
    desc: "Figma adalah aplikasi desain yang digunakan untuk membuat tampilan atau desain sebuah website dan aplikasi. Figma biasanya digunakan untuk merancang tampilan sebelum website dibuat."
  },

  canva: {
    title: "CANVA",

    symbol: "assets/canva.png",

    desc: "Canva adalah aplikasi desain grafis berbasis online yang digunakan untuk membuat poster, presentasi, dan berbagai konten visual dengan mudah melalui template yang sudah tersedia."
  },

  xampp: {
    title: "XAMPP",

    symbol: "assets/xampp.png",

    desc: "XAMPP adalah aplikasi yang digunakan untuk menjalankan website di komputer sendiri atau secara lokal tanpa harus menggunakan hosting atau internet. XAMPP menyediakan beberapa layanan, seperti Apache dan MySQL."
  },

  wordpress: {
    title: "WORDPRESS",

    symbol: "assets/wordpress.png",

    desc: "WordPress adalah platform yang digunakan untuk membuat dan mengelola website tanpa harus menulis banyak kode pemrograman. WordPress menyediakan berbagai tema dan plugin untuk membantu membuat tampilan serta menambahkan fitur website."
  }

};


// Mengambil semua nama tools

const toolKeys = Object.keys(toolData);


// ==========================================
// 4. FUNGSI PERGANTIAN TOOLS
// ==========================================

function setTool(key) {

  const d = toolData[key];

  if (!d) return;


  // Mengatur tombol tools yang aktif

  $$(".tool-tab").forEach(b => {

    const active = b.dataset.tool === key;

    b.classList.toggle("active", active);

    b.setAttribute(
      "aria-selected",
      String(active)
    );

  });


  // Mengganti background sesuai tools

  $$(".tools-bg").forEach(b => {

    b.classList.toggle(
      "is-active",
      b.dataset.bg === key
    );

  });


  // Mengubah judul tools

  $("#toolTitle").textContent = d.title;


  // Mengubah deskripsi tools

  $("#toolDesc").textContent = d.desc;


  // Mengubah logo tools

  $("#toolSymbol").innerHTML = `
    <img src="${d.symbol}" alt="Logo ${d.title}">
  `;


  // Mengubah nomor tools

  $("#toolCounter").textContent =
    String(toolKeys.indexOf(key) + 1).padStart(2, "0")
    + " — 04";


  // Menyimpan tools yang sedang aktif

  $(".tools").dataset.active = key;

}


// Menambahkan fungsi klik pada setiap tombol tools

$$(".tool-tab").forEach(b => {

  b.addEventListener("click", () => {

    setTool(b.dataset.tool);

  });

});


// ==========================================
// 5. DATA 9 LANGKAH PEMBUATAN WEBSITE
// ==========================================

const steps = [

  {
    title: "Masuk ke WordPress",

    text: "Buka halaman login WordPress, kemudian masukkan username dan password untuk masuk.",

    image: "assets/langkah-1.png",

    alt: "Halaman login WordPress"
  },


  {
    title: "Membuka Dashboard",

    text: "Setelah berhasil login, halaman Dashboard WordPress akan tampil sebagai tempat untuk mengelola website.",

    image: "assets/langkah-2.png",

    alt: "Dashboard WordPress"
  },


  {
    title: "Memeriksa Plugins",

    text: "Periksa plugin yang digunakan pada WordPress dan lakukan pembaruan jika tersedia agar fitur website tetap terkelola.",

    image: "assets/langkah-3.png",

    alt: "Daftar halaman website pada WordPress"
  },


  {
    title: "Membuat Page Baru",

    text: "Pilih menu untuk menambahkan halaman baru sebagai bagian dari konten website yang akan dibuat.",

    image: "assets/langkah-4.png",

    alt: "Tampilan editor untuk membuat halaman baru"
  },


  {
    title: "Membuat Nama Page",

    text: "Berikan nama yang sesuai dengan konten halaman website yang akan dibuat agar mudah dikenali",

    image: "assets/langkah-5.png",

    alt: "Pengaturan halaman website"
  },


  {
    title: "Menambahkan Compponent",

    text: "Menambahkan beberapa elemen pada halaman website melalui editor Oxygen agar tampilan sesuai dengan desain yang diinginkan.",

    image: "assets/langkah-6.png",

    alt: "Media Library WordPress"
  },


  {
    title: "Mengedit Tampilan Website",

    text: "Lakukan pengaturan tampilan website melalui editor Oxygen agar susunan elemen sesuai dengan desain yang diinginkan.",

    image: "assets/langkah-7.png",

    alt: "Editor Oxygen untuk mengatur tampilan website"
  },


  {
    title: "Menyimpan Perubahan",

    text: "Klik tombol simpan untuk menyimpan perubahan yang telah dilakukan pada halaman website agar dapat diterapkan.",

    image: "assets/langkah-8.png",

    alt: "Tampilan website Kattapapa Villa"
  },


  {
    title: "Melihat Hasil Website",

    text: "Periksa hasil tampilan website melalui halaman depan untuk memastikan desain dan konten sudah sesuai.",

    image: "assets/langkah-9.png",

    alt: "Halaman plugin WordPress"
  }

];


// ==========================================
// 6. MEMBUAT TOMBOL LANGKAH OTOMATIS
// ==========================================

let currentStep = 0;

const tabs = $("#stepTabs");


// Membuat tombol nomor 01 sampai 09

steps.forEach((s, i) => {

  const b = document.createElement("button");

  b.className = "step-tab";

  b.type = "button";

  b.textContent = String(i + 1).padStart(2, "0");

  b.setAttribute(
    "aria-label",
    "Lihat langkah " + (i + 1)
  );


  // Ketika tombol diklik

  b.addEventListener("click", () => {

    showStep(i);

  });


  tabs.appendChild(b);

});


// ==========================================
// 7. FUNGSI MENAMPILKAN LANGKAH
// ==========================================

function showStep(i) {

  currentStep = (i + steps.length) % steps.length;

  const s = steps[currentStep];


  // Mengubah nomor langkah

  $("#stepNumber").textContent =
    String(currentStep + 1).padStart(2, "0");


  // Mengubah judul langkah

  $("#stepTitle").textContent = s.title;


  // Mengubah deskripsi langkah

  $("#stepText").textContent = s.text;


  // Mengubah gambar langkah

  $("#stepImage").src = s.image;

  $("#stepImage").alt = s.alt;


  // Mengatur tombol langkah aktif

  $$(".step-tab").forEach((b, n) => {

    b.classList.toggle(
      "active",
      n === currentStep
    );

    b.setAttribute(
      "aria-current",
      n === currentStep ? "step" : "false"
    );

  });


  // Mengatur progress bar

  $("#stepProgress").style.width =
    ((currentStep + 1) / steps.length * 100) + "%";


  // Mengatur tombol sebelumnya

  $("#stepPrev").disabled =
    currentStep === 0;


  // Mengubah tulisan tombol berikutnya

  $("#stepNext").innerHTML =
    currentStep === steps.length - 1
      ? "Kembali ke awal <span>↺</span>"
      : "Langkah berikutnya <span>→</span>";


  // Mengatur transparansi tombol sebelumnya

  $("#stepPrev").style.opacity =
    currentStep === 0 ? ".4" : "1";

}


// ==========================================
// 8. TOMBOL SEBELUMNYA DAN BERIKUTNYA
// ==========================================


// Tombol sebelumnya

$("#stepPrev").addEventListener("click", () => {

  showStep(currentStep - 1);

});


// Tombol berikutnya

$("#stepNext").addEventListener("click", () => {

  showStep(currentStep + 1);

});


// Menampilkan langkah pertama saat website dibuka

showStep(0);


// ==========================================
// 9. IMAGE LIGHTBOX
// MEMPERBESAR GAMBAR
// ==========================================

const lightbox = $("#lightbox");


// Membuka gambar langkah

$("#imageOpen").addEventListener("click", () => {

  const img = $("#stepImage");

  $("#lightboxImage").src = img.src;

  $("#lightboxImage").alt = img.alt;

  lightbox.classList.add("open");

  lightbox.setAttribute(
    "aria-hidden",
    "false"
  );

});


// Fungsi menutup gambar

function closeLightbox() {

  lightbox.classList.remove("open");

  lightbox.setAttribute(
    "aria-hidden",
    "true"
  );

}


// Tombol tutup gambar

$("#lightboxClose").addEventListener(
  "click",
  closeLightbox
);


// Menutup gambar jika area luar diklik

lightbox.addEventListener("click", e => {

  if (e.target === lightbox) {

    closeLightbox();

  }

});


// Menutup gambar menggunakan tombol Escape

document.addEventListener("keydown", e => {

  if (e.key === "Escape") {

    closeLightbox();

  }

});


// ==========================================
// 10. SCROLL PROGRESS
// ==========================================

const progress = $("#progress");

const toTop = $("#toTop");


function onScroll() {

  // Menghitung tinggi halaman

  const max =
    document.documentElement.scrollHeight - innerHeight;


  // Mengatur progress scroll

  progress.style.width =
    (max > 0 ? scrollY / max * 100 : 0) + "%";


  // Menampilkan tombol kembali ke atas

  toTop.classList.toggle(
    "show",
    scrollY > 450
  );


  // Menentukan section yang sedang aktif

  let active = "beranda";


  $$("main section[id]").forEach(sec => {

    if (scrollY >= sec.offsetTop - 150) {

      active = sec.id;

    }

  });


  // Mengubah navigasi aktif

  $$(".nav-menu a").forEach(a => {

    a.classList.toggle(
      "active",
      a.getAttribute("href") === "#" + active
    );

  });

}


// Menjalankan fungsi ketika halaman di-scroll

window.addEventListener(
  "scroll",
  onScroll,
  {
    passive: true
  }
);


// Menjalankan fungsi saat pertama dibuka

onScroll();


// ==========================================
// 11. BACK TO TOP
// ==========================================

toTop.addEventListener("click", () => {

  window.scrollTo({

    top: 0,

    behavior: "smooth"

  });

});


// ==========================================
// 12. PROJECT GALLERY
// SCROLL HORIZONTAL
// ==========================================

const projectGallery =
  document.getElementById("projectGallery");

const galleryPrev =
  document.getElementById("galleryPrev");

const galleryNext =
  document.getElementById("galleryNext");


// Memeriksa apakah elemen galeri tersedia

if (projectGallery && galleryPrev && galleryNext) {


  // Tombol geser ke kiri

  galleryPrev.addEventListener("click", () => {

    projectGallery.scrollBy({

      left: -projectGallery.clientWidth * 0.75,

      behavior: "smooth"

    });

  });


  // Tombol geser ke kanan

  galleryNext.addEventListener("click", () => {

    projectGallery.scrollBy({

      left: projectGallery.clientWidth * 0.75,

      behavior: "smooth"

    });

  });


  // ========================================
  // 13. KLIK GAMBAR PROJECT
  // ========================================

  document.querySelectorAll(
    ".project-image-card"
  ).forEach(card => {


    card.addEventListener("click", () => {

      const image = card.querySelector("img");


      // Memeriksa gambar

      if (
        !image ||
        !image.getAttribute("src") ||
        image.style.display === "none"
      ) {

        return;

      }


      // Mengambil gambar project

      $("#lightboxImage").src = card.dataset.full;

      $("#lightboxImage").alt = image.alt;


      // Membuka lightbox

      lightbox.classList.add("open");

      lightbox.setAttribute(
        "aria-hidden",
        "false"
      );

    });

  });

}


// ==========================================
// 14. DOKUMENTASI (GESER, TARIK, KLIK)
// ==========================================

const docTrack = document.getElementById("docTrack");

if (docTrack) {

  const docCards = $$(".doc-card", docTrack);
  const docPrev = $("#docPrev");
  const docNext = $("#docNext");
  const docCurrent = $("#docCurrent");
  const docBar = $("#docBar");

  $("#docTotal").textContent =
    String(docCards.length).padStart(2, "0");


  // Update nomor dan progress saat digeser

  function updateDocs() {

    const max = docTrack.scrollWidth - docTrack.clientWidth;

    const ratio = max > 0 ? docTrack.scrollLeft / max : 0;

    const index = Math.round(ratio * (docCards.length - 1));

    docCurrent.textContent =
      String(index + 1).padStart(2, "0");

    docBar.style.width =
      Math.max(
        ((index + 1) / docCards.length) * 100,
        ratio * 100
      ) + "%";

  }

  docTrack.addEventListener("scroll", updateDocs, { passive: true });
  window.addEventListener("resize", updateDocs);
  updateDocs();


  // Tombol kiri dan kanan

  docPrev.addEventListener("click", () => {
    docTrack.scrollBy({
      left: -docTrack.clientWidth * 0.6,
      behavior: "smooth"
    });
  });

  docNext.addEventListener("click", () => {
    docTrack.scrollBy({
      left: docTrack.clientWidth * 0.6,
      behavior: "smooth"
    });
  });


  // Tarik dengan mouse (drag)

  let isDown = false;
  let moved = false;
  let startX = 0;
  let startScroll = 0;

  docTrack.addEventListener("mousedown", e => {
    isDown = true;
    moved = false;
    startX = e.pageX;
    startScroll = docTrack.scrollLeft;
  });

  window.addEventListener("mousemove", e => {

    if (!isDown) return;

    const dx = e.pageX - startX;

    if (Math.abs(dx) > 5) {
      moved = true;
      docTrack.classList.add("dragging");
    }

    if (moved) {
      docTrack.scrollLeft = startScroll - dx;
    }

  });

  window.addEventListener("mouseup", () => {

    if (!isDown) return;

    isDown = false;

    setTimeout(() => {
      docTrack.classList.remove("dragging");
    }, 0);

  });


  // Klik foto untuk memperbesar

  docCards.forEach(card => {

    card.addEventListener("click", () => {

      if (moved) {
        moved = false;
        return;
      }

      const image = card.querySelector("img");

      if (
        !image ||
        !image.getAttribute("src") ||
        image.style.display === "none"
      ) {
        return;
      }

      $("#lightboxImage").src = card.dataset.full;
      $("#lightboxImage").alt = image.alt;

      lightbox.classList.add("open");

      lightbox.setAttribute("aria-hidden", "false");

    });

  });

}