import { VideoPlayer } from '@/components/VideoPlayer';

const mockVideos = [
  { id: 'v1', drive_id: '1_X2t_pW0v1j-yE3BqGvTzK9R8ZpLwM', titulo: 'Introducción a la Deuda Tributaria' },
  { id: 'v2', drive_id: '2_Y3u_qX1w2k-zF4CrHwUaL0S9A qM', titulo: 'Componentes y Cálculo' },
];

export default function VideosPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
      <div className="lg:col-span-2">
        <VideoPlayer driveId={mockVideos[0].drive_id} titulo={mockVideos[0].titulo} />
      </div>
      <div className="space-y-4">
        <h4 className="font-bold text-primary px-2 uppercase text-xs tracking-widest">Lista de Reproducción</h4>
        {mockVideos.map((video) => (
          <button 
            key={video.id}
            className="w-full text-left p-4 rounded-xl bg-white border border-gray-100 hover:border-accent transition-all group"
          >
            <p className="text-sm font-medium text-gray-700 group-hover:text-accent">{video.titulo}</p>
            <span className="text-[10px] text-gray-400">12:45 min</span>
          </button>
        ))}
      </div>
    </div>
  );
}
