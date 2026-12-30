import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { QuickSpecModal, TradeModal, EnquiryModal } from './components/Modals';
import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import ProjectsPage from './pages/ProjectsPage';
import WorkshopPage from './pages/WorkshopPage';
import FinishesPage from './pages/FinishesPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import WhatsAppButton from './components/WhatsAppButton';
import SeasonalEffect from './components/SeasonalEffect';


export default function App() {
  const [tradeLoggedIn, setTradeLoggedIn] = useState(false);
  const [tradeModalOpen, setTradeModalOpen] = useState(false);
  const [specProduct, setSpecProduct] = useState(null);
  const [enquiryModal, setEnquiryModal] = useState({ open: false, subject: '' });
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3600);
  };

  const openEnquiry = (subject) => setEnquiryModal({ open: true, subject });

  const handleToggleTrade = () => {
    if (tradeLoggedIn) {
      setTradeLoggedIn(false);
      showToast('Signed out of Trade Portal.');
    } else {
      setTradeModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#1C1B19] antialiased selection:bg-[#9A7B4F]/20">
      <SeasonalEffect />
      <Navbar
        tradeLoggedIn={tradeLoggedIn}
        onToggleTrade={handleToggleTrade}
        onOpenEnquiry={openEnquiry}
      />

      <main className="flex-1 pt-20">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/collection"
            element={
              <CollectionPage
                tradeLoggedIn={tradeLoggedIn}
                onOpenTrade={() => setTradeModalOpen(true)}
                onOpenSpec={setSpecProduct}
              />
            }
          />
          <Route path="/projects" element={<ProjectsPage onOpenEnquiry={openEnquiry} />} />
          <Route path="/workshop" element={<WorkshopPage />} />
          <Route path="/finishes" element={<FinishesPage onOpenEnquiry={openEnquiry} />} />
          <Route path="/contact" element={<ContactPage onShowToast={showToast} />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>

      <Footer onShowToast={showToast} />
      <WhatsAppButton />

      <QuickSpecModal
        product={specProduct}
        tradeLoggedIn={tradeLoggedIn}
        onClose={() => setSpecProduct(null)}
        onEnquire={openEnquiry}
      />

      <TradeModal
        isOpen={tradeModalOpen}
        onClose={() => setTradeModalOpen(false)}
        onUnlock={(email) => {
          setTradeLoggedIn(true);
          setTradeModalOpen(false);
          showToast(`Trade pricing unlocked for ${email}.`);
        }}
      />

      <EnquiryModal
        isOpen={enquiryModal.open}
        subject={enquiryModal.subject}
        onClose={() => setEnquiryModal({ open: false, subject: '' })}
        onSubmit={() => {
          setEnquiryModal({ open: false, subject: '' });
          showToast('Thank you—Moonlight Spaces will respond within 1 business day.');
        }}
      />

      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#1C1B19] text-[#F7F5F0] px-5 py-3.5 text-xs tracking-wide border border-[#9A7B4F]/40 shadow-xl">
          {toastMsg}
          
        </div>
      )}
    </div>
  );
}
