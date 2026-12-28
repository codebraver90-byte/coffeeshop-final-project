window.addEventListener("load", function() {
    document.getElementById("preloader").style.opacity = "0";
    setTimeout(function() {
        document.getElementById("preloader").style.display = "none";
    }, 2000);
});
let ded = 0;
let ded1 = 0;
let ded2 = 0;
let outputded = document.getElementById("second");
let outputded1 = document.getElementById("third");
let outputded2 = document.getElementById("first");
let interval;
function count() {
    if (ded2 < 22) {
        ded2++;
        outputded.innerHTML = ded2 + "+";
    }
    if (ded < 12) {
        ded++;
        outputded1.innerHTML = ded + "k+";
    }
    if (ded1 < 75) {
        ded1++;
        outputded2.innerHTML = ded1 + "+";
    }
    if (ded >= 12 && ded1 >= 75 && ded2 >= 22) {
        clearInterval(interval);
    }
}
window.addEventListener("load", function() {
    clearInterval(interval);
    interval = setInterval(count, 20);

});
let Quote = {
    fetchQuote: function() {
        fetch("https://dummyjson.com/quotes/random")
            .then(function(response) {
                if (!response.ok) {
                    alert("No joke found");
                    return;
                }
                return response.json();
            })
            .then((data) => this.displayquote(data));

    },
    displayquote: function(data) {
        document.getElementById("quoteText").innerHTML = data.quote;
        document.getElementById("author").innerHTML = data.author;

    }

};
Quote.fetchQuote();
const customOffers = [
    { name: "10% OFF", type: "Discount", value: 10, message: "You won 10% off!" },
    { name: "20% OFF", type: "Discount", value: 20, message: "You won 20% off!" },
    { name: "Free caramel latte", type: "Gift", value: 0, message: "Enjoy your Free caramel latte !" },
    { name: "Free Cookie", type: "Gift", value: 0, message: "Enjoy your free cookie!" },
    { name: "Free hot coffee", type: "Gift", value: 0, message: "Enjoy your free hot coffee !" }
];
function buildOfferWheel(prizes) {
    const canvas = document.getElementById("offer-wheel");

    const spinBtn = document.getElementById("spin-btn");

    const resultText = document.getElementById("wheel-result");

   
    if (!canvas || !spinBtn) {
        console.warn("Missing #offer-wheel or #spin-btn in index.html");
        return;
    }

    if (!Array.isArray(prizes) || prizes.length === 0) {
        console.warn("No prizes array found to draw wheel");
        return;
    }

  
    const ctx = canvas.getContext("2d");

   
    const colors = ["#5c3317", "#f7e3b5", "#8b4513", "#f4b41a", "#3e2212"];

    
    const total = prizes.length;

   
    const sliceAngle = (2 * Math.PI) / total;

    let currentRotation = 0;

    
    ctx.clearRect(0, 0, canvas.width, canvas.height);


    prizes.forEach((prize, i) => {

       
        const startAngle = i * sliceAngle;

        
        const endAngle = startAngle + sliceAngle;

       
        ctx.beginPath();

       
        ctx.moveTo(170, 170);

        ctx.arc(170, 170, 170, startAngle, endAngle);

    
        ctx.fillStyle = colors[i % colors.length];

     
        ctx.fill();

       
        ctx.strokeStyle = "#ffffff";

       
        ctx.lineWidth = 2;

      
        ctx.stroke();

       
        ctx.save();

        ctx.translate(170, 170);

        
        ctx.rotate(startAngle + sliceAngle / 2);
        ctx.textAlign = "right";

       
        ctx.fillStyle = i % 2 === 0 ? "#ffffff" : "#3b2313";

        
        ctx.font = "bold 13px sans-serif";

        
        const label = (prize.name || "Offer").slice(0, 18);

        ctx.fillText(label, 150, 5);

        
        ctx.restore();

    });

    
    spinBtn.addEventListener("click", () => {

       
        spinBtn.disabled = true;

       
        if (resultText) resultText.textContent = "Spinning...";

       
        const extraSpins = 5 * 360;

        
        const randomDegree = Math.floor(Math.random() * 360);

        
        currentRotation += extraSpins + randomDegree;

        
        canvas.style.transform = `rotate(${currentRotation}deg)`;


        setTimeout(() => {

            const normalizedDeg = (360 - (currentRotation % 360) + 270) % 360;

            const winningIndex = Math.floor(normalizedDeg / (360 / total));

           
            const winner = prizes[winningIndex];

            
            applyWheelPrize(winner);

           
            if (resultText) {
                resultText.textContent = `${winner.name} — ${winner.message}`;
            }

            spinBtn.disabled = false;

        }, 4000);

    });

}



fetch("https://api.mockapi.com/prizes", {

    
    method: "GET",

    headers: {
        "x-api-key": "f159c85d92934513a133a76c03df1e2f"
    }

})

    
    .then((response) => {

        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        
        return response.json();

    })

    
    .then((result) => {

        
        const apiPrizes = Array.isArray(result) ? result : (result.data || []);

        
        const prizes = customOffers.map((offer, index) => ({

           
            ...(apiPrizes[index] || {}),

           
            ...offer

        }));

        
        buildOfferWheel(prizes);

    })

    .catch((error) => {
        console.error("Fetch failed:", error);
    });

