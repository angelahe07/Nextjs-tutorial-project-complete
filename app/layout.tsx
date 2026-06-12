import '@/app/ui/global.css'
import {inter} from '@/app/ui/fonts'
// any UI added to this root layout will be shared across all pages in application
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
