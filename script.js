window.onload = function () {
    if (!localStorage.getItem("visited")) {
    alert("Welcome to CampusCart!");
    localStorage.setItem("visited", "true");
}
    
};
function highlight(button) {
    button.style.backgroundColor = "lightgreen";
}
function showContact(number) {
    alert("Contact Seller: " + number);
}

function submitForm() {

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

function searchItem() {
    let value = document.getElementById("search").value.toLowerCase();

    if (value === "physics book" || value === "study table" || value === "drafter") {
        alert("Item available!");
    } else {
        alert("Item not found");
    }
}

