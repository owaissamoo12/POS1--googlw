
import React, { useState } from 'react';
import { MenuItem, Category, Table, Order, TableStatus } from '../types';

interface AdminViewProps {
  role: 'admin' | 'cashier';
  menu: MenuItem[];
  setMenu: React.Dispatch<React.SetStateAction<MenuItem[]>>;
  categories: Category[];
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  tables: Table[];
  setTables: React.Dispatch<React.SetStateAction<Table[]>>;
  pastOrders: Order[];
  onResetDaily: () => void;
}

const AdminView: React.FC<AdminViewProps> = ({ 
  role, menu, setMenu, categories, setCategories, 
  tables, setTables, pastOrders, onResetDaily 
}) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'menu' | 'tables'>('summary');

  const summary = pastOrders.reduce((acc, order) => {
    acc.totalSales += order.total;
    acc.orderCount += 1;
    if (order.paymentMethod === 'Cash') acc.cashTotal += order.total;
    if (order.paymentMethod === 'Card') acc.cardTotal += order.total;
    return acc;
  }, { totalSales: 0, orderCount: 0, cashTotal: 0, cardTotal: 0 });

  if (role !== 'admin') {
    return (
      <div className="h-full flex items-center justify-center p-10">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md text-center">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Restricted Access</h2>
          <p className="text-slate-600 mb-6">You must have administrator privileges to access this panel.</p>
          <button className="text-indigo-600 font-bold hover:underline">Request Access</button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-slate-50">
      <div className="bg-white border-b px-8 py-4 flex gap-8">
        <button 
          onClick={() => setActiveTab('summary')}
          className={`pb-2 font-bold text-sm transition-colors border-b-2 ${activeTab === 'summary' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          Daily Summary
        </button>
        <button 
          onClick={() => setActiveTab('menu')}
          className={`pb-2 font-bold text-sm transition-colors border-b-2 ${activeTab === 'menu' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          Menu Manager
        </button>
        <button 
          onClick={() => setActiveTab('tables')}
          className={`pb-2 font-bold text-sm transition-colors border-b-2 ${activeTab === 'tables' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          Floor Plan
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        {activeTab === 'summary' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="text-slate-400 text-sm font-bold uppercase mb-1">Total Sales</div>
                <div className="text-3xl font-black text-slate-900">${summary.totalSales.toFixed(2)}</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="text-slate-400 text-sm font-bold uppercase mb-1">Total Orders</div>
                <div className="text-3xl font-black text-slate-900">{summary.orderCount}</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="text-slate-400 text-sm font-bold uppercase mb-1">Cash Payments</div>
                <div className="text-3xl font-black text-emerald-600">${summary.cashTotal.toFixed(2)}</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="text-slate-400 text-sm font-bold uppercase mb-1">Card Payments</div>
                <div className="text-3xl font-black text-blue-600">${summary.cardTotal.toFixed(2)}</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-6 py-4 border-b flex justify-between items-center">
                <h3 className="font-bold text-slate-800">Today's Transactions</h3>
                <button 
                  onClick={onResetDaily}
                  className="text-xs font-bold text-red-500 px-3 py-1.5 border border-red-100 rounded-lg hover:bg-red-50"
                >
                  Reset Daily Sales
                </button>
              </div>
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-400 text-xs font-bold uppercase">
                  <tr>
                    <th className="px-6 py-3">Order ID</th>
                    <th className="px-6 py-3">Time</th>
                    <th className="px-6 py-3">Type</th>
                    <th className="px-6 py-3">Items</th>
                    <th className="px-6 py-3">Total</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {pastOrders.map(order => (
                    <tr key={order.id} className="text-sm">
                      <td className="px-6 py-4 font-mono font-medium text-slate-500">{order.id}</td>
                      <td className="px-6 py-4 text-slate-600">{new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${order.type === 'Dine-in' ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-600'}`}>
                          {order.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{order.items.length} items</td>
                      <td className="px-6 py-4 font-black text-slate-900">${order.total.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className="flex items-center gap-1.5 text-emerald-600 font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          Paid ({order.paymentMethod})
                        </span>
                      </td>
                    </tr>
                  ))}
                  {pastOrders.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">No transactions today yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
             <div className="px-6 py-4 border-b flex justify-between items-center bg-slate-50/50">
                <h3 className="font-bold text-slate-800">Menu Items</h3>
                <button 
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition"
                  onClick={() => {
                    const name = prompt('Enter Item Name');
                    const price = prompt('Enter Item Price');
                    const catId = categories[0].id;
                    if (name && price) {
                      setMenu([...menu, { id: `m${Date.now()}`, name, price: parseFloat(price), categoryId: catId, available: true }]);
                    }
                  }}
                >
                  + Add New Item
                </button>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {menu.map(item => (
                    <div key={item.id} className="p-4 border border-slate-200 rounded-xl flex justify-between items-center group">
                      <div>
                        <div className="font-bold text-slate-800">{item.name}</div>
                        <div className="text-slate-500 text-sm">${item.price.toFixed(2)}</div>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => setMenu(menu.map(m => m.id === item.id ? { ...m, available: !m.available } : m))}
                          className={`p-1.5 rounded-lg ${item.available ? 'text-green-600 bg-green-50' : 'text-slate-400 bg-slate-100'}`}
                          title={item.available ? 'Active' : 'Inactive'}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </button>
                        <button 
                          onClick={() => setMenu(menu.filter(m => m.id !== item.id))}
                          className="p-1.5 rounded-lg text-red-600 bg-red-50"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
          </div>
        )}

        {activeTab === 'tables' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
             <div className="px-6 py-4 border-b flex justify-between items-center">
                <h3 className="font-bold text-slate-800">Table Configuration</h3>
                <button 
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition"
                  onClick={() => setTables([...tables, { id: `t${Date.now()}`, name: `T${tables.length + 1}`, status: TableStatus.AVAILABLE }])}
                >
                  + Add Table
                </button>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                  {tables.map(table => (
                    <div key={table.id} className="relative p-6 border-2 border-slate-200 rounded-2xl flex flex-col items-center justify-center group hover:border-indigo-200">
                      <span className="font-black text-slate-400 text-xl group-hover:text-indigo-400">{table.name}</span>
                      <button 
                        onClick={() => setTables(tables.filter(t => t.id !== table.id))}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminView;
