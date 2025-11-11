"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const BasketService_1 = require("./services/BasketService");
const basketService = new BasketService_1.BasketService();
const items = ["Apple", "Apple", "Banana", "Melon", "Melon", "Melon", "Lime", "Lime", "Lime", "Lime"];
const total = basketService.calculateTotal(items);
console.log(`Total cost: £${(total / 100).toFixed(2)}`);
//# sourceMappingURL=index.js.map