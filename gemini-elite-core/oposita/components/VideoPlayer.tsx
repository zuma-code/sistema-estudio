'use client';

interface VideoPlayerProps {
  driveId: string;
  titulo: string;
}

export function VideoPlayer({ driveId, titulo }: VideoPlayerProps) {
  const embedUrl = `https://drive.google.com/file/d/${driveId}/preview`;

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-video p-4 text-white">
          <h3 className="font-bold">{titulo}</h3>
        </div>
        <div className="aspect-video bg-black">
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            allow="autoplay"
            className="w-full h-full"
          />
        </div>
      </div>
      <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
        <p className="text-sm text-blue-800">
          <strong>Nota:</strong> Si el vídeo no carga, asegúrate de haber iniciado sesión en tu cuenta de Google o que el vídeo esté compartido públicamente.
        </p>
      </div>
    </div>
  );
}
