#!/usr/bin/env node
/* Aperçus flous (20 px, base64) en fond des images d'ouverture : jamais de case vide au retour arrière ou avant
   le décodage de l'image. Réécrit le bloc « flous » à la fin d'assets/css/site.css. Usage : node outils/flous.mjs */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let sharp; try { sharp = require('sharp'); } catch { sharp = require('/usr/local/lib/node_modules_global/sharp'); }
const IMAGES = [
  ['.ouv-portrait', 'portrait', 'portrait-mobile'],
  ['.ouv-scindee-media', 'grok/kinesio-ouverture'],
  ['.ouv-plein-media', 'grok/parentalite-ouverture', 'grok/parentalite-ouverture-mobile'],
  ['.ouv-rdv-media', 'salle-attente'],
  ['.introuvable-media', 'grok/404', 'grok/404-mobile'],
];
const fichier = (nom) => {
  const f = JSON.parse(readFileSync('donnees/images.json', 'utf8'))[nom.replace(/-mobile$/, '')];
  if (!f) return null;
  const liste = (f.fichiers || []).filter((x) => nom.endsWith('-mobile') ? x.includes('-mobile-') : !x.includes('-mobile-'));
  const p = liste[0] ? 'assets/images/' + liste[0].replace(/^.*assets\/images\//, '') : null;
  return p && existsSync(p) ? p : null;
};
const flou = async (p) => 'data:image/webp;base64,' + (await sharp(p).resize(20).blur(1.2).webp({ quality: 40 }).toBuffer()).toString('base64');
let css = '/* flous : début (outils/flous.mjs) */\n';
for (const [sel, nom, mobile] of IMAGES) {
  const p = fichier(nom); if (!p) { console.log('absent', nom); continue; }
  css += `${sel} { background: url(${await flou(p)}) center / cover no-repeat; }\n`;
  const pm = mobile && fichier(mobile);
  if (pm) css += `@media (max-width: 760px) and (orientation: portrait) { ${sel} { background-image: url(${await flou(pm)}); } }\n`;
}
css += '/* flous : fin */\n';
const f = 'assets/css/site.css';
let s = readFileSync(f, 'utf8').replace(/\/\* flous : début[\s\S]*?\/\* flous : fin \*\/\n?/, '');
writeFileSync(f, s.trimEnd() + '\n' + css);
console.log('flous écrits');
