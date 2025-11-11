"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const BasketService_1 = require("../src/services/BasketService");
describe("BasketService", () => {
    let basketService;
    beforeEach(() => {
        basketService = new BasketService_1.BasketService();
    });
    test("calculates total for apples and bananas", () => {
        const total = basketService.calculateTotal(["Apple", "Apple", "Banana"]);
        expect(total).toBe(35 * 2 + 20);
    });
    test("applies buy one get one free for melons", () => {
        const total = basketService.calculateTotal(["Melon", "Melon", "Melon"]);
        expect(total).toBe(100); // Pay for 2
    });
    test("applies 3 for 2 offer for limes", () => {
        const total = basketService.calculateTotal(["Lime", "Lime", "Lime", "Lime"]);
        expect(total).toBe(45); // 3-for-2 + 1 extra
    });
    test("mix of items with offers", () => {
        const total = basketService.calculateTotal(["Apple", "Melon", "Melon", "Lime", "Lime", "Lime"]);
        expect(total).toBe(35 + 50 + 30); // 35 + (BOGOF Melons) + (3 for 2 Limes)
    });
    test("throws error for unknown item", () => {
        expect(() => basketService.calculateTotal(["Orange"])).toThrow("Unknown item: Orange");
    });
});
//# sourceMappingURL=BasketService.test.js.map