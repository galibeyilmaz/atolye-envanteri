import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import InventoryPage from './pages/InventoryPage';
import AboutPage from './pages/AboutPage';

export default function App() {
  const [page, setPage] = useState('inventory');

  return (
    <div className="flex min-h-screen flex-col">
      <Header page={page} onNavigate={setPage} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        {page === 'inventory' ? <InventoryPage /> : <AboutPage />}
      </main>
      <Footer />
    </div>
  );
}
