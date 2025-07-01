import React, { createContext, useContext, useState, ReactNode } from "react";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  shipping: {
    name: string;
    price: number;
  };
  customerInfo: {
    phone: ReactNode;
    firstName: string;
    lastName: string;
    email: string;
    address: string;
  };
}

interface OrderContextType {
  orders: Order[];
  addOrder: (newOrder: Omit<Order, 'id' | 'date'>) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  const addOrder = (newOrder: Omit<Order, 'id' | 'date'>) => {
    const order: Order = {
      ...newOrder,
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
    };
    setOrders(prev => [...prev, order]);
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};