import '../globals.css'

// No app/layout.tsx in this project, so each route group is its own root layout.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}