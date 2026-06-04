import "./globals.css";

export const metadata = {
  title: "CasherCard",
  description: "Crypto Virtual Cards",
  icons: {
    icon: "/images/fav.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}