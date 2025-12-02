import { Items } from "./items.model";

export interface CustomerModel {
    name: string,
    email: string,
    address: string,
    role: number
}

export interface Order {
    id: string,
    orderDate: string,
    customer: CustomerModel,
    items: Items[],
    totalValue: string,    
    orderStatus: 'Criado' | 'Pendente' | 'Processando' | 'Enviado' | 'Entregue' | 'Cancelado'
}