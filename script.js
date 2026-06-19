window.onload = function () {
    if (!localStorage.getItem("visited")) {
        alert("Welcome to CampusCart!");
        localStorage.setItem("visited", "true");
    }
};

function submitForm() {
    if (window.event) window.event.preventDefault();

    let name = document.getElementById("itemName").value;
    let price = document.getElementById("price").value;
    let contact = document.getElementById("contact").value;

    let item = {
        name: name,
        price: price,
        contact: contact
    };

    alert("Item listed successfully!");
}

function highlight(button) {
    button.innerHTML = "✓ Selected";
    button.style.backgroundColor = "#2ecc71";
}

// function showContact(number) {
//     alert("Contact Seller: " + number);
// }

function searchItems() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let items = document.querySelectorAll(".item");
    let noResult = document.getElementById("noResult");
    let found = false;

    items.forEach(item => {
        let title = item.querySelector("h3").innerText.toLowerCase();

        if (title.includes(input)) {
            item.style.display = "block";
            found = true;
        } else {
            item.style.display = "none";
        }
    });

    if (found) {
        noResult.style.display = "none";
    } else {
        noResult.style.display = "block";
    }
}

function toggleFilter() {
    let panel = document.getElementById("filterPanel");
    panel.style.display = (panel.style.display === "block") ? "none" : "block";
}

function applyFilter() {
    let category = document.getElementById("categoryFilter").value;
    let type = document.getElementById("typeFilter").value;
    let items = document.querySelectorAll(".item");

    items.forEach(item => {
        let itemCategory = item.getAttribute("data-category");
        let itemType = item.getAttribute("data-type");

        let categoryMatch = (category === "all" || category === itemCategory);
        let typeMatch = (type === "all" || type === itemType);

        if (categoryMatch && typeMatch) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

function resetFilter() {
    document.getElementById("categoryFilter").value = "all";
    document.getElementById("typeFilter").value = "all";

    let items = document.querySelectorAll(".item");
    items.forEach(item => {
        item.style.display = "block";
    });
}

function filterCategory(category) {
    let items = document.querySelectorAll(".item");

    items.forEach(item => {
        let itemCategory = item.getAttribute("data-category");

        if (category === "all" || itemCategory === category) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });

    let buttons = document.querySelectorAll(".cat-btn");
    buttons.forEach(btn => btn.classList.remove("active"));

    let currentEvent = window.event;
    if (currentEvent && currentEvent.target) {
        currentEvent.target.classList.add("active");
    }
}