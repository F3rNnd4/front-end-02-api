import "./globals.css";

export const metadata = {
  title: "Aula de Front-End 02 - Consumo API",
  description: "Projeto de Front-End 02",
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
      </body>
    </html>
  );
}
