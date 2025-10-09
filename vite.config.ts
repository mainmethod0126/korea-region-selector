// vite.config.ts
import { resolve } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts' // 타입 정의(.d.ts) 파일을 생성하기 위한 플러그인

export default defineConfig({
  plugins: [
    react(),
    dts({ insertTypesEntry: true }) // 타입 정의 파일 번들링을 위해 추가
  ],
  build: {
    // 라이브러리 모드 설정
    lib: {
      entry: resolve(__dirname, 'src/index.ts'), // 라이브러리의 진입점
      name: 'MyComponentLibrary', // UMD 빌드 시 사용될 전역 변수 이름
      fileName: (format) => `my-component-library.${format}.js`,
    },
    // 번들링 시 포함하지 않을 의존성 명시
    rollupOptions: {
      external: ['react', 'react-dom'], // react와 react-dom은 peerDependencies이므로 번들에 포함하지 않음
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
  },
})