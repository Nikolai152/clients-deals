import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Клиенты и сделки",
  description: "Приложение для ведения справочника клиентов и реестра сделок.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
