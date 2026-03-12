async function applyCoupon(){

let price = document.getElementById("price").value;
let code = document.getElementById("coupon").value;

const response = await fetch("http://localhost:5000/apply-coupon",{

method:"POST",
headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
price:price,
code:code
})

});

const data = await response.json();

if(data.success){

document.getElementById("result").innerText =
"Discount: "+data.discount+"% Final Price: "+data.finalPrice;

}
else{

document.getElementById("result").innerText =
"Invalid Coupon";

}

}