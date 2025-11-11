export interface Item {
  name: string;
  price: number;
  offer?: OfferType;
}

export enum OfferType {
  BUY_ONE_GET_ONE_FREE,
  THREE_FOR_TWO
}
