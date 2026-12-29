import type { LabVideo } from '../kit/VideoSection.tsx';

// O Short do motor (EP341, zPVEOAuuBUg) está privado no YouTube. Enquanto ele não for público, o vídeo do canal é o de
// flutuação (EP106), com contexto honesto, e o do motor fica no Reel. Para trocar, usar `next` com a data de publicação.
export const video: LabVideo = {
  id: 'SoQtd_t-MUk',
  title: 'Por que um navio de aço não afunda? (e por que ele vira)',
  context: 'Este vídeo é sobre o casco: por que o aço flutua e quando o navio vira. Ele não explica o motor; o motor do navio do minério está no Reel do Instagram.',
  related: true,
  format: 'landscape',
  duration: '12:59',
  reel: 'DfVTXkqEmNA',
  reelLabel: 'Ver no Instagram: o motor do navio do minério',
};

/** Dados do YouTube para o VideoObject (data de publicação e resumo do próprio vídeo). */
export const videoFacts: Record<string, { uploadDate: string; description: string }> = {
  'SoQtd_t-MUk': { uploadDate: '2026-10-14T23:00:08Z', description: 'Por que um navio de aço boia: ele empurra água para fora do lugar até a água devolver um empurrão igual ao peso dele. E por que ele vira quando o peso fica alto demais.' },
};
