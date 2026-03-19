const ownerNumber = "917358028459";

let cart = [];

// ADD SERVICE
function addCustom(name, price, btn){
    cart.push({name, price});

    btn.innerText = "Added ✔";
    btn.disabled = true;

    updateCart();
}

// UPDATE CART
function updateCart(){
    const list = document.getElementById("cartList");
    const total = document.getElementById("total");

    list.innerHTML = "";
    let sum = 0;

    cart.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item.name + " - ₹" + item.price;
        list.appendChild(li);
        sum += item.price;
    });

    total.innerText = "Total: ₹" + sum;
}

// WHATSAPP BOOKING
function finalBooking(){

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;

    if(name === "" || phone === ""){
        alert("Please fill all details");
        return;
    }

    if(cart.length === 0){
        alert("Select at least one service");
        return;
    }

    let message = `New Booking:
Name: ${name}
Phone: ${phone}
Services:
`;

    cart.forEach(item => {
        message += `${item.name} ₹${item.price}\n`;
    });

    let total = cart.reduce((sum, item) => sum + item.price, 0);
    message += `Total: ₹${total}`;

    let url = "https://wa.me/" + ownerNumber + "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}

// POPUP
function closePopup(){
    document.getElementById("successPopup").style.display = "none";
}