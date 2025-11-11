import { BasketService } from "./services/BasketService";

const basketService = new BasketService();

const items = ["Apple", "Apple", "Banana", "Melon", "Melon", "Melon", "Lime", "Lime", "Lime", "Lime"];
const total = basketService.calculateTotal(items);

console.log(`Total cost: £${(total / 100).toFixed(2)}`);
