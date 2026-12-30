import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ActionModal, type ModalMode } from './components/ActionModal';
import { DEDICATED_PAGES } from './data/pageCatalog';
import { HomePage } from './pages/HomePage';
import { PlatformPage } from './pages/PlatformPage';
import { ProductsPage } from './pages/ProductsPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { CommunityPage } from './pages/CommunityPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { PricingPage } from './pages/PricingPage';
import { ComparePlansPage } from './pages/ComparePlansPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { DetailPage } from './pages/DetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { FaqPage } from './pages/FaqPage';
import { LegalPage } from './pages/LegalPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  const openAuth = (mode: 'login' | 'signup') => setModalMode(mode);
  const openDemo = () => setModalMode('demo');

  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="flex min-h-screen flex-col bg-white text-[#101B35]">
        <Header onOpenAuth={openAuth} />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<HomePage onOpenAuth={openAuth} onOpenDemo={openDemo} />}
            />
            <Route
              path="/platform"
              element={<PlatformPage onOpenAuth={openAuth} onOpenDemo={openDemo} />}
            />
            <Route path="/products" element={<ProductsPage onOpenAuth={openAuth} />} />
            <Route
              path="/products/templates"
              element={<TemplatesPage onOpenAuth={openAuth} />}
            />
            <Route path="/solutions" element={<SolutionsPage onOpenAuth={openAuth} />} />
            <Route path="/community" element={<CommunityPage onOpenAuth={openAuth} />} />
            <Route path="/resources" element={<ResourcesPage onOpenAuth={openAuth} />} />
            <Route path="/pricing" element={<PricingPage onOpenAuth={openAuth} />} />
            <Route
              path="/pricing/compare"
              element={<ComparePlansPage onOpenAuth={openAuth} />}
            />
            <Route path="/about" element={<AboutPage onOpenAuth={openAuth} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blog" element={<BlogPage onOpenAuth={openAuth} />} />
            <Route path="/faq" element={<FaqPage onOpenAuth={openAuth} />} />
            <Route path="/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />

            {/* Dedicated standalone pages for every sub-navigation route */}
            {DEDICATED_PAGES.map((spec) => (
              <Route
                key={spec.path}
                path={spec.path}
                element={
                  <DetailPage
                    spec={spec}
                    onOpenAuth={openAuth}
                    onOpenDemo={openDemo}
                  />
                }
              />
            ))}

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />

        <ActionModal
          mode={modalMode}
          onClose={() => setModalMode(null)}
          onSwitchMode={(next) => setModalMode(next)}
        />
      </div>
    </BrowserRouter>
  );
}
