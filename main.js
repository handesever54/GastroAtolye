const announcements = [
    { title: "Yeni dönem aşçılık eğitimleri başladı", date: "28 Kasım 2026", category: "Eğitim", content: "2027 bahar dönemine özel profesyonel aşçılık eğitimlerimiz için kayıtlar açılmıştır. Eğitimlerimiz küçük gruplar halinde, uygulamalı mutfaklarda gerçekleştirilecektir." },
    { title: "Pastacılık kampanyası", date: "20 Kasım 2026", category: "Kampanya", content: "Pastacılık ve çikolata eğitim programına kayıt olan katılımcılarımıza dönem boyunca malzeme desteği sunulmaktadır." },
    { title: "Şeflerimizle açık mutfak günü", date: "12 Kasım 2026", category: "Etkinlik", content: "Açık mutfak günümüzde akademi şefleri canlı gösteriler yapacak, misafirlerimizle ilham veren tarifleri paylaşacaktır." },
    { title: "Ekşi maya workshopları", date: "5 Kasım 2026", category: "Workshop", content: "Yerel tahıllar ve geleneksel ekşi maya kültürü hakkında sınırlı kontenjanlı hafta sonu workshoplarımız başlıyor." },
    { title: "Uluslararası staj fırsatı", date: "28 Ekim 2026", category: "Kariyer", content: "Öğrencilerimize Avrupa'daki seçkin otel ve restoranlarda staj yapma fırsatı sağlayan kariyer programı duyurusudur." }
];

document.querySelector(".menu-toggle")?.addEventListener("click", function () {
    const menu = document.querySelector(".nav-links");
    menu.classList.toggle("open");
    this.setAttribute("aria-expanded", menu.classList.contains("open"));
});

document.querySelectorAll(".dropdown > button").forEach((button) => {
    button.addEventListener("click", (event) => {
        if (window.innerWidth <= 820) {
            event.preventDefault();
            button.parentElement.classList.toggle("open");
        }
    });
});

const slides = [...document.querySelectorAll(".hero-slide")];
if (slides.length) {
    let current = 0;
    let timer;
    const dotsWrap = document.querySelector(".hero-dots");
    slides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.setAttribute("aria-label", `${index + 1}. slayt`);
        dot.addEventListener("click", () => showSlide(index));
        dotsWrap.appendChild(dot);
    });
    const dots = [...dotsWrap.children];
    function showSlide(index) {
        slides[current].classList.remove("active");
        dots[current].classList.remove("active");
        current = (index + slides.length) % slides.length;
        slides[current].classList.add("active");
        dots[current].classList.add("active");
        clearInterval(timer);
        timer = setInterval(() => showSlide(current + 1), 5000);
    }
    dots[0].classList.add("active");
    document.querySelector(".hero-arrow.prev")?.addEventListener("click", () => showSlide(current - 1));
    document.querySelector(".hero-arrow.next")?.addEventListener("click", () => showSlide(current + 1));
    timer = setInterval(() => showSlide(current + 1), 5000);
}

function openAnnouncement(index) {
    const item = announcements[index];
    const modal = document.getElementById("announcementModal");
    document.getElementById("modalContent").innerHTML = `<span class="eyebrow dark">${item.category} · ${item.date}</span><h2>${item.title}</h2><p>${item.content}</p><a class="btn btn-primary" href="iletisim.html">İletişime Geç</a>`;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
}

const grid = document.getElementById("announcementGrid");
if (grid) {
    announcements.forEach((item, index) => {
        const card = document.createElement("article");
        card.className = "announcement-card";
        card.innerHTML = `<span class="date">${item.date} · ${item.category}</span><h3>${item.title}</h3><p>${item.content.slice(0, 92)}...</p><span class="card-arrow"><i class="fa-solid fa-arrow-right"></i></span>`;
        card.addEventListener("click", () => openAnnouncement(index));
        grid.appendChild(card);
    });
}

const announcementList = document.getElementById("announcementList");
if (announcementList) {
    announcements.forEach((item, index) => {
        const row = document.createElement("article");
        row.className = "announcement-row";
        row.innerHTML = `<time>${item.date}</time><div><h3>${item.title}</h3><p>${item.content}</p></div><i class="fa-solid fa-arrow-right"></i>`;
        row.addEventListener("click", () => openAnnouncement(index));
        announcementList.appendChild(row);
    });
}

document.querySelectorAll("[data-close-modal]").forEach((element) => {
    element.addEventListener("click", () => {
        document.getElementById("announcementModal")?.classList.remove("open");
    });
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") document.getElementById("announcementModal")?.classList.remove("open");
});

document.querySelectorAll("[data-feedback-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const success = form.querySelector(".form-success");
        success.classList.add("show");
        success.textContent = "Mesajınız Müşteri İlişkileri ekibimize başarıyla gönderildi.";
        form.reset();
    });
});
