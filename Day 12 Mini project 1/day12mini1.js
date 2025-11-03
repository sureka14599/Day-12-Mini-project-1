  let products = [
  { id: 1, name: "Pen", category: "Stationery", quantity: 50, price: 10 },
  { id: 2, name: "Book", category: "Stationery", quantity: 30, price: 100 },
  { id: 3, name: "Bag", category: "Accessories", quantity: 10, price: 500 }
];

 function checkStock(value) {
  let p = products.find(x => x.id === value || x.name === value);
  if (p) console.log(`${p.name}: ${p.quantity} in stock`);
  else console.log("Product not found");
 }

 function updateStock(id, amount) {
  let p = products.find(x => x.id === id);
  if (p) p.quantity += amount;
 }

 function totalValue() {
  return products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
 }

 console.log("All Products:", products);
 checkStock("Pen");
 updateStock(1, -10); 
 checkStock(1);
 console.log("Total Inventory Value:", totalValue());