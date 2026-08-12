import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "TaskFlow",
  description: "Aplicación web para la gestión personal de tareas",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
