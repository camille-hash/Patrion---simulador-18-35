export const metadata = {
  title: "Patrion Asset | Simulador",
  description: "Versão completa corrigida",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, fontFamily: "Inter, Arial, sans-serif", background: "#050c18" }}>
        {children}
      </body>
    </html>
  );
}
