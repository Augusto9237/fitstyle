"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Package, Clock, CheckCircle } from 'lucide-react';
import Link from 'next/link';

interface OrderItem { name: string; price: number; quantity: number; size: string; }
interface Order { id: string; items: OrderItem[]; totalAmount: number; status: string; createdAt: number; }

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setLoading(false); return; }

    // Mock data for display
    setOrders([
      {
        id: "ord_9921ABCD",
        items: [{ name: "Tech Legging 2.0", price: 289.90, quantity: 1, size: "M" }, { name: "Velocity Runner Shorts", price: 179.90, quantity: 1, size: "G" }],
        totalAmount: 469.80,
        status: "shipped",
        createdAt: Date.now() - 86400000 * 3
      }
    ]);
    setLoading(false);
  }, [user, authLoading]);

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'pending': return <span className="inline-flex items-center gap-2 py-1 px-3 bg-zinc-900 border border-zinc-700 text-zinc-300 text-[10px] font-bold rounded uppercase tracking-widest"><Clock className="w-3 h-3 text-yellow-500" /> Processando</span>;
      case 'paid': return <span className="inline-flex items-center gap-2 py-1 px-3 bg-zinc-900 border border-zinc-700 text-zinc-300 text-[10px] font-bold rounded uppercase tracking-widest"><CheckCircle className="w-3 h-3 text-blue-500" /> Aprovado</span>;
      case 'shipped': return <span className="inline-flex items-center gap-2 py-1 px-3 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-bold rounded uppercase tracking-widest"><Package className="w-3 h-3" /> Em Trânsito</span>;
      case 'delivered': return <span className="inline-flex items-center gap-2 py-1 px-3 bg-[#ccff00]/10 border border-[#ccff00]/20 text-[#ccff00] text-[10px] font-bold rounded uppercase tracking-widest"><CheckCircle className="w-3 h-3" /> Entregue</span>;
      case 'cancelled': return <span className="inline-flex items-center gap-2 py-1 px-3 bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-bold rounded uppercase tracking-widest">Cancelado</span>;
      default: return null;
    }
  };

  if (authLoading || loading) return <div className="p-20 text-center text-zinc-500 font-bold tracking-widest uppercase text-xs">Acessando Banco de Dados...</div>;

  if (!user) {
    return (
      <div className="flex-1 bg-[#0a0a0a] flex items-center justify-center py-20 px-4">
        <div className="text-center max-w-md">
           <h2 className="text-3xl font-black text-white italic uppercase mb-4">Acesso Restrito</h2>
           <p className="text-zinc-500 mb-6 font-medium">Faça login para rastrear suas entregas e acessar o histórico de performance.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto px-8 py-16">
        <div className="mb-12 border-b border-zinc-800 pb-8">
          <span className="text-[#ccff00] font-black text-xs tracking-[0.3em] uppercase mb-4 block">Dashboard</span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase italic">Seus Pedidos</h1>
        </div>

        {orders.length === 0 ? (
          <div className="bg-[#0d0d0d] border border-zinc-800 rounded-xl p-16 text-center">
            <Package className="w-16 h-16 text-zinc-800 mx-auto mb-6" />
            <h3 className="text-xl font-black text-white uppercase italic mb-2">Nenhum Pedido</h3>
            <p className="text-zinc-500 mb-8 font-medium">Seu arsenal ainda está vazio. Prepare-se para o próximo nível.</p>
            <Link href="/produtos" className="inline-flex items-center bg-white text-black px-8 py-4 font-black uppercase tracking-tighter hover:bg-[#ccff00] transition-colors">
              Explorar Loja
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map(order => (
              <div key={order.id} className="bg-[#0d0d0d] border border-zinc-800 rounded-xl overflow-hidden shadow-2xl">
                <div className="bg-zinc-900/50 px-8 py-6 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-6">
                  <div>
                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">DATA DO PEDIDO</p>
                    <p className="font-bold text-white text-sm">
                      {new Date(order.createdAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">TOTAL</p>
                    <p className="font-black text-[#ccff00] text-sm">R$ {order.totalAmount.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">STATUS</p>
                    {getStatusBadge(order.status)}
                  </div>
                  <div className="text-right flex-1 min-w-[200px]">
                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Nº DO PEDIDO</p>
                    <p className="font-bold text-white text-sm uppercase">#{order.id.split('_')[1] || order.id}</p>
                  </div>
                </div>
                <div className="p-8">
                  <ul className="divide-y divide-zinc-800/50">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="py-6 flex flex-col sm:flex-row justify-between sm:items-center gap-6">
                        <div className="flex items-center gap-6">
                          <div className="h-20 w-20 bg-zinc-900 border border-zinc-800 rounded flex-shrink-0 flex items-center justify-center text-zinc-700">
                             <Package className="w-8 h-8" />
                          </div>
                          <div>
                            <p className="font-bold text-white text-lg mb-2">{item.name}</p>
                            <p className="text-xs font-bold text-zinc-500 tracking-widest uppercase">TAMANHO: {item.size} &bull; QTD: {item.quantity}</p>
                          </div>
                        </div>
                        <p className="font-bold text-white text-lg whitespace-nowrap">
                          R$ {(item.price * item.quantity).toFixed(2)}
                        </p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t border-zinc-800 flex justify-end">
                     <button className="bg-zinc-800 text-white hover:text-black px-6 py-3 font-bold uppercase tracking-tighter hover:bg-[#ccff00] transition-colors text-xs">
                        Baixar Recibo
                     </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
