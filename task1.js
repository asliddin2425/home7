drinks = [
  {name: "lemonade", price: 50},
  {name: "lime", price: 10}
]
function sortDrinkByPrice(drinks) {
  drinks.sort((a, b) => a.price - b.price);
  return drinks;
}
function getDrinkByName(drinks, name) {
  return drinks.find(drink => drink.name === name);
}
console.log(sortDrinkByPrice(drinks));
console.log(getDrinkByName(drinks, "lime"));



