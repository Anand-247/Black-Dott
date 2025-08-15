import { ThemeProvider } from "../components/theme-provider"
import { Navigation } from "../components/navigation"
import { AnimationProvider } from "../components/animation-provider"
import "./globals.css"

export const metadata = {
  title: "Black Dott - Web & App Services Provider",
  description:
    "A hub for all your freelance needs. Professional web development, app development, and digital services.",
  keywords: "web development, app development, freelance, digital services, UI/UX design",
  authors: [{ name: "Black Dott" }],
  viewport: "width=device-width, initial-scale=1",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Arial:wght@400;600;700&display=swap" rel="stylesheet" />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js"></script>
        <script src="https://unpkg.com/@barba/core"></script>
      </head>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <AnimationProvider>
            <Navigation />
            <main id="barba-wrapper">
              <div className="barba-container" data-barba="container">
                {children}
              </div>
            </main>
          </AnimationProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
