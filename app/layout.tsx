import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'VELOCITY™ - Moda Fitness',
  description: 'Performance e Estilo.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="bg-[#0a0a0a] text-zinc-100 font-sans antialiased flex flex-col min-h-screen overflow-x-hidden" suppressHydrationWarning>
        <AuthProvider>
          <Navbar />
          <main className="flex-1 flex flex-col w-full">
            {children}
          </main>
          <footer className="h-24 bg-zinc-900 border-t border-zinc-800 px-8 flex items-center justify-between shrink-0">
            <div className="flex gap-12">
              <div className="flex items-center gap-4">
                <span className="text-3xl font-black text-zinc-800 italic">01</span>
                <div className="h-10 w-[1px] bg-zinc-800"></div>
                <div>
                  <div className="text-xs font-black uppercase text-zinc-500 tracking-widest">Envio Grátis</div>
                  <div className="text-sm font-bold">Acima de R$ 350</div>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-4">
                <span className="text-3xl font-black text-zinc-800 italic">02</span>
                <div className="h-10 w-[1px] bg-zinc-800"></div>
                <div>
                  <div className="text-xs font-black uppercase text-zinc-500 tracking-widest">Devolução</div>
                  <div className="text-sm font-bold">30 dias garantidos</div>
                </div>
              </div>
              <div className="hidden lg:flex items-center gap-4">
                <span className="text-3xl font-black text-zinc-800 italic">03</span>
                <div className="h-10 w-[1px] bg-zinc-800"></div>
                <div>
                  <div className="text-xs font-black uppercase text-zinc-500 tracking-widest">Suporte</div>
                  <div className="text-sm font-bold">24/7 Especialistas</div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold text-zinc-500 tracking-widest hidden sm:inline">NOS SIGA @VELOCITY_OFFICIAL</span>
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-300">IG</div>
                <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-300">YT</div>
              </div>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
