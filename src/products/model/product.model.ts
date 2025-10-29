import { Category } from "../../app/enums/category.enum";

export interface Product  {
    id: string,
    name: string,
    price: string,
    image: string,
    status: boolean,
    category: Category,
    stock: number,
    isFeatured: boolean,
}
