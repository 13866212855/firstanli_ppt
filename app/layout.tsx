import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '用数据说话 · 教学创新案例PPT课件工作台',
  description:
    '新课程背景下教学创新案例征集（第一批）专题三申报课件：八年级信息科技第4单元4.3《监测绿植土壤湿度——物联网数据呈现（用数据说话）》教学课件预览、双轴仿真与一键PPTX导出。',
  openGraph: {
    title: '用数据说话 · 教学创新案例PPT课件工作台',
    description:
      '专为“新课程背景下教学创新案例征集（第一批）”打造的八年级信息科技专题三申报课件系统，支持原生双轴图表与一键导出上报PPTX。',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '用数据说话 · 教学创新案例PPT课件工作台',
    description:
      '八年级信息科技《用数据说话》教学创新案例课件预览与原生PPTX导出工作台。',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="zh-CN"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-slate-50 text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900"
      >
        {children}
      </body>
    </html>
  );
}
