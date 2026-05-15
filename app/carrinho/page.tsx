"use client";

import { useCart } from '@/store/useCart';
import { useAuth } from '@/contexts/AuthContext';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { items, removeItem, total, clearCart } = useCart();
  const { user, signIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCheckout = async () => {
    if (!user) {
      alert("Faça login para continuar com a compra.");
      signIn();
      return;
    }

    setLoading(true);
    setTimeout(() => {
      clearCart();
      alert("Pedido realizado com sucesso!");
      router.push("/pedidos");
    }, 1500);
  };

  if (items.length === 0) {
    return (
      <div className="flex-1 bg-[#0a0a0a] flex items-center justify-center py-20 px-4">
        <div className="text-center max-w-md">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-zinc-900 border border-zinc-800 mb-8">
            <ShoppingBag className="w-10 h-10 text-zinc-600" />
          </div>
          <h2 className="text-3xl font-black text-white italic uppercase mb-4">Carrinho Vazio</h2>
          <p className="text-zinc-500 mb-10 font-medium">
            Seu equipamento para o próximo treino ainda não foi selecionado.
          </p>
          <Link 
            href="/produtos" 
            className="inline-flex items-center gap-2 bg-white text-black px-10 py-4 font-black uppercase tracking-tighter hover:bg-[#ccff00] transition-colors"
          >
            Explorar Coleção <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="mb-12 border-b border-zinc-800 pb-8">
          <span className="text-[#ccff00] font-black text-xs tracking-[0.3em] uppercase mb-4 block">Checkout</span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase italic">Seu Carrinho</h1>
        </div>
        
        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <ul className="divide-y divide-zinc-800 border-t border-zinc-800">
              {items.map((item) => (
                <li key={`${item.id}-${item.selectedSize}`} className="py-8 flex gap-8">
                  <div className="relative h-32 w-32 flex-shrink-0 overflow-hidden rounded bg-zinc-900 border border-zinc-800">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover opacity-80"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-bold text-lg text-white mb-2">{item.name}</h3>
                        <p className="text-sm text-zinc-500 font-medium">TAMANHO: <span className="text-white">{item.selectedSize}</span></p>
                        <p className="text-sm text-zinc-500 font-medium mt-1">QTD: <span className="text-white">{item.quantity}</span></p>
                      </div>
                      <p className="font-bold text-white text-lg">R$ {(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <div className="flex mt-4 text-sm">
                      <button
                        type="button"
                        onClick={() => removeItem(item.id, item.selectedSize)}
                        className="font-bold text-red-500 hover:text-red-400 flex items-center gap-2 transition-colors uppercase tracking-widest text-xs"
                      >
                        <Trash2 className="w-4 h-4" /> Remover
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 mt-12 lg:mt-0">
            <div className="bg-[#0d0d0d] rounded-xl p-8 border border-zinc-800 sticky top-32">
              <h2 className="text-sm font-black text-zinc-500 uppercase tracking-widest mb-8">Resumo do Pedido</h2>
              <dl className="space-y-6 text-sm">
                <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
                  <dt className="text-zinc-400 font-medium font-bold text-xs uppercase tracking-widest">Subtotal</dt>
                  <dd className="font-bold text-white text-base">R$ {total().toFixed(2)}</dd>
                </div>
                <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
                  <dt className="text-zinc-400 font-medium font-bold text-xs uppercase tracking-widest">Frete Expresso</dt>
                  <dd className="font-black text-[#ccff00] text-base uppercase tracking-tighter">Grátis</dd>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <dt className="text-lg font-black text-white uppercase italic">Total</dt>
                  <dd className="text-2xl font-black text-white">R$ {total().toFixed(2)}</dd>
                </div>
              </dl>
              
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="mt-10 w-full bg-white text-black px-4 py-5 font-black uppercase tracking-tighter hover:bg-[#ccff00] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Processando..." : (user ? "Finalizar Compra" : "Fazer Login Para Comprar")}
              </button>
              <div className="mt-6 flex items-center justify-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-green-500"></div>
                 <span className="text-[10px] font-bold text-zinc-500 tracking-widest">CHECKOUT 100% SEGURO</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
