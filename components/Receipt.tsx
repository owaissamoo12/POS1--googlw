
import React from 'react';
import { Order } from '../types';

interface ReceiptProps {
  order: Order;
}

const Receipt: React.FC<ReceiptProps> = ({ order }) => {
  return (
    <div className="text-slate-800 font-mono text-sm">
      <div className="text-center mb-4">
        <h1 className="font-bold text-xl uppercase tracking-tighter">CafeConnect</h1>
        <p className="text-xs">123 Espresso Lane, Coffee City</p>
        <p className="text-xs">Phone: (555) 012-3456</p>
      </div>

      <div className="border-t border-dashed my-2 py-2 text-xs flex justify-between uppercase">
        <span>Order: {order.id.split('-')[1]}</span>
        <span>{new Date(order.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</span>
      </div>

      <div className="border-b border-dashed mb-3 pb-2 uppercase text-xs">
        <div className="flex justify-between font-bold">
          <span>Type: {order.type}</span>
          {order.tableId && <span>Table: {order.tableId}</span>}
        </div>
      </div>

      <div className="space-y-2 mb-4">
        {order.items.map(item => (
          <div key={item.id} className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex justify-between">
                <span>{item.quantity}x {item.name}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-dashed pt-3 space-y-1">
        <div className="flex justify-between text-xs">
          <span>Subtotal</span>
          <span>${order.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span>Tax (10%)</span>
          <span>${order.tax.toFixed(2)}</span>
        </div>
        {order.discount > 0 && (
          <div className="flex justify-between text-xs font-bold text-emerald-600">
            <span>Discount</span>
            <span>-${order.discount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between font-black text-lg pt-2">
          <span>Total</span>
          <span>${order.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-dashed text-center">
        <p className="font-bold uppercase mb-1">Payment Method: {order.paymentMethod}</p>
        <p className="text-xs italic">Thank you for your visit!</p>
        <div className="mt-4 opacity-50 text-[8px]">
          [ POS TRANSACTION APPROVED ]
        </div>
      </div>
    </div>
  );
};

export default Receipt;
