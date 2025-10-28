export interface Order {
    id: string,
    orderDate: string,
    customerName: string,
    items: string,
    totalValue: string,    
    orderStatus: 'Criado' | 'Pendente' | 'Processando' | 'Enviado' | 'Entregue' | 'Cancelado'
}