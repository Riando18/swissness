import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const root = new URL('../', import.meta.url);
const html = fs.readFileSync(new URL('index.html', root), 'utf8');
const logo = fs.readFileSync(new URL('logo.svg', root), 'utf8');
const favicon = fs.readFileSync(new URL('favicon.svg', root), 'utf8');
const readme = fs.readFileSync(new URL('README.md', root), 'utf8');

for (const marker of [
  '<title>Swissness — Investis · Grandis</title>',
  'Swissness · Investis · Grandis',
  'Accueil','Marchés','Wallet','Objectifs',
  'ETF SMI Suisse','Bitcoin','Ethereum','Solana',
  'Ordre limite','droit de timbre simplifié','impôt anticipé simplifié',
  'Ton entreprise','Résumé du jour','Faillite','swissness-1',
  'Simulation uniquement','pas un conseil financier'
]) assert.ok(html.includes(marker), `Marqueur absent: ${marker}`);

assert.ok(!html.includes('Helvetia Invest'), 'Ancien nom encore présent');
assert.ok(logo.includes('aria-label="Swissness"'));
assert.ok(favicon.includes('>S</text>'));
assert.ok(readme.startsWith('# Swissness'));

const script = html.match(/<script>([\s\S]*)<\/script>/)?.[1];
assert.ok(script, 'Script introuvable');
new vm.Script(script); // vérifie la syntaxe JavaScript

// Simulation légère de la volatilité attendue: crypto plus volatile qu'ETF.
const vol = id => Number(script.match(new RegExp(`id:'${id}'[^}]*vol:([0-9.]+)`))?.[1]);
assert.ok(vol('BTC') > vol('SMI') * 3, 'BTC devrait être beaucoup plus volatil que le SMI');
assert.ok(vol('SOL') > vol('BTC'), 'SOL devrait être plus volatil que BTC');

console.log('Swissness smoke OK');
