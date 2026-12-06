import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // 2026-12-07 은아모아 안으로 옮김: eunamoa.com/timer/ 에서 연다. 빌드한 dist/ 를 EUNAMOA/timer/ 로 복사한다
  base: '/timer/',
  // Y: 드라이브는 NAS 마운트라 실제 경로가 다르다. 심볼릭 링크를 따라가면 빌드가 깨진다.
  resolve: { preserveSymlinks: true },
})
