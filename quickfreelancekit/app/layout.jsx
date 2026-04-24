export const metadata = {
  title: 'QuickFreelanceKit — Free AI Document Generator for Freelancers',
  description: 'Generate professional freelance contracts, invoices, scope of work documents, and late payment emails instantly with AI. Free to use.',
  metadataBase: new URL('https://quickfreelancekit.com'),
  openGraph: {
    title: 'QuickFreelanceKit',
    description: 'Generate freelance contracts, invoices & more in seconds.',
    url: 'https://quickfreelancekit.com',
    siteName: 'QuickFreelanceKit',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body style={{ margin: 0, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', background: '#f7f7f5', minHeight: '100vh' }}>
        {children}
      </body>
    </html>
  )
}
