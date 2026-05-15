"use client";

import { useState } from 'react';
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { MOCK_PRODUCTS } from '@/lib/data';
import { useCart } from '@/store/useCart';

export default function ProductsPage() {
  const { addItem } = useCart();
  const [selectedSizeMap, setSelectedSizeMap] = useState<Record<string, string>>({});

  const handleSelectSize = (productId: string, size: string) => {
    setSelectedSizeMap(prev => ({ ...prev, [productId]: size }));
  };

  const handleAddToCart = (product: typeof MOCK_PRODUCTS[0]) => {
    const size = selectedSizeMap[product.id];
    if (!size) {
      alert("Selecione um tamanho para continuar.");
      return;
    }
    addItem(product, size);
  };

  return (
    <div className="flex-1 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="mb-16 border-b border-zinc-800 pb-8">
          <span className="text-[#ccff00] font-black text-xs tracking-[0.3em] uppercase mb-4 block">Shop</span>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-white uppercase italic mb-6">Nossa Coleção</h1>
          <p className="text-zinc-400 text-lg max-w-2xl font-medium leading-relaxed">
            Peças desenvolvidas com tecnologia para melhorar o seu desempenho e garantir o máximo conforto e atitude.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {MOCK_PRODUCTS.map(product => {
            const selectedSize = selectedSizeMap[product.id];
            
            return (
              <div key={product.id} className="group flex flex-col bg-[#0d0d0d] rounded-xl overflow-hidden border border-zinc-800 hover:border-zinc-700 transition-colors">
                <div className="relative aspect-[4/5] bg-zinc-900 overflow-hidden">
                  <Image 
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#ccff00] text-black text-[10px] font-black px-2 py-1 uppercase tracking-widest">
                      {product.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-4">
                    <h3 className="font-bold text-white text-lg leading-tight mb-2 group-hover:text-[#ccff00] transition-colors">{product.name}</h3>
                    <p className="font-medium text-zinc-400">R$ {product.price.toFixed(2)}</p>
                  </div>

                  <div className="mt-auto pt-6 border-t border-zinc-800">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {product.sizes.map(size => (
                        <button
                          key={size}
                          onClick={() => handleSelectSize(product.id, size)}
                          className={`w-10 h-10 rounded text-xs font-bold transition-colors border ${
                            selectedSize === size 
                              ? 'bg-white text-black border-white' 
                              : 'bg-transparent text-zinc-400 border-zinc-700 hover:border-zinc-500 hover:text-white'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full flex items-center justify-center gap-2 py-4 bg-zinc-800 text-white rounded font-black text-xs uppercase tracking-widest hover:bg-[#ccff00] hover:text-black transition-colors"
                    >
                      <ShoppingCart className="w-4 h-4" /> Adicionar
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  );
}
