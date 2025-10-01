import "./globals.css";

export const metadata = {
  title: "Lista de Países",
  description: "Aplicación para explorar países del mundo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}