export interface CartItem {
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
}


export interface OrderItem  {
  name: string;
  quantity: number;
  price: number;
};

export interface Order  {
  sessionId: string;
  email: string;
  amountTotal: number;
  items: OrderItem[];
  createdAt: Date;
};


export interface PaymentItem  {
  description: string;
  quantity: number;
  amount_total: number;
};

export interface PaymentDetails {
  id: string;
  customer_email: string;
  amount_total: number;
  items: PaymentItem[];

};


