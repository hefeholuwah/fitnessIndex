import React from 'react';
import { Navbar } from './components/nav/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { SearchSection } from './components/search/SearchSection';
import { MonetizationSection } from './components/monetization/MonetizationSection';
import { InvestorSection } from './components/investors/InvestorSection';
import { FooterSection } from './components/footer/FooterSection';
import { Methodology } from './pages/Methodology';
import { Studios } from './pages/Studios';
import { Blog } from './pages/Blog';

export default function App() {
  const [currentPath, setCurrentPath] = React.useState(window.location.pathname);

  React.useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const getContent = () => {
    switch (currentPath) {
      case '/methodology':
        return <Methodology />;
      case '/studios':
        return <Studios />;
      case '/blog':
        return <Blog />;
      default:
        return (
          <>
            <Hero />
            <Features />
            <SearchSection />
            <MonetizationSection />
            <InvestorSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className={currentPath === './' ? '' : 'pt-20'}>
        {getContent()}
      </div>
      <FooterSection />
    </div>
  );
}