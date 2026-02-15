import { PdfViewer } from '@/components/PdfViewer';

export default function BoePage({ params }: { params: { id: string } }) {
  // En una app real, obtendríamos la boe_url de Supabase según el ID
  const mockBoeUrl = "https://www.boe.es/buscar/pdf/2003/BOE-A-2003-23186-consolidado.pdf";

  return (
    <div className="animate-in fade-in duration-500">
      <PdfViewer url={mockBoeUrl} temaId={params.id} />
    </div>
  );
}
