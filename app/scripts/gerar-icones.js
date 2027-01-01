// Gera ícone, ícone adaptativo e splash simples a partir da identidade
// do Somnacity: fundo azul-marinho e anel em degradê azul→verde.
// PNG escrito à mão (zlib do Node), sem dependências.
// Uso: node scripts/gerar-icones.js
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function crc32(buf) {
  let tabela = crc32.tabela;
  if (!tabela) {
    tabela = crc32.tabela = [];
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      tabela[n] = c >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (const byte of buf) crc = tabela[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(tipo, dados) {
  const tamanho = Buffer.alloc(4);
  tamanho.writeUInt32BE(dados.length);
  const corpo = Buffer.concat([Buffer.from(tipo, 'ascii'), dados]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(corpo));
  return Buffer.concat([tamanho, corpo, crc]);
}

function escreverPng(caminho, largura, altura, pixel) {
  const linhas = [];
  for (let y = 0; y < altura; y++) {
    const linha = Buffer.alloc(1 + largura * 4);
    for (let x = 0; x < largura; x++) {
      const [r, g, b, a] = pixel(x, y);
      const i = 1 + x * 4;
      linha[i] = r;
      linha[i + 1] = g;
      linha[i + 2] = b;
      linha[i + 3] = a;
    }
    linhas.push(linha);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(largura, 0);
  ihdr.writeUInt32BE(altura, 4);
  ihdr[8] = 8; // bits por canal
  ihdr[9] = 6; // RGBA
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(Buffer.concat(linhas))),
    chunk('IEND', Buffer.alloc(0)),
  ]);
  fs.writeFileSync(caminho, png);
  console.log('gerado', caminho, `${largura}x${altura}`);
}

const FUNDO = [13, 22, 32]; // #0d1620
const AZUL = [33, 150, 243]; // #2196f3
const VERDE = [0, 200, 83]; // #00c853
const LARANJA = [255, 143, 31]; // #ff8f1f

function mistura(a, b, t) {
  return a.map((v, i) => Math.round(v + (b[i] - v) * t));
}

// Anel em degradê (pin) com ponto laranja no centro (nota/local).
function desenho(tamanho, comFundo) {
  const centro = tamanho / 2;
  const raioExterno = tamanho * 0.34;
  const raioInterno = tamanho * 0.24;
  const raioPonto = tamanho * 0.1;
  return (x, y) => {
    const dx = x - centro;
    const dy = y - centro;
    const dist = Math.hypot(dx, dy);
    if (dist <= raioPonto) return [...LARANJA, 255];
    if (dist >= raioInterno && dist <= raioExterno) {
      const t = (x + y) / (2 * tamanho);
      return [...mistura(AZUL, VERDE, t), 255];
    }
    return comFundo ? [...FUNDO, 255] : [0, 0, 0, 0];
  };
}

const assets = path.join(__dirname, '..', 'assets');
fs.mkdirSync(assets, { recursive: true });
escreverPng(path.join(assets, 'icon.png'), 1024, 1024, desenho(1024, true));
escreverPng(path.join(assets, 'adaptive-icon.png'), 1024, 1024, desenho(1024, false));
escreverPng(path.join(assets, 'splash.png'), 1024, 1024, desenho(1024, true));
escreverPng(path.join(assets, 'favicon.png'), 64, 64, desenho(64, true));
