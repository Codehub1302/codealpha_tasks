
const gallery = document.getElementById("gallery");

const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close");

const nextBtn = document.getElementById("next");

const prevBtn = document.getElementById("prev");

const imageCounter = document.getElementById("image-counter");

let currentIndex = 0;

let visibleItems = [];

let activeCategory = "all";

// IMAGE DATA

const images = {

    nature: [
        "photo-1500530855697-b586d89ba3ee",
        "photo-1470770841072-f978cf4d019e",
        "photo-1441974231531-c6227db76b6e",
        "photo-1501785888041-af3ef285b470",
        "photo-1470252649378-9c29740c9fa8",
        "photo-1511497584788-876760111969",
        "photo-1470071459604-3b5ec3a7fe05",
        "photo-1500534623283-312aade485b7",
        "photo-1464822759023-fed622ff2c3b",
        "photo-1433086966358-54859d0ed716",
        "photo-1501854140801-50d01698950b",
        "photo-1518837695005-2083093ee35b",
        "photo-1500534314209-a25ddb2bd429",
        "photo-1511497584788-87075c0c13",
        "photo-1507525428034-b723cf961d3e",
        "photo-1469474968028-56623f02e42e",
        "photo-1448375240586-882707db888b",
        "photo-1472396961693-142e6e269027",
        "photo-1519681393784-d120267933ba",
        "photo-1439853949127-fa647821eba0"
    ],

    animals: [
        "photo-1543466835-00a7907e9de1",
        "photo-1552053831-71594a27632d",
        "photo-1537151625747-768eb6cf92b2",
        "photo-1517849845537-4d257902454a",
        "photo-1548199973-03cce0bbc87b",
        "photo-1583337130417-3346a1be7dee",
        "photo-1533738363-b7f9aef128ce",
        "photo-1573865526739-10659fec78a5",
        "photo-1495360010541-f48722b34f7d",
        "photo-1514888286974-6c03e2ca1dba",
        "photo-1518791841217-8f162f1e1131",
        "photo-1533738363-b7f9aef128ce",
        "photo-1543852786-1cf6624b9987",
        "photo-1526336024174-e58f5cdd8e13",
        "photo-1543852786-1cf6624b9987",
        "photo-1587300003388-59208cc962cb",
        "photo-1507146426996-ef05306b995a",
        "photo-1560807707-8cc77767d783",
        "photo-1518020382113-a7e8fc38eac9",
        "photo-1530281700549-e82e7bf110d6"
    ],

    city: [
        "photo-1519501025264-65ba15a82390",
        "photo-1480714378408-67cf0d13bc1b",
        "photo-1511818966892-d7d671e672a2",
        "photo-1519608487953-e999c86e7455",
        "photo-1514565131-fce0801e5785",
        "photo-1449824913935-59a10b8d2000",
        "photo-1477959858617-67f85cf4f1df",
        "photo-1494522358652-f30e61a60313",
        "photo-1519501025264-65ba15a82390",
        "photo-1480714378408-67cf0d13bc1b",
        "photo-1511818966892-d7d671e672a2",
        "photo-1519608487953-e999c86e7455",
        "photo-1514565131-fce0801e5785",
        "photo-1449824913935-59a10b8d2000",
        "photo-1477959858617-67f85cf4f1df",
        "photo-1494522358652-f30e61a60313",
        "photo-1519501025264-65ba15a82390",
        "photo-1480714378408-67cf0d13bc1b",
        "photo-1511818966892-d7d671e672a2",
        "photo-1519608487953-e999c86e7455"
    ]

};

// CREATE GALLERY

function createGallery() {

    gallery.innerHTML = "";

    Object.keys(images).forEach(category => {

        images[category].forEach((photo, index) => {

            const item = document.createElement("div");

            item.className = "gallery-item";

            item.dataset.category = category;

            const img = document.createElement("img");

            img.src = `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=600&q=80`;

            img.alt = `${category} image ${index + 1}`;

            img.loading = "lazy";

            // FALLBACK IF IMAGE DOES NOT LOAD

            img.onerror = function () {

                this.onerror = null;

                this.src = "https://placehold.co/600x400?text=Image+Unavailable";

            };

            item.appendChild(img);

            gallery.appendChild(item);

            item.addEventListener("click", () => {

                currentIndex = visibleItems.indexOf(item);

                showImage();

                lightbox.classList.add("show");

            });

        });

    });

    updateVisibleItems("all");

}

// FILTER IMAGES

function updateVisibleItems(category) {

    activeCategory = category;

    visibleItems = [];

    const items = document.querySelectorAll(".gallery-item");

    items.forEach(item => {

        if (
            category === "all" ||
            item.dataset.category === category
        ) {

            item.style.display = "block";

            visibleItems.push(item);

        } else {

            item.style.display = "none";

        }

    });

}

// FILTER BUTTON EVENTS

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        updateVisibleItems(button.dataset.category);

    });

});

// SHOW IMAGE

function showImage() {

    if (visibleItems.length === 0) return;

    if (currentIndex < 0) {

        currentIndex = visibleItems.length - 1;

    }

    if (currentIndex >= visibleItems.length) {

        currentIndex = 0;

    }

    const image = visibleItems[currentIndex].querySelector("img");

    lightboxImg.src = image.src;

    lightboxImg.alt = image.alt;

    imageCounter.textContent =
        `${currentIndex + 1} / ${visibleItems.length}`;

}

// NEXT IMAGE

nextBtn.addEventListener("click", () => {

    currentIndex++;

    showImage();

});

// PREVIOUS IMAGE

prevBtn.addEventListener("click", () => {

    currentIndex--;

    showImage();

});

// CLOSE LIGHTBOX

function closeLightbox() {

    lightbox.classList.remove("show");

}

closeBtn.addEventListener("click", closeLightbox);

// OUTSIDE CLICK

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});

// KEYBOARD SUPPORT

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "ArrowRight") {

        nextBtn.click();

    }

    if (event.key === "ArrowLeft") {

        prevBtn.click();

    }

    if (event.key === "Escape") {

        closeLightbox();

    }

});

// INITIALIZE

createGallery();
