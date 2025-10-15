export interface Order {
    id: string,
    orderDate: string,
    customerName: string,
    items: string,
    totalValue: string,    
    orderStatus: 'Pendente' | 'Processando' | 'Enviado' | 'Entregue' | 'Cancelado'
}