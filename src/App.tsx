import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Gallery } from './pages/Gallery';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');

  const handlePageChange = (page: string) => {
    // Check if browser supports modern View Transitions API
    const doc = document as any;
    if (doc.startViewTransition) {
      doc.startViewTransition(() => {
        setCurrentPage(page);
      });
    } else {
      setCurrentPage(page);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handlePageChange} />;
      case 'gallery':
        return <Gallery />;
      case 'services':
        return <Services onNavigate={handlePageChange} />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={handlePageChange} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background dark:bg-zinc-900 text-on-background dark:text-zinc-100 transition-colors duration-500">
      <Navbar currentPage={currentPage} onPageChange={handlePageChange} />
      
      {/* Page Content area */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer onPageChange={handlePageChange} />
    </div>
  );
}

export default App;
