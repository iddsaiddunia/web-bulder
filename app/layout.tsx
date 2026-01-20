import './globals.css'

export const metadata = {
  title: 'KidsWeb Builder - Learn Web Development',
  description: 'A visual website builder for teaching web development to children',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
