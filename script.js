
const facilityContainer = document.getElementById("facilityContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// Store all facilities
let facilities = [];

// Fetch JSON data
async function loadFacilities() {
    try {
        const response = await fetch("data.json");

        if (!response.ok) {
            throw new Error("Unable to load facility data");
        }

        const data = await response.json();

        facilities = data.facilities;

        displayFacilities(facilities);

    } catch (error) {
        facilityContainer.textContent =
            "Error loading facilities. Please run the project using Live Server.";
        console.error(error);
    }
}

// Display facility cards
function displayFacilities(items) {

    facilityContainer.innerHTML = "";

    if (items.length === 0) {
        facilityContainer.innerHTML =
            "<p class='empty'>No facilities found.</p>";
        return;
    }

    items.forEach(function(facility) {

        const card = document.createElement("article");
        card.className = "card";

        const icon = document.createElement("div");
        icon.className = "icon";
        icon.textContent = facility.icon;

        const title = document.createElement("h3");
        title.textContent = facility.name;

        const category = document.createElement("p");
        category.textContent = "Category: " + facility.category;

        const location = document.createElement("p");
        location.textContent = "📍 " + facility.location;

        const description = document.createElement("p");
        description.textContent = facility.description;

        card.append(icon, title, category, location, description);

        facilityContainer.appendChild(card);
    });
}

// Search and category filter
function filterFacilities() {

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filtered = facilities.filter(function(facility) {

        const matchesSearch =
            facility.name.toLowerCase().includes(searchText) ||
            facility.location.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            facility.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayFacilities(filtered);
}

// Event listeners
searchInput.addEventListener("input", filterFacilities);

categoryFilter.addEventListener("change", filterFacilities);

// Feedback form
const feedbackForm = document.getElementById("feedbackForm");
const message = document.getElementById("message");

feedbackForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const comments = document.getElementById("comments").value.trim();

    if (!name || !email || !comments) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    message.textContent =
        "Thank you, " + name + "! Your feedback was submitted.";

    feedbackForm.reset();
});

// Start the application
loadFacilities();
