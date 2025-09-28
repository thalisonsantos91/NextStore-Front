export interface Order {
    id: string,
    orderDate: string,
    customerName: string,
    items: number,
    totalValue: string,    
    orderStatus: 'Pendente' | 'Processando' | 'Enviado' | 'Entregue' | 'Cancelado'
}