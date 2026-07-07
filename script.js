let cart=0;

function addCart(){

cart++;

document.getElementById("cart-count").innerHTML=cart;

alert("Item Added to Cart");
}

const search=document.getElementById("search");

search.addEventListener("keyup",function(){

let value=search.value.toLowerCase();

let cards=document.querySelectorAll(".card");

cards.forEach(card=>{

let title=card.querySelector("h3").innerHTML.toLowerCase();

if(title.indexOf(value)>-1)
card.style.display="block";
else
card.style.display="none";

});

});