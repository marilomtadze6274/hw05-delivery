// delivery.js - Delivery Fee Calculator
// Rules:
// Members get free delivery.
// Orders of 50 GEL or more get free delivery.
// Otherwise: 3 GEL + 0.5 GEL per kilometer.
// DATA
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;
// CALCULATION
const deliveryCost = 3 + distanceKm * 0.5;
// DECISION
let deliveryFee;
if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
} else {
    deliveryFee = deliveryCost;
}
// RESULT
const finalTotal = orderTotal + deliveryFee;
console.log("Order total: " + orderTotal + " GEL");
console.log("Delivery fee: " + deliveryFee + " GEL");
console.log("Final total: " + finalTotal + " GEL");
