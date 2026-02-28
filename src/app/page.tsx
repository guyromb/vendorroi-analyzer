import Link from 'next/link';
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">VendorROI Analyzer</span>
        <Link href="/auth" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Get Started</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop uncertainty about true cost of vendor vs in-house developmen</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of CTOs and VPs of Engineering at 200-500 employee companies with $200M+ ARR currently using outsourced development vendors who cost optimization and budget predictability</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ CTOs and VPs of Engineering at 200-500 employee companies with $200M+ ARR currently using outsourced development vendors</p>
        <Link href="/auth" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Start Free Today</Link>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Uncertainty about true cost of vendor vs in-house development</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Multi-source data ingestion API connecting QuickBooks/Xero (invoices), GitHub/GitLab (velocity metrics), and Jira (bug regression) with automated normalization</h3><p className="text-slate-400 text-sm">Streamline your workflow with multi-source data ingestion api connecting quickbooks/xero (invoices), github/gitlab (velocity metrics), and jira (bug regression) with automated normalization.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Module-level TCO calculator comparing vendor costs (hourly rates + management overhead) vs in-house projections (fully-loaded salaries + infrastructure)</h3><p className="text-slate-400 text-sm">Streamline your workflow with module-level tco calculator comparing vendor costs (hourly rates + management overhead) vs in-house projections (fully-loaded salaries + infrastructure).</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Git velocity analyzer tracking commits, PR merge times, and code churn per vendor module to quantify technical debt accumulation</h3><p className="text-slate-400 text-sm">Streamline your workflow with git velocity analyzer tracking commits, pr merge times, and code churn per vendor module to quantify technical debt accumulation.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">VendorROI Analyzer</h2><p className="text-slate-300 mb-6">SaaS intelligence platform that aggregates contractor invoices, git velocity, and defect data to calculate true Total Co</p></div></section>
    </main>
  );
}
