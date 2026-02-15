'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Video, ClipboardList, MessageSquare, ArrowLeft } from 'lucide-react';

export default function TemaLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { id: string };
}) {
  const pathname = usePathname();
  const id = params.id;

  const tabs = [
    { name: 'BOE', href: `/tema/${id}/boe`, icon: FileText, color: 'text-boe' },
    { name: 'Vídeos', href: `/tema/${id}/videos`, icon: Video, color: 'text-video' },
    { name: 'Tests', href: `/tema/${id}/tests`, icon: ClipboardList, color: 'text-test' },
    { name: 'IA Chat', href: `/tema/${id}/ia`, icon: MessageSquare, color: 'text-ia' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/temas" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-primary">Tema {id}: La Deuda Tributaria</h1>
          <p className="text-sm text-gray-500">Agencia Tributaria · Técnico de Hacienda</p>
        </div>
      </div>

      <nav className="flex border-b border-gray-200">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all border-b-2 -mb-px ${
                isActive 
                  ? `border-accent text-accent bg-accent/5` 
                  : 'border-transparent text-gray-500 hover:text-primary hover:border-gray-300'
              }`}
            >
              <tab.icon size={18} className={isActive ? tab.color : 'text-gray-400'} />
              {tab.name}
            </Link>
          );
        })}
      </nav>

      <div className="py-4">
        {children}
      </div>
    </div>
  );
}
