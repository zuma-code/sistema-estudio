import { google } from 'googleapis';

/**
 * Opción A: Embed directo (Recomendada para MVP)
 * Los vídeos deben estar compartidos como "Cualquier persona con el enlace".
 */
export function getDriveEmbedUrl(driveId: string) {
  return `https://drive.google.com/file/d/${driveId}/preview`;
}

/**
 * Opción B: Service Account (Vídeos privados)
 * Requiere configuración en Google Cloud Console.
 */
const auth = new google.auth.GoogleAuth({
  credentials: {
    client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    private_key:  process.env.GOOGLE_SERVICE_ACCOUNT_KEY?.replace(/\\n/g, '\n'),
  },
  scopes: ['https://www.googleapis.com/auth/drive.readonly'],
});

export const drive = google.drive({ version: 'v3', auth });

export async function getDriveFile(fileId: string) {
  try {
    const res = await drive.files.get({ fileId, fields: 'id,name,webViewLink' });
    return res.data;
  } catch (error) {
    console.error('Error fetching Drive file:', error);
    return null;
  }
}
