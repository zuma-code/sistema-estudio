import { IaChat } from '@/components/IaChat';

export default function IaPage({ params }: { params: { id: string } }) {
  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <IaChat temaId={params.id} />
    </div>
  );
}
