import "./globals.css";
import { Header } from "./Components/header";
 

export default function RootLayout({
  children,
}: Readonly <{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body 
      className={'antialiased'}>

        <Header />

        {children}

         <footer>
        <p className="rodapé">Telefone: 15998268262</p>
        <p className="sla"> @pousada_novorecanto</p>
      </footer>
      </body>
    </html>
  );
}
