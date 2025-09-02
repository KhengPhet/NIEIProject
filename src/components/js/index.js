// bar devives mobile
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const mobileNav = document.getElementById("mobileNav");

// Toggle menu open/close
menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
    setTimeout(() => {
        mobileNav.classList.toggle("-translate-x-full");
        mobileNav.classList.toggle("translate-x-0");
    }, 100);
});

// Close menu immediately when clicking a link
document.querySelectorAll("#mobileNav a").forEach(link => {
    link.addEventListener("click", () => {
        mobileNav.classList.add("-translate-x-full");
        mobileNav.classList.remove("translate-x-0");
        mobileMenu.classList.add("hidden");
    });
});

// ==================== Global State ====================
let travelData = {
    Destinations: [],
    Activities: [],
    SeaDestinations: [],
    SeaStayAndFood: [],
    StoryDestinationsPage: [],
    StoryStay: [],
    MountainDestinationsPage: [],
    MountainStayPage: [],
};

let currentCardData = null;

// ==================== Initialize Page ====================
document.addEventListener("DOMContentLoaded", async () => {
    initializeMobileMenu();
    await loadTravelData();
    renderCards("DestanSea", "destinations", "activities", "StaySeaPage", "desStory", "stayStory", "desMountain", "mountainStay"); // render all sections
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
        const res = await fetch("https://khengphet.github.io/dbProject/");
        const data = await res.json();

        travelData = {
            Destinations: data.Destinations || [],
            Activities: data.Activities || [],
            SeaDestinations: data.SeaDestinationsPage || [],
            SeaStayAndFood: data.SeaStayAndFood || [],
            StoryDestinationsPage: data.StoryDestinationsPage || [],
            StoryStay: data.StoryStay || [],
            MountainDestinationsPage: data.MountainDestinationsPage || [],
            MountainStayPage: data.MountainStayPage || [],
        };

        console.log("Travel Data:", travelData);
        renderCards("DestanSea", "StaySeaPage"); // render sections
    } catch (err) {
        console.error("Error fetching travel data:", err);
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
            case "desStory":
                data = travelData.StoryDestinationsPage;
                gridId = "DestinationsStoryPage";
                break
            case "stayStory":
                data = travelData.StoryStay;
                gridId = "StayStoryPage";
                break;
            case "desMountain":
                data = travelData.MountainDestinationsPage;
                gridId = "DestinationsMountainPage";
                break;
            case "mountainStay":
                data = travelData.MountainStayPage;
                gridId = "StayMountainPage";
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
            ${item.province ? `<div class="absolute top-4 left-4 FsT">
                <span class="bg-blue-600 text-white px-2 py-1 rounded-full text-xs">${item.province}</span>
            </div>` : ""}
        </div>
        <div class="p-6">
            <h3 class="text-lg text-gray-900 mb-2 FsT">${item.title || "Untitled"}</h3>
            <p class="text-gray-600 text-sm mb-4 line-clamp-3 FsTDes">${item.description || ""}</p>
            <div class="mt-4 flex justify-end">
                <button class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors FsTDes">
                   មើលច្រើនទៀត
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
        ...travelData.SeaStayAndFood,
        ...travelData.StoryDestinationsPage,
        ...travelData.StoryStay,
        ...travelData.MountainDestinationsPage,
        ...travelData.MountainStayPage,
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

    // modalTitle.textContent = data.province || "Details";

    let content = `
        <div class="space-y-6">
            <div class="w-full">
                <img src="${data.image || "/placeholder.svg?height=300&width=600&text=Image"}" alt="${data.title}" 
                     class="w-full h-64 object-cover rounded-lg FsT"
                     onerror="this.src='/placeholder.svg?height=300&width=600&text=Image'">
            </div>
            <div>
                <div class="flex items-center gap-2 mb-3">
                    <h4 class="text-lg text-gray-900 FsT">${data.title || ""}</h4>
                    ${data.province ? `<span class="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs FsTDes">${data.province}</span>` : ""}
                </div>
                <p class="text-gray-700 leading-relaxed FsTDes">${data.description || ""}</p>
            </div>
    `;

    if (Array.isArray(data.locationViews) && data.locationViews.length) {
        content += `<div class="w-full h-[200px]">
            <h5 class="text-md font-bold text-gray-900 mb-4 FsTDes">ទីតាំងដែលត្រូវទស្សនា</h5>
            <div class="space-y-4">`;

        data.locationViews.forEach((loc) => {
            content += `<div class="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div class="flex gap-4 FsT">
                    <img src="${loc.image || "/placeholder.svg?height=80&width=80&text=Location"}" alt="${loc.name}" 
                         class="w-full h-full object-cover rounded-lg flex-shrink-0"  onerror="this.src='/placeholder.svg?height=80&width=80&text=Location'">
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
