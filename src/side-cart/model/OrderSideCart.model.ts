import { Items } from "../../orders/model/items.model";

export interface OrderSideCart {
    customerId: string,
    items: Items[]
}