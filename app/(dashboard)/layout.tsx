import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='flex min-h-screen'>
      {/* Sidebar */}
      <nav className='w-64 bg-gray-900 text-white p-6'>
        <h1 className='text-2xl font-bold mb-10'>AgencyTracker</h1>
        <ul className='space-y-4'>
          <li>
            <Link href='/dashboard' className='hover:text-gray-300'>
              Overview
            </Link>
          </li>
          <li>
            <Link href='/dashboard/clients' className='hover:text-gray-300'>
              Clients
            </Link>
          </li>
          <li>
            <Link
              href='/dashboard/deliverables'
              className='hover:text-gray-300'
            >
              Deliverables
            </Link>
          </li>
        </ul>
      </nav>

      {/* Main Content Area */}
      <main className='flex-1 bg-gray-50 p-10'>{children}</main>
    </div>
  );
}
