export interface Item {
  name: string;
  price: number; // in cents or smallest unit
  quantity: number;
}

export interface Customer {
  name: string;
  address: string;
  phone: string;
  email: string;
}

export interface Order {
  id: string;
  date: number; // Timestamp
  items: Item[];
  subtotal: number;
  tax: number;
  total: number;
  customer: Customer;
  customFields: Array<{ key: string; value: string; }>;
  notes: string;
  loyaltyPoints?: number;
}
