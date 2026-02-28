import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'VendorROI Analyzer', description: 'SaaS intelligence platform that aggregates contractor invoices, git velocity, and defect data to calculate true Total Co' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head /><body className="bg-slate-950 text-slate-50 antialiased">{children}</body></html>);
}
