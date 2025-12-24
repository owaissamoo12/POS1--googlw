
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Order, MenuItem, Category, Table, TableStatus, OrderType, 
  OrderItem, PaymentMethod, DailySummary 
} from './types';
import { INITIAL_MENU, INITIAL_CATEGORIES, INITIAL_TABLES, TAX_RATE } from './constants';
import POSView from './components/POSView';
import AdminView from './components/AdminView';
import Receipt from './components/Receipt';

const App: React.FC = () => {
  // Persistence states
  const [menu, setMenu] = useState<MenuItem[]>(INITIAL_MENU);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [tables, setTables] = useState<Table[]>(INITIAL_TABLES);
  const [pastOrders, setPastOrders] = useState<Order[]>([]);
  
  // UI states
  const [view, setView] = useState<'pos' | 'admin'>('pos');
  const [role, setRole] = useState<'admin' | 'cashier'>('cashier');
  const [activeTableId, setActiveTableId] = useState<string | null>(null);
  const [orderType, setOrderType] = useState<OrderType>(OrderType.DINE_IN);
  const [currentItems, setCurrentItems] = useState<OrderItem[]>([]);
  const [showReceipt, setShowReceipt] = useState<Order | null>(null);

  // Derived Values
  const subtotal = useMemo(() => 
    currentItems.reduce((acc, item) => acc + (item.price * item.quantity), 0), 
  [currentItems]);
  
  const tax = subtotal * TAX_RATE;
  const discount = 0; // Simple implementation
  const total = subtotal + tax - discount;

  // Actions
  const addItemToOrder = (item: MenuItem) => {
    setCurrentItems(prev => {
      const existing = prev.find(i => i.menuItemId === item.id);
      if (existing) {
        return prev.map(i => i.menuItemId === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { id: Date.now().toString(), menuItemId: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCurrentItems(prev => prev.map(i => 
      i.id === itemId ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i
    ).filter(i => i.quantity > 0));
  };

  const clearOrder = () => {
    setCurrentItems([]);
    setActiveTableId(null);
  };

  const selectTable = (tableId: string) => {
    const table = tables.find(t => t.id === tableId);
    if (table?.status === TableStatus.OCCUPIED) {
      // Logic to load existing order for that table could go here
      // For this simplified version, we just let them add to it
      setActiveTableId(tableId);
      setOrderType(OrderType.DINE_IN);
    } else {
      setActiveTableId(tableId);
      setOrderType(OrderType.DINE_IN);
    }
  };

  const completePayment = (method: PaymentMethod) => {
    if (currentItems.length === 0) return;

    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      tableId: activeTableId || undefined,
      items: [...currentItems],
      type: orderType,
      subtotal,
      tax,
      discount,
      total,
      status: 'paid',
      paymentMethod: method,
      timestamp: Date.now()
    };

    setPastOrders(prev => [...prev, newOrder]);
    
    // Update table status if dine-in
    if (activeTableId) {
      setTables(prev => prev.map(t => t.id === activeTableId ? { ...t, status: TableStatus.AVAILABLE } : t));
    }

    setShowReceipt(newOrder);
    clearOrder();
  };

  const holdOrder = () => {
    if (currentItems.length === 0 || !activeTableId) return;
    setTables(prev => prev.map(t => t.id === activeTableId ? { ...t, status: TableStatus.OCCUPIED } : t));
    clearOrder();
  };

  const resetDaily = () => {
    if (role === 'admin') {
      setPastOrders([]);
      setTables(INITIAL_TABLES);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b px-6 py-3 flex justify-between items-center sticky top-0 z-40 no-print">
        <div className="flex items-center gap-6">
          <h1 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            CafeConnect POS
          </h1>
          <nav className="flex gap-1 bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setView('pos')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${view === 'pos' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              POS
            </button>
            <button 
              onClick={() => setView('admin')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${view === 'admin' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Admin Panel
            </button>
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-slate-600 font-medium capitalize">{role}</span>
          </div>
          <button 
            onClick={() => setRole(role === 'admin' ? 'cashier' : 'admin')}
            className="text-xs text-slate-400 hover:text-slate-600 underline"
          >
            Switch to {role === 'admin' ? 'Cashier' : 'Admin'}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden no-print">
        {view === 'pos' ? (
          <POSView 
            menu={menu}
            categories={categories}
            tables={tables}
            activeTableId={activeTableId}
            orderType={orderType}
            currentItems={currentItems}
            totals={{ subtotal, tax, discount, total }}
            onAddItem={addItemToOrder}
            onUpdateQty={updateQuantity}
            onClear={clearOrder}
            onSelectTable={selectTable}
            onSetOrderType={setOrderType}
            onPay={completePayment}
            onHold={holdOrder}
          />
        ) : (
          <AdminView 
            role={role}
            menu={menu}
            setMenu={setMenu}
            categories={categories}
            setCategories={setCategories}
            tables={tables}
            setTables={setTables}
            pastOrders={pastOrders}
            onResetDaily={resetDaily}
          />
        )}
      </main>

      {/* Receipt Modal */}
      {showReceipt && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full overflow-hidden">
            <div className="p-6">
              <Receipt order={showReceipt} />
            </div>
            <div className="bg-slate-50 p-4 border-t flex gap-3">
              <button 
                onClick={() => window.print()} 
                className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700"
              >
                Print
              </button>
              <button 
                onClick={() => setShowReceipt(null)} 
                className="flex-1 bg-slate-200 text-slate-700 py-2 rounded-lg font-medium hover:bg-slate-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
