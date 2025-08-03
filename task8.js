// let inventory = [
//   {
//     id: 1,
//     name: "Apple",
//     price: 0.5,
//     quantity: 200,
//   },
//   {
//     id: 2,
//     name: "Banana",
//     price: 0.3,
//     quantity: 150,
//   },
//   {
//     id: 3,
//     name: "Cherry",
//     price: 0.9,
//     quantity: 50,
//   },
// ];

// 1 Отображение названий продуктов

// inventory.forEach(({ name }) => {
//   console.log(name);
// });

// 2 Обновление инвентаря

// const updateInveentory = (productId, amount) => {
//   const findedProduct = inventory.find((product) => product.id === productId);
//   if (findedProduct) {
//     if (findedProduct.quantity + amount < 0)
//       return "Количество товара меньше, чем вы запрашиваете";
//     findedProduct.quantity += amount;
//     return inventory;
//   } else {
//     return "Product not found";
//   }
// };

// console.log(updateInveentory(1, 201));

// 3.1

// 1 вариант без object.entries
// const findLowStock = (threshold) => {
//   return inventory
//     .map((el) => {
//       if (el.quantity < threshold) return el.name;
//     })
//     .filter((el) => el !== undefined);
// };

// console.log(findLowStock(155));

// 3.2
// let newInventory = {
//   Apple: 200,
//   Banana: 150,
//   Cherry: 50,
// };

// const findLowStock = (threshold) => {
//   return Object.entries(newInventory)
//     .filter(([_, val]) => {
//       return val < threshold;
//     })
//     .map(([key, _]) => key);
// };

// console.log(findLowStock(155));

// 4

// const totalInventoryValue = () => {
//   return inventory
//     .map(({ price, quantity }) => {
//       return price * quantity;
//     })
//     .reduce((acc, curr) => acc + curr);
// };

// console.log(totalInventoryValue());
