const products = [
    { name: "A", price: 100, discount: 0.1, quantity: 2 },
    {
        name: "B", price: 200, discount: 0.2, quantity: 1, bulkDiscount: {
            minQuantity: 2, extraDiscount: 0.05
        }
    },
    {
        name: "C", price: 300, discount: 0, quantity: 3, bulkDiscount: {
            minQuantity: 3, extraDiscount: 0.1
        }
    },
]

let totalBeforeDiscount = 0;
let totalAfterDiscount = 0;

const details = products.map(product => {
    const { name, price, discount, quantity, bulkDiscount } = product;
    totalBeforeDiscount= price * quantity;
    let finalPrice = totalBeforeDiscount * (1 - discount);
    if (bulkDiscount && quantity >= bulkDiscount.minQuantity)
        finalPrice *= (1 - bulkDiscount.extraDiscount);
    const roundedFinalPrice = Math.round(finalPrice);
    const subtotal = roundedFinalPrice * quantity;
    totalAfterDiscount += subtotal;
    return {
        name,
        finalPrice: roundedFinalPrice,
        quantity,
        subtotal,
    }
})

console.log("Total Before Discount: ", totalBeforeDiscount);
console.log("Total After Discount: ", totalAfterDiscount);
console.log("Details: ", details);