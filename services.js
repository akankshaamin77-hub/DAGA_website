const servicesList = document.getElementById("touristServicesList");
const searchInput = document.getElementById("serviceSearch");
const categoryFilter = document.getElementById("serviceCategoryFilter");

let publicServices = [];

async function loadServices() {
    servicesList.textContent = "Loading services...";

    try {
        const response = await fetch(
            `${window.DAGA_API_BASE}/api/services`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load services");
        }

        publicServices = data.services || [];
        renderPublicServices();

    } catch (error) {
        console.error("Services loading error:", error);
        servicesList.textContent =
            "Unable to load services. Please try again later.";
    }
}

function renderPublicServices() {
    const search = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;

    const filteredServices = publicServices.filter(service => {
        const searchableText = (
            (service.name || "") + " " +
            (service.description || "") + " " +
            (service.category || "")
        ).toLowerCase();

        return searchableText.includes(search) &&
            (!category || service.category === category);
    });

    servicesList.replaceChildren();

    if (filteredServices.length === 0) {
        const empty = document.createElement("p");
        empty.className = "service-empty-message";
        empty.textContent = "No approved services found.";
        servicesList.appendChild(empty);
        return;
    }

    filteredServices.forEach(service => {
        const card = document.createElement("div");
        card.className = "managed-service-card";

        const title = document.createElement("h3");
        title.textContent = service.name;

        const description = document.createElement("p");
        description.textContent =
            service.description || "No description available";

        const categoryText = document.createElement("p");
        categoryText.textContent = "Category: " + service.category;

        const price = document.createElement("p");
        price.textContent =
            "Price: ₹" + service.price + " / " + service.unit;

        const button = document.createElement("button");
        button.textContent = "View Details";

        button.addEventListener("click", function() {
            window.location.href =
                "service-details.html?id=" +
                encodeURIComponent(service.id);
        });

        card.append(title, description, categoryText, price, button);
        servicesList.appendChild(card);
    });
}

searchInput.addEventListener("input", renderPublicServices);
categoryFilter.addEventListener("change", renderPublicServices);

loadServices();