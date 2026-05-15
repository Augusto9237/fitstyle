"use client";

import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0 bg-[#0a0a0a]">
      {/* Left Section: Hero Featured */}
      <section className="flex-1 relative overflow-hidden group min-h-[60vh] lg:min-h-0 flex">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent z-10 w-1/2"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10 lg:hidden"></div>
        
        {/* Background */}
        <div className="absolute inset-0 bg-zinc-900 overflow-hidden">
          <div className="w-full h-full opacity-30 flex items-center justify-center relative">
            <span className="text-zinc-800 text-7xl md:text-[12rem] font-black italic transform -rotate-12 select-none whitespace-nowrap absolute">PERFORMANCE</span>
            <Image 
              src="https://picsum.photos/seed/hero/1600/900"
              alt="Hero Background"
              fill
              className="object-cover mix-blend-overlay opacity-60 ml-20"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        
        <div className="relative z-20 flex flex-col justify-center px-8 lg:px-16 w-full lg:w-3/4">
          <span className="text-[#ccff00] font-black text-xs md:text-sm tracking-[0.3em] uppercase mb-4">Coleção Cyber-Flex 2024</span>
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black text-white leading-[0.9] italic uppercase mb-6 drop-shadow-2xl">
            Redefina Seus<br />Limites.
          </h1>
          <p className="text-zinc-400 max-w-md text-base md:text-lg leading-relaxed mb-8 font-medium">
            Tecnologia Dry-Fit Pro de última geração. Compressão anatômica que melhora a circulação e reduz a fadiga muscular.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/produtos" className="bg-white text-black px-10 py-4 font-black uppercase tracking-tighter hover:bg-[#ccff00] transition-colors text-center">
              Comprar Agora
            </Link>
            <Link href="/produtos" className="border border-zinc-700 bg-black/20 backdrop-blur-sm px-10 py-4 font-bold uppercase tracking-tighter hover:bg-zinc-800 hover:text-white text-zinc-300 transition-colors text-center">
              Saiba Mais
            </Link>
          </div>
        </div>
      </section>

      {/* Right Section: Dashboard Sidebar */}
      <aside className="w-full lg:w-[380px] border-l border-zinc-800 flex flex-col bg-[#0a0a0a] shrink-0">
        {/* Recent Orders Section */}
        <div className="p-8 border-b border-zinc-800">
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-6">Seu Último Pedido</h3>
          <div className="bg-zinc-900/50 p-5 rounded-xl border border-zinc-800">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-sm font-bold text-white">Pedido #9921</div>
                <div className="text-[10px] text-zinc-500 font-medium mt-1">12 Jan, 2024 &bull; 2 itens</div>
              </div>
              <span className="px-2 py-1 bg-orange-500/10 text-orange-400 text-[10px] font-bold rounded uppercase tracking-wider">Em Trânsito</span>
            </div>
            <div className="flex -space-x-3 mb-5">
              <div className="w-12 h-12 rounded-lg bg-zinc-800 border-2 border-[#0a0a0a] relative overflow-hidden">
                 <Image src="https://picsum.photos/seed/p1/200/200" alt="Item 1" fill className="object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="w-12 h-12 rounded-lg bg-zinc-700 border-2 border-[#0a0a0a] relative overflow-hidden z-10">
                 <Image src="https://picsum.photos/seed/p4/200/200" alt="Item 2" fill className="object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
            <Link href="/pedidos" className="block text-center w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold rounded transition-colors uppercase tracking-tighter">
              Rastrear Entrega
            </Link>
          </div>
        </div>

        {/* Quick Recommended */}
        <div className="p-8 flex-1">
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-6">Recomendado Para Você</h3>
          <div className="space-y-5">
            <div className="flex gap-4 items-center group cursor-pointer">
              <div className="w-16 h-16 bg-zinc-900 rounded-lg shrink-0 relative overflow-hidden border border-zinc-800 group-hover:border-[#ccff00] transition-colors">
                <Image src="https://picsum.photos/seed/p1/200/200" alt="Legging" fill className="object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-[#ccff00] transition-colors">Tech Legging 2.0</div>
                <div className="text-xs text-[#ccff00] font-medium mt-1">R$ 289,90</div>
              </div>
            </div>
            <div className="flex gap-4 items-center group cursor-pointer">
              <div className="w-16 h-16 bg-zinc-900 rounded-lg shrink-0 relative overflow-hidden border border-zinc-800 group-hover:border-[#ccff00] transition-colors">
                <Image src="https://picsum.photos/seed/p2/200/200" alt="Tank" fill className="object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-[#ccff00] transition-colors">Alpha Tank Top</div>
                <div className="text-xs text-[#ccff00] font-medium mt-1">R$ 124,00</div>
              </div>
            </div>
            <div className="flex gap-4 items-center group cursor-pointer">
              <div className="w-16 h-16 bg-zinc-900 rounded-lg shrink-0 relative overflow-hidden border border-zinc-800 group-hover:border-[#ccff00] transition-colors">
                <Image src="https://picsum.photos/seed/p3/200/200" alt="Socks" fill className="object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-[#ccff00] transition-colors">Grip Training Socks</div>
                <div className="text-xs text-[#ccff00] font-medium mt-1">R$ 59,90</div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Status Info */}
        <div className="p-8 bg-zinc-900/30 border-t border-zinc-800 mt-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] font-bold text-zinc-400 tracking-widest">GATEWAY SEGURO</span>
            </div>
            <div className="flex gap-2 opacity-30 grayscale">
               <div className="w-8 h-5 bg-white rounded-sm"></div>
               <div className="w-8 h-5 bg-white rounded-sm"></div>
               <div className="w-8 h-5 bg-white rounded-sm"></div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
