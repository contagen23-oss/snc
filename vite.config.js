import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// A API atual já libera CORS para GET simples (Access-Control-Allow-Origin: *),
// então nenhum proxy é necessário em desenvolvimento. Se um dia a API fechar o
// CORS, descomente o proxy abaixo e aponte VITE_API_BASE_URL para "/api".
export default defineConfig({
  plugins: [react()],
  // server: {
  //   proxy: {
  //     '/api': { target: 'https://somnacity.com.br', changeOrigin: true },
  //   },
  // },
});