let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let message = document.getElementById("message").value;


    
    let whatsappMessage = "Hello! I received a new message from your website.\n\n";

    whatsappMessage += "First Name: " + firstName + "\n";

    whatsappMessage += "Last Name: " + lastName + "\n";

    whatsappMessage += "Email: " + email + "\n";

    whatsappMessage += "Phone: " + phone + "\n";

    whatsappMessage += "Message: " + message;


    let phoneNumber = "96171688527";

    
    let whatsappURL = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(whatsappMessage);


    window.open(whatsappURL, "_blank");

   
    contactForm.reset();

});

let cart = JSON.parse(localStorage.getItem("roastCart")) || [];

let discount = JSON.parse(localStorage.getItem("roastDiscount")) || 0;

const cartOverlay = document.getElementById("cart-overlay");

const cartItems = document.getElementById("cart-items");

document.getElementById("basketbutton").addEventListener("click", function() {
    cartOverlay.classList.add("show");

});


cartOverlay.addEventListener("click", function(e) {

   
    if (e.target === cartOverlay) {
        cartOverlay.classList.remove("show");
    }

});



function saveCart() {

    localStorage.setItem("roastCart", JSON.stringify(cart));

}


function addToCart(name, price,  gift) {

    let existingItem = null;

    cart.forEach(function(item) {

        if (
            item.name === name &&
            item.price === price &&
            item.gift === gift 
            
        ) {

           
            existingItem = item;

        }

    });

    if (existingItem !== null) {

        
        existingItem.quantity++;

    } else {

       
        let product = {

           
            name: name,

            price: price,

            quantity: 1,

            gift: gift

        };

       
        cart.push(product);

    }

    saveCart();

    DisplayCart();

    cartOverlay.classList.add("show");

}

document.querySelectorAll(".product-card").forEach(function(card) {

   
    let button = card.querySelector(".cart");

    if (button) {

        button.addEventListener("click", function() {

            let name = card.querySelector("h3").innerText;
           
            let price = parseFloat(
                card.querySelector(".price .pricenumber")
                .innerText.replace("$", "")
            );

            
            addToCart(name, price, false);

        });

    }

});

document.querySelectorAll(".product-card2").forEach(function(card) {

    let button = card.querySelector(".cart2");

    if (button) {

        button.addEventListener("click", function() {

            let name = card.querySelector("h3").innerText;

            let price = parseFloat(
                card.querySelector(".price-row .pricenumber")
                .innerText.replace("$", "")
            );

            addToCart(name, price, false);

        });

    }

});







function DisplayCart() {

    
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "Your basket is empty.";
    }

    cart.forEach(function(item) {

        let cartItem = document.createElement("div");

        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <h4>${item.name}</h4>

            <p>Price: $${item.price.toFixed(2)}</p>

            <p>Quantity: ${item.quantity}</p>


            ${item.gift ? "<p>Prize wheel gift!</p>" : ""}

            <button class="minus">-</button>

            <button class="plus">+</button>

            <button class="remove">Delete</button>
        `;

        cartItems.appendChild(cartItem);

        cartItem.querySelector(".plus").addEventListener("click", function() {

            item.quantity++;

            saveCart();

            DisplayCart();

        });

        cartItem.querySelector(".minus").addEventListener("click", function() {

            item.quantity--;

            if (item.quantity === 0) {

                cart = cart.filter(function(product) {
                    return product !== item;
                });
                if (cart.length === 0) {
            discount = 0;
            localStorage.setItem("roastDiscount", JSON.stringify(0));
}

            }

            saveCart();

            DisplayCart();

        });


        cartItem.querySelector(".remove").addEventListener("click", function() {

    cart = cart.filter(function(product) {
        return product !== item;
    });

    if (cart.length === 0) {
        discount = 0;
        localStorage.setItem("roastDiscount", JSON.stringify(0));
    }

    saveCart();

    DisplayCart();

});

    });

    let prices = cart.map(function(item) {
        return item.price * item.quantity;
    });

    let subtotal = prices.reduce(function(total, price) {
        return total + price;
    }, 0);


    let discountAmount = subtotal * discount / 100;

    let total = subtotal - discountAmount;

    document.getElementById("subtotal").innerText =
        "$" + subtotal.toFixed(2);

    document.getElementById("discount").innerText =
        "-$" + discountAmount.toFixed(2) + " (" + discount + "%)";

    document.getElementById("total").innerText =
        "$" + total.toFixed(2);

}

document.getElementById("clear-cart").addEventListener("click", function() {

    cart = [];

    discount = 0;

    saveCart();

    localStorage.setItem("roastDiscount", JSON.stringify(0));

    DisplayCart();

});


document.getElementById("checkout").addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your basket is empty!");

    } else {

        let order = cart.map(function(item) {

            return item.name + " x " + item.quantity;

        });

        alert(
            "YOUR ORDER:\n\n" +

            order.join("\n") +

            "\n\nTOTAL: " +

            document.getElementById("total").innerText
        );

    }

});

function applyWheelPrize(winner) {

    if (winner.type === "Discount") {

        discount = winner.value;

        localStorage.setItem(
            "roastDiscount",
            JSON.stringify(discount)
        );

        DisplayCart();
        alert(winner.message);

    }

    else if (winner.type === "Gift") {

        addToCart(winner.name, 0,  true);
        alert(winner.message);

    }

}

DisplayCart()