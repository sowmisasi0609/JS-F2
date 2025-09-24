
// ---func declaration---
function addToCart(item, price, inStock) {
    console.log("Added Item: " + item + " - Price: " + price);
}
addToCart("Laptop", 60000, true);
addToCart("Mobile", 25000, true);
addToCart("Earbuds", 3000, true);

let cart = ["Laptop", "Mobile", "Earbuds", "Mouse"];
console.log("Before Removing:", cart);

const removeFromCart = (index) => {
    cart.splice(index, 1); 
    console.log("After Removing:", cart);
};
removeFromCart(1); 

const CalculateTotal = function(item1, item2, item3){
    let total = (item1 + item2 + item3);
    console.log("Total : " + total);
}
CalculateTotal(60000, 25000, 3000);

const applyDiscount = (total, discountPercent) => {
    let discountAmount = (total * discountPercent) / 100;
    let finalPrice = total - discountAmount;
    console.log("Total: " + total + " | Discount: " + discountPercent + "% | Final Price: " + finalPrice);
};
applyDiscount(88000, 20);

function temporarydiscount(price, discount){
    let temporarydisc = (price/discount)*100;
    console.log("temporary discount price for mobile : " + temporarydisc) ;
}
temporarydiscount(25000,5);

function block(a,b,c){
    let totalitems = a+b+c;
    if(totalitems > 500){
        const check = "total > 500, add to cart";
        console.log("totalitems : " +check);
    }
    else{
        const check = "total < 500, dont add to cart"
        console.log("totalitems :" +check)
    }
}
block(60000, 25000, 3000);

console.log("battery : " +lowcart);
var lowcart = "battery";

checkout("products");

function checkout(products){
    console.log("Checkout: " + products);
}
let cartitems = [
    { name: "laptop"},
    { name: "mobile"},
    { name: "earbuds"}
];

console.log("list of items : " +cartitems);
cartitems.push("mobilecasecover");
console.log("list of items after push : " +cartitems)

let cartitemstotal = [
    { name: "laptop", price: 50000, inStock: true },
    { name: "mobile", price: 20000, inStock: true},
    { name: "earbuds", price: 3000, inStock: true }
];
let TotalPrice = cartitemstotal.reduce((sum, item) => sum + item.price, 0);
console.log("Total Price: ₹" + TotalPrice);

let hasExpensive = cartitemstotal.some(item => item.price > 40000);
console.log("Contains expensive item (> ₹40000):", hasExpensive);

let allInStock = cartitemstotal.every(item => item.inStock);
console.log("All items in stock:", allInStock);


let tax = cartitemstotal.map(item => item.price * 0.10);
console.log("after tax : " ,tax);

let checkoutSummary = cartitemstotal.map(item => item.name).join(" - ");
console.log("Checkout Summary:", checkoutSummary);



