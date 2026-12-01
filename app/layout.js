import "./globals.css";

export const metadata = {
  title: "Escolha um filme",
  description: "Descubra um filme da lista do New York Times.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
