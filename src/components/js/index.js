// ==================== Component: Card Template ====================

import { getHomePage } from "./connets";

// Card for first page
// Card for first page
function createCardFirs(dest) {
    const card = document.createElement("div");
    card.className =
        "w-full lg:w-[305px] h-auto lg:h-[360px] rounded-[16px] overflow-hidden flex flex-col shadow-md bg-white";

    card.innerHTML = `
        <div class="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden flex flex-col">
            <img src="${dest.image}" alt="${dest.title}" class="w-full h-48 object-cover">
            <div class="p-4 flex flex-col flex-grow">
                <h2 class="text-xl font-bold">${dest.province} – ${dest.title}</h2>
                <p class="text-gray-600 mt-2 flex-grow">
                    ${dest.description}
                </p>
                <button
                    class="view-more-btn mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition w-[150px] ms-auto"
                    data-id="${dest.id}">
                    View more
                </button>
            </div>
        </div>
    `;
    return card;
}

document.addEventListener("DOMContentLoaded", async () => {
    try {
         const DestinationsPage = await getHomePage(); // fetch from JSON server
        const container = document.getElementById("cardContainer");

        // ✅ check if we got an array
        if (DestinationsPage && Array.isArray(DestinationsPage)) {
            DestinationsPage.forEach((dest) => {
                const card = createCardFirs(dest);
                container.appendChild(card);
            });

            // ✅ Add click events after cards are appended
            document.querySelectorAll(".view-more-btn").forEach((btn) => {
                btn.addEventListener("click", (e) => {
                    const id = e.target.getAttribute("data-id");
                    window.location.href = `view.html?id=${id}`;
                });
            });
        } else {
            console.warn("⚠️ DestinationsPage is not an array:", DestinationsPage);
        }
    } catch (err) {
        console.error("Error loading destinations:", err);
    }
})
