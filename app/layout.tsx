import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Mirror Girl — James Pithouse",
  description: "A psychological thriller about reflection, memory, and the shadows we inherit. Some reflections should never be seen.",
  keywords: ["psychological thriller", "mystery", "James Pithouse", "The Mirror Girl", "horror novel"],
  openGraph: {
    title: "The Mirror Girl — James Pithouse",
    description: "Some reflections should never be seen.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg text-silver antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
