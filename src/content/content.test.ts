import test from 'node:test';
import assert from 'node:assert/strict';
import { captureText, project, ENGINE, GUIDE, PROPULSION } from './project.ts';
import { catalog } from './catalog.ts';
import { video, videoFacts } from './video.ts';
import { activeVideo, videoJsonLd } from './video-meta.ts';

test('textos do PNG e do catálogo saem das mesmas medidas do modelo', () => {
  assert.equal(captureText.footer, 'Motor de navio · 7 cilindros · Esquema educativo');
  assert.match(captureText.scale, /^Curso: 3,20 m · Figura: 1,80 m/);
  assert.match(catalog.find(p => p.id === 'piston')!.detail, /3,20 m/);
  const all = JSON.stringify({ project, catalog, captureText });
  for (const stale of ['RT-flex96C', '14 cilindros', '2,50', '0,96']) assert.ok(!all.includes(stale), stale);
});

test('textos de destaque sem nome de navio, fabricante ou designação do motor; só as fontes os citam', () => {
  const highlight = JSON.stringify({ intro: project.intro, catalog: catalog.map(({ label, detail, note }) => ({ label, detail, note })), captureText });
  for (const name of [ENGINE, 'S80', 'MAN', 'Ore Brasil', 'Valemax', 'Vale']) assert.ok(!highlight.includes(name), name);
  assert.ok(project.sources.some(source => source.detail.includes(ENGINE)));
});

test('o comando eletrônico do cilindro cita a fonte MAN do motor ME, não a ficha do MC-C8', () => {
  const cylinder = catalog.find(p => p.id === 'cylinder')!;
  assert.match(cylinder.note, /comando eletrônico/);
  const electronic = cylinder.sources.find(source => /comando eletrônico/.test(source.label));
  assert.equal(electronic?.url, PROPULSION);
  assert.ok(cylinder.sources.some(source => source.url === GUIDE && /diâmetro/.test(source.label)));
});

test('vídeo vigente é público: EP106, sem troca para o Short privado do EP341', () => {
  assert.equal(activeVideo(video, new Date('2026-11-17T17:00:00Z')).id, 'SoQtd_t-MUk');
  assert.equal(video.reel, 'DfVTXkqEmNA');
  assert.ok(!JSON.stringify([video, videoFacts]).includes('zPVEOAuuBUg'));
});

test('VideoObject acompanha o vídeo vigente, com data e duração ISO', () => {
  const before = JSON.parse(videoJsonLd(video, videoFacts, new Date('2026-11-10T00:00:00Z')));
  assert.equal(before['@type'], 'VideoObject');assert.equal(before.duration, 'PT12M59S');
  assert.equal(before.thumbnailUrl, 'https://victorsodre.github.io/motor-navio/video-thumbnail.jpg');
  const swapped = { ...video, next: { from: '2027-01-01T00:00:00Z', id: 'exemplo', title: 'Exemplo', context: '', related: false, format: 'portrait', duration: '0:49', thumbnail: './video-next.jpg' } } as typeof video;
  const facts = { ...videoFacts, exemplo: { uploadDate: '2027-01-01T00:00:00Z', description: 'Exemplo' } };
  const after = JSON.parse(videoJsonLd(swapped, facts, new Date('2027-01-02T00:00:00Z')));
  assert.equal(after.contentUrl, 'https://www.youtube.com/watch?v=exemplo');assert.equal(after.duration, 'PT0M49S');
  assert.equal(after.uploadDate, '2027-01-01T00:00:00Z');
  assert.throws(() => videoJsonLd(video, {}, new Date()));
});
