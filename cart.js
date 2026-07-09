let cartItems =
JSON.parse(localStorage.getItem("cartItems")) || [];
document.getElementById("orderBtn")
.addEventListener("click", () => {

    if(cartItems.length === 0){
        alert("🛒 Cart is Empty!");
        return;
    }

    let confirmOrder =
    confirm("Do you want to place this order?");

    if(confirmOrder){

        alert("🎉 Order Placed Successfully!");

        cartItems = [];

        localStorage.removeItem("cartItems");

        displayCart();
    }

});

function displayCart(){

    let output = "";
    let total = 0;

    cartItems.forEach((item,index)=>{

        output += `
        <div class="card p-3 mb-3">

            <h5>${item.name}</h5>

            <p>${item.price}</p>

            <button
            class="btn btn-warning"
            onclick="removeItem(${index})">
            Remove
            </button>

        </div>
        `;

        total += parseInt(
            item.price.replace("₹","")
        );
    });

    document.getElementById("cartItems").innerHTML = output;

    document.getElementById("total").innerHTML =
    "Total : ₹" + total;

    localStorage.setItem(
        "cartCount",
        cartItems.length
    );
}

function removeItem(index){

    cartItems.splice(index,1);

    localStorage.setItem(
        "cartItems",
        JSON.stringify(cartItems)
    );

    displayCart();
}

document.getElementById("clearCart")
.addEventListener("click",()=>{

    cartItems = [];

    localStorage.removeItem("cartItems");

    localStorage.setItem("cartCount",0);

    displayCart();

});

displayCart();