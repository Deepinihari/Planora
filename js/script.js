const products = [
    {
        id: 1,
        name: "Daily Productivity Planner",
        price: 299,
        category: "Productivity",
        image: "../images/planners/productivity.jpg"
    },
    {
        id: 2,
        name: "Money Management Planner",
        price: 399,
        category: "Finance",
        image: "../images/planners/money.jpg"
    },
    {
        id: 3,
        name: "Fitness Planner",
        price: 249,
        category: "Fitness",
        image: "../images/planners/fitness.jpg"
    }
];let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(name + " added to cart!");

}



function updateCartCount(){


let count = document.getElementById("cart-count");


if(count){

count.innerHTML = cart.length;

}


}



function updateCart(){


let cartItems = document.getElementById("cart-items");


let totalElement = document.getElementById("cart-total");



if(!cartItems || !totalElement){

return;

}



let total = 0;


cartItems.innerHTML="";



cart.forEach((item,index)=>{


total += item.price;


cartItems.innerHTML += `

<div class="cart-item">

<h3>${item.name}</h3>

<p>₹${item.price}</p>

<button onclick="removeFromCart(${index})">
Remove
</button>

</div>

`;


});


totalElement.innerHTML = total;


}



function removeFromCart(index){

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

loadCartPage();

updateCartCount();


}

function loadCartPage(){

    let container = document.getElementById("cart-container");

    let totalElement = document.getElementById("cart-total");


    if(!container){
        return;
    }


    if(cart.length === 0){

        container.innerHTML = "<h3>Your cart is empty</h3>";

        totalElement.innerHTML = 0;

        return;

    }


    let total = 0;

    container.innerHTML = "";


    cart.forEach((item,index)=>{


        total += item.price;


        container.innerHTML += `

        <div class="cart-product">

            <div>

                <h3>${item.name}</h3>

                <p>₹${item.price}</p>

            </div>


            <button class="remove-btn" onclick="removeFromCart(${index})">

                Remove

            </button>


        </div>

        `;


    });


    totalElement.innerHTML = total;

}

document.addEventListener("DOMContentLoaded",function(){

updateCartCount();

loadCartPage();

loadCheckout();

});

function displayCartPage(){

    const cartContainer = document.getElementById("cart-container");

    const totalAmount = document.getElementById("cart-total");


    if(!cartContainer){
        return;
    }


    cartContainer.innerHTML="";


    let total = 0;


    if(cart.length === 0){

        cartContainer.innerHTML = `
        <h3>Your cart is empty</h3>
        `;

        totalAmount.innerHTML = 0;

        return;

    }


    cart.forEach((item,index)=>{


        total += item.price;


        cartContainer.innerHTML += `

        <div class="cart-product">


            <div>

                <h3>${item.name}</h3>

                <p>₹${item.price}</p>

            </div>


            <button 
            class="remove-btn"
            onclick="removeFromCart(${index})">

            Remove

            </button>


        </div>

        `;


    });


    totalAmount.innerHTML = total;

}

function loadCheckout(){


let items=document.getElementById("checkout-items");

let total=document.getElementById("checkout-total");


if(!items){

return;

}


let sum=0;


items.innerHTML="";


cart.forEach(product=>{


sum+=product.price;


items.innerHTML += `

<p>
${product.name} - ₹${product.price}
</p>

`;

});


total.innerHTML=sum;


}


loadCheckout();

displayCartPage();

function registerUser(){


let newUser = {

name: document.getElementById("username").value,

email: document.getElementById("email").value,

password: document.getElementById("password").value

};



let users = JSON.parse(
localStorage.getItem("users")
) || [];



// Check duplicate email

let existingUser = users.find(
(user)=> user.email === newUser.email
);



if(existingUser){

alert(
"This email is already registered. Please login."
);

window.location.href="login.html";

return;

}



// Add new user

users.push(newUser);



localStorage.setItem(
"users",
JSON.stringify(users)
);



alert("Registration successful");


window.location.href="login.html";


}

function loginUser() {

    let email = document.getElementById("login-email").value;
    let password = document.getElementById("login-password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(
        user => user.email === email && user.password === password
    );

    if (user) {

        localStorage.setItem("loggedInUser", JSON.stringify(user));

        // TEST
        alert(localStorage.getItem("loggedInUser"));

        alert("Login successful");

        window.location.href = "dashboard.html";

    } else {

        alert("Invalid email or password");

    }
}

function loadDashboard(){


let user = JSON.parse(
localStorage.getItem("loggedInUser")
);



let nameElement = document.getElementById("user-name");


if(nameElement && user){

nameElement.innerHTML = user.name;

}


}



function logoutUser(){


localStorage.removeItem("loggedInUser");


window.location.href="login.html";


}


loadDashboard();

function placeOrder(){


let currentUser = JSON.parse(
localStorage.getItem("loggedInUser")
);



if(!currentUser){

alert("Please login before placing order");

window.location.href="login.html";

return;

}



let orders = JSON.parse(
localStorage.getItem("orders")
) || [];



let newOrder = {


userEmail: currentUser.email,


products: cart,


date: new Date().toLocaleDateString(),


status:"Completed"


};



orders.push(newOrder);



localStorage.setItem(
"orders",
JSON.stringify(orders)
);



// Empty cart after purchase

cart=[];


localStorage.setItem(
"cart",
JSON.stringify(cart)
);



window.location.href="success.html";


}

function toggleMenu(){

let menu =
document.getElementById("navLinks");


menu.classList.toggle("active");


}

function goToCheckout() {

    if(cart.length===0){

        alert("Your cart is empty.");

        return;

    }

    window.location.href="checkout.html";

}