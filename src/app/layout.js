import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Providers from "./components/Providers";

export const metadata = {
  title: "YouthCollab — Good things happen together",
  description: "Discover local community events, volunteer with people nearby, and make a meaningful difference.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[#f7faf9] font-sans text-slate-800 antialiased dark:bg-slate-950 dark:text-slate-100" suppressHydrationWarning>
        <Providers>
          <Navbar />
          <div className="min-h-[60vh]">{children}</div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
