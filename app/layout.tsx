import Navbar from "../app/components/Navbar"; 
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <Navbar />
        <main className="pt-16"> 
          {children}
        </main>
      </body>
    </html>
  );
}