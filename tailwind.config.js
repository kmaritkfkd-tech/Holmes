/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // 👈 src 폴더 안의 모든 화면 파일에 디자인을 입히겠다는 뜻!
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}