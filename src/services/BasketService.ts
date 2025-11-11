import { Item, OfferType } from "../models/Items";

export class BasketService {
  private catalog: Record<string, Item> = {
    Apple: { name: "Apple", price: 35 },
    Banana: { name: "Banana", price: 20 },
    Melon: { name: "Melon", price: 50, offer: OfferType.BUY_ONE_GET_ONE_FREE },
    Lime: { name: "Lime", price: 15, offer: OfferType.THREE_FOR_TWO },
  };

  public calculateTotal(items: string[]): number {
    const itemCounts: Record<string, number> = {};

    // Count each item
    for (const item of items) {
      if (!this.catalog[item]) {
        throw new Error(`Unknown item: ${item}`);
      }
      itemCounts[item] = (itemCounts[item] || 0) + 1;
    }

    // Calculate total cost
    let total = 0;
    for (const [itemName, count] of Object.entries(itemCounts)) {
      const item = this.catalog[itemName];
      if (!item) {
        throw new Error(`Unknown item: ${itemName}`);
      }
      const { price, offer } = item;

      switch (offer) {
        case OfferType.BUY_ONE_GET_ONE_FREE:
          total += Math.ceil(count / 2) * price;
          break;
        case OfferType.THREE_FOR_TWO:
          total += (Math.floor(count / 3) * 2 + (count % 3)) * price;
          break;
        default:
          total += count * price;
      }
    }

    return total;
  }
}
