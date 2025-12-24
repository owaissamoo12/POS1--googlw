
import React, { useState } from 'react';
import { MenuItem, Category, Table, OrderItem, OrderType, TableStatus, PaymentMethod } from '../types';

interface POSViewProps {
  menu: MenuItem[];
  categories: Category[];
  tables: Table[];
  activeTableId: string | null;
  orderType: OrderType;
  currentItems: OrderItem[];
  totals: { subtotal: number; tax: number; discount: number; total: number };
  onAddItem: (item: MenuItem) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onClear: () => void;
  onSelectTable: (id: string) => void;
  onSetOrderType: (type: OrderType) => void;
  onPay: (method: PaymentMethod) => void;
  onHold: () => void;
}

const POSView: React.FC<POSViewProps> = ({ 
  menu, categories, tables, activeTableId, orderType, 
  currentItems, totals, onAddItem, onUpdateQty, onClear, 
  onSelectTable, onSetOrderType, onPay, onHold 
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(categories[0]?.id || '');

  const filteredMenu = menu.filter(item => item.categoryId === selectedCategoryId && item.available);

  return (
    <div className="h-full grid grid-cols-12 gap-0 overflow-hidden">
      
      {/* LEFT: Menu Section */}
      <section className="col-span-4 border-r bg-white flex flex-col h-full">
        {/* Categories Bar */}
        <div className="p-3 bg-slate-50 flex gap-2 overflow-x-auto border-b">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategoryId(cat.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${selectedCategoryId === cat.id ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
        
        {/* Items Grid */}
        <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 gap-3 content-start">
          {filteredMenu.map(item => (
            <button
              key={item.id}
              onClick={() => onAddItem(item)}
              className="group p-4 bg-white border border-slate-200 rounded-xl text-left hover:border-indigo-500 hover:shadow-md transition-all active:scale-95"
            >
              <div className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{item.name}</div>
              <div className="text-lg font-black text-slate-900 mt-1">${item.price.toFixed(2)}</div>
            </button>
          ))}
          {filteredMenu.length === 0 && (
            <div className="col-span-2 text-center py-12 text-slate-400">
              No items in this category.
            </div>
          )}
        </div>
      </section>

      {/* CENTER: Order Section */}
      <section className="col-span-4 border-r bg-slate-50 flex flex-col h-full">
        {/* Order Header */}
        <div className="p-4 border-b bg-white flex justify-between items-center">
          <div>
            <h2 className="font-bold text-slate-800">Current Order</h2>
            <div className="text-xs text-slate-500 flex items-center gap-2">
              <span className="bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-bold">{orderType}</span>
              {activeTableId && (
                <span className="bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-bold">
                  {tables.find(t => t.id === activeTableId)?.name}
                </span>
              )}
            </div>
          </div>
          <button 
            onClick={onClear}
            className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
            title="Clear Order"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
        </div>

        {/* Order Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {currentItems.length > 0 ? (
            currentItems.map(item => (
              <div key={item.id} className="bg-white p-3 rounded-lg shadow-sm border border-slate-100 flex items-center justify-between">
                <div className="flex-1 min-w-0 pr-4">
                  <div className="font-semibold text-slate-800 truncate">{item.name}</div>
                  <div className="text-xs text-slate-500">${item.price.toFixed(2)} each</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border rounded-lg bg-slate-50">
                    <button 
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="p-1 px-2 text-slate-500 hover:text-indigo-600"
                    >-</button>
                    <span className="w-8 text-center font-bold text-slate-800">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="p-1 px-2 text-slate-500 hover:text-indigo-600"
                    >+</button>
                  </div>
                  <div className="w-16 text-right font-bold text-slate-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-300 opacity-50 space-y-2">
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              <p className="font-medium text-lg">Order is empty</p>
              <p className="text-sm">Select items from the menu to start</p>
            </div>
          )}
        </div>

        {/* Totals Section */}
        <div className="bg-white border-t p-4 space-y-2">
          <div className="flex justify-between text-sm text-slate-500">
            <span>Subtotal</span>
            <span>${totals.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-slate-500">
            <span>Tax (10%)</span>
            <span>${totals.tax.toFixed(2)}</span>
          </div>
          {totals.discount > 0 && (
            <div className="flex justify-between text-sm text-emerald-600">
              <span>Discount</span>
              <span>-${totals.discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-xl font-black text-slate-900 pt-2 border-t">
            <span>Total</span>
            <span>${totals.total.toFixed(2)}</span>
          </div>
        </div>
      </section>

      {/* RIGHT: Table & Payment Section */}
      <section className="col-span-4 bg-white flex flex-col h-full border-l">
        <div className="p-4 border-b">
          <h2 className="font-bold text-slate-800 mb-4">Service Details</h2>
          <div className="flex gap-2 p-1 bg-slate-100 rounded-lg mb-4">
            <button
              onClick={() => onSetOrderType(OrderType.DINE_IN)}
              className={`flex-1 py-2 rounded-md text-sm font-bold transition ${orderType === OrderType.DINE_IN ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}
            >
              Dine-in
            </button>
            <button
              onClick={() => {
                onSetOrderType(OrderType.TAKEAWAY);
                onHold(); // Clear table association
              }}
              className={`flex-1 py-2 rounded-md text-sm font-bold transition ${orderType === OrderType.TAKEAWAY ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}
            >
              Takeaway
            </button>
          </div>

          {orderType === OrderType.DINE_IN && (
            <div className="grid grid-cols-4 gap-2 h-40 overflow-y-auto pr-1">
              {tables.map(table => (
                <button
                  key={table.id}
                  onClick={() => onSelectTable(table.id)}
                  className={`relative p-2 rounded-lg border flex flex-col items-center justify-center transition ${
                    activeTableId === table.id 
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                    : table.status === TableStatus.OCCUPIED 
                      ? 'border-red-200 bg-red-50 text-red-700' 
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span className="text-xs font-bold uppercase">{table.name}</span>
                  <div className={`mt-1 w-2 h-2 rounded-full ${table.status === TableStatus.AVAILABLE ? 'bg-green-400' : 'bg-red-400'}`}></div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 p-4 bg-slate-50">
          <h2 className="font-bold text-slate-800 mb-4">Payment Methods</h2>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button 
              onClick={() => onPay(PaymentMethod.CASH)}
              className="group p-6 bg-white border-2 border-slate-200 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-indigo-500 transition-all active:scale-95"
              disabled={currentItems.length === 0}
            >
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <span className="font-bold text-slate-700 group-hover:text-slate-900">Cash</span>
            </button>
            <button 
              onClick={() => onPay(PaymentMethod.CARD)}
              className="group p-6 bg-white border-2 border-slate-200 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-indigo-500 transition-all active:scale-95"
              disabled={currentItems.length === 0}
            >
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
              </div>
              <span className="font-bold text-slate-700 group-hover:text-slate-900">Card</span>
            </button>
          </div>

          <div className="space-y-3">
            <button 
              onClick={onHold}
              disabled={!activeTableId || currentItems.length === 0}
              className="w-full py-4 bg-amber-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-amber-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>
              Hold / Park Order
            </button>
            
            <div className="text-center text-xs text-slate-400 mt-4">
              Tip: Press <kbd className="bg-slate-200 px-1 rounded">Enter</kbd> to quickly process Cash payment.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default POSView;
