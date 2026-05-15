"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/store/useCart";
import { Search, User as UserIcon, ShoppingBag, LogOut, Package } from "lucide-react";
import { MOCK_PRODUCTS } from "@/lib/data";

export function Navbar() {
  const { user, signIn, signOut } = useAuth();
  const { items } = useCart();
  const totalItems = items.reduce((acc, i) => acc + i.quantity, 0);

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const searchResults = MOCK_PRODUCTS.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5); // Limit to 5 results

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="flex items-center justify-between px-8 py-6 border-b border-zinc-800 bg-[#0d0d0d] sticky top-0 z-50 shrink-0">
      <div className="flex items-center gap-12">
        <Link href="/" className="text-2xl font-black tracking-tighter text-[#ccff00]">
          VELOCITY™
        </Link>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-zinc-400 uppercase">
          <Link href="/produtos" className="text-white hover:text-[#ccff00] transition-colors">Shop</Link>
          <Link href="/produtos?categoria=novidades" className="hover:text-[#ccff00] transition-colors">Novidades</Link>
          <Link href="/produtos?categoria=acessorios" className="hover:text-[#ccff00] transition-colors">Acessórios</Link>
          <Link href="/produtos?categoria=performance" className="hover:text-[#ccff00] transition-colors">Performance</Link>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="hidden lg:block relative" ref={searchRef}>
          <input 
            type="text" 
            placeholder="Buscar..." 
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsSearchOpen(true);
            }}
            onFocus={() => setIsSearchOpen(true)}
            className="bg-zinc-900 border border-zinc-800 rounded-full px-4 py-2 text-sm w-64 focus:outline-none focus:border-[#ccff00] text-white placeholder-zinc-500"
          />
          <Search className="absolute right-3 top-2.5 w-4 h-4 text-zinc-500 pointer-events-none" />
          
          {/* Search Dropdown */}
          {isSearchOpen && searchQuery.length > 0 && (
            <div className="absolute top-full mt-2 w-[320px] right-0 bg-[#121212] border border-zinc-800 rounded-xl shadow-2xl overflow-hidden py-2 z-50">
              {searchResults.length > 0 ? (
                <div className="flex flex-col">
                  <div className="px-4 py-2 border-b border-zinc-800/50">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                      Resultados
                    </span>
                  </div>
                  {searchResults.map(product => (
                    <Link 
                      href="/produtos" 
                      key={product.id}
                      onClick={() => setIsSearchOpen(false)}
                      className="flex items-center px-4 py-3 hover:bg-zinc-800/50 transition-colors gap-3 group"
                    >
                      <div className="relative w-10 h-10 rounded bg-zinc-900 overflow-hidden shrink-0 border border-zinc-800 group-hover:border-zinc-700">
                        <Image 
                          src={product.imageUrl} 
                          alt={product.name} 
                          fill 
                          className="object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex flex-col overflow-hidden">
                        <span className="text-sm font-bold text-white truncate group-hover:text-[#ccff00] transition-colors">
                          {product.name}
                        </span>
                        <span className="text-xs text-zinc-400">
                          R$ {product.price.toFixed(2)}
                        </span>
                      </div>
                    </Link>
                  ))}
                  <Link 
                    href="/produtos"
                    onClick={() => setIsSearchOpen(false)}
                    className="mt-2 text-center text-xs font-bold text-[#ccff00] py-3 hover:bg-zinc-800/30 transition-colors border-t border-zinc-800/50"
                  >
                    Ver todos os produtos
                  </Link>
                </div>
              ) : (
                <div className="p-6 text-center">
                  <span className="text-zinc-500 text-sm block mb-1">Nenhum produto encontrado para</span>
                  <span className="text-white font-bold max-w-full overflow-hidden text-ellipsis">&quot;{searchQuery}&quot;</span>
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <div className="hidden sm:flex flex-col items-end mr-2">
                <span className="text-xs text-zinc-500 font-bold uppercase truncate max-w-[120px]">Olá, {user.displayName?.split(' ')[0]}</span>
                <span className="text-[10px] text-[#ccff00] font-medium tracking-widest">CLIENTE ELITE</span>
              </div>
              <Link href="/pedidos" className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white transition-colors" title="Meus Pedidos">
                <Package className="w-5 h-5" />
              </Link>
              <button onClick={signOut} className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white transition-colors" title="Sair">
                <LogOut className="w-5 h-5" />
              </button>
            </>
          ) : (
             <button onClick={signIn} className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white transition-colors" title="Login">
               <UserIcon className="w-5 h-5" />
             </button>
          )}

          <Link href="/carrinho" className="relative p-2.5 bg-[#ccff00] rounded-full text-black hover:bg-white transition-colors group">
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-white group-hover:bg-[#0a0a0a] group-hover:text-white text-black text-[9px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#0a0a0a] group-hover:border-white transition-colors">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
