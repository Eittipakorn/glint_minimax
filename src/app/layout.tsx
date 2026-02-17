import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-[#F5F7FA] text-[#4B5563]">{children}</body>
    </html>
  )
}
