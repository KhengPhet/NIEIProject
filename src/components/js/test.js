// ==================== Global State ====================
let travelData = {
    Destinations: [],
    Activities: [],
    SeaDestinations: [],
    SeaStayAndFood: [],
};

let currentCardData = null;

// ==================== Initialize Page ====================
document.addEventListener("DOMContentLoaded", async () => {
    initializeMobileMenu();
    await loadTravelData();
    renderCards("travelSea", "DestanSea", "destinations", "activities", "StaySeaPage"); // render all sections
});

// ==================== Mobile Menu ====================
function initializeMobileMenu() {
    const menuBtn = document.getElementById("menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    menuBtn?.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
    });
}

// ==================== Load Travel Data ====================
async function loadTravelData() {
    try {
        const [destRes, actRes, seaDestRes, seastayfood] = await Promise.all([
            fetch('http://localhost:3000/Destinations'),
            fetch('http://localhost:3000/Activities'),
            fetch("http://localhost:3000/SeaDestinationsPage"),
            fetch("http://localhost:3000/SeaStayAndFood")
        ]);

        travelData.Destinations = await destRes.json();
        travelData.Activities = await actRes.json();
        travelData.SeaDestinations = await seaDestRes.json();
        travelData.SeaStayAndFood = await seastayfood.json();

        console.log('Fetched Travel Data:', travelData);
    } catch (err) {
        console.error('❌ Error fetching travel data:', err);
    }
}

// ==================== Render Cards ====================
function renderCards(...sections) {
    sections.forEach((section) => {
        let data, gridId;
        switch (section) {
            case "destinations":
                data = travelData.Destinations;
                gridId = "destinations-grid";
                break;
            case "activities":
                data = travelData.Activities;
                gridId = "activities-grid";
                break;
            case "DestanSea":
                data = travelData.SeaDestinations;
                gridId = "DestinationsSeaPage";
                break;
            case "StaySeaPage":
                data = travelData.SeaStayAndFood;
                gridId = "StaySeaPage";
                break;
            default:
                return;
        }

        const grid = document.getElementById(gridId);
        if (!grid) return;

        grid.innerHTML = "";
        data.forEach((item) => grid.appendChild(createCard(item)));
    });
}

// ==================== Create Card ====================
function createCard(item) {
    const card = document.createElement("div");
    card.className = "bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition";

    card.innerHTML = `
        <div class="relative">
            <img src="${item.image || "/placeholder.svg?height=200&width=300&text=Image"}" alt="${item.title || "Image"}" 
                 class="w-full h-48 object-cover"
                 onerror="this.src='/placeholder.svg?height=200&width=300&text=Image'">
            ${item.province ? `<div class="absolute top-4 left-4">
                <span class="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">${item.province}</span>
            </div>` : ""}
        </div>
        <div class="p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">${item.title || "Untitled"}</h3>
            <p class="text-gray-600 text-sm mb-4 line-clamp-3">${item.description || ""}</p>
            <div class="mt-4 flex justify-end">
                <button class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                    View More
                </button>
            </div>
        </div>
    `;

    card.addEventListener("click", (e) => {
        e.stopPropagation();
        viewMore(item.id);
    });

    return card;
}

// ==================== View More ====================
function viewMore(itemId) {
    const allData = [
        ...travelData.Destinations,
        ...travelData.Activities,
        ...travelData.SeaDestinations,
        ...travelData.SeaStayAndFood
    ];

    currentCardData = allData.find((item) => item.id === itemId);

    if (currentCardData) {
        showDetailModal(currentCardData);
    } else {
        console.warn("⚠️ No data found for itemId:", itemId);
    }
}

// ==================== Show Modal ====================
function showDetailModal(data) {
    const modal = document.getElementById("detailModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalContent = document.getElementById("modalContent");

    if (!modal || !modalTitle || !modalContent) return;

    modalTitle.textContent = data.title || "Details";

    let content = `
        <div class="space-y-6">
            <div class="w-full">
                <img src="${data.image || "/placeholder.svg?height=300&width=600&text=Image"}" alt="${data.title}" 
                     class="w-full h-64 object-cover rounded-lg"
                     onerror="this.src='/placeholder.svg?height=300&width=600&text=Image'">
            </div>
            <div>
                <div class="flex items-center gap-2 mb-3">
                    <h4 class="text-lg font-semibold text-gray-900">${data.title || ""}</h4>
                    ${data.province ? `<span class="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">${data.province}</span>` : ""}
                </div>
                <p class="text-gray-700 leading-relaxed">${data.description || ""}</p>
            </div>
    `;

    if (Array.isArray(data.locationViews) && data.locationViews.length) {
        content += `<div>
            <h5 class="text-md font-semibold text-gray-900 mb-4">Locations to Visit</h5>
            <div class="space-y-4">`;

        data.locationViews.forEach((loc) => {
            content += `<div class="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div class="flex gap-4">
                    <img src="${loc.image || "/placeholder.svg?height=80&width=80&text=Location"}" alt="${loc.name}" 
                         class="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                         onerror="this.src='/placeholder.svg?height=80&width=80&text=Location'">
                    <div class="flex-1">
                        <h6 class="font-medium text-gray-900 mb-1">${loc.name || ""}</h6>
                        <p class="text-gray-600 text-sm">${loc.description || ""}</p>
                    </div>
                </div>
            </div>`;
        });

        content += `</div></div>`;
    }

    content += `</div>`;
    modalContent.innerHTML = content;
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

// ==================== Close Modal ====================
function closeModal() {
    const modal = document.getElementById("detailModal");
    if (!modal) return;

    modal.classList.add("hidden");
    document.body.style.overflow = "auto";
}

// ==================== Modal Events ====================
document.getElementById("detailModal")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
});
