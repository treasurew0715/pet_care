import "./globals.css";

export const metadata = {
  title: "泡泡爪印宠物洗护店",
  description: "泡泡爪印为猫咪和狗狗提供低压、细致、可视化的洗护服务。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
