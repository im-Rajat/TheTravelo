import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { UIProvider } from './context/UIContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { InquiryModal, FeedbackModal, ToastContainer } from './components/Modals';
import { TravelBot } from './components/TravelBot';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { FlightsPage } from './pages/FlightsPage';
import { CruisePage } from './pages/CruisePage';
import { VisaPage } from './pages/VisaPage';
import { HotelsPage } from './pages/HotelsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { RefundPolicyPage } from './pages/RefundPolicyPage';
import { AuthPage } from './pages/AuthPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <UIProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-white text-[#182226]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
              <Route path="/flights" element={<FlightsPage />} />
              <Route path="/cruise" element={<CruisePage />} />
              <Route path="/visa" element={<VisaPage />} />
              <Route path="/hotels" element={<HotelsPage />} />
              <Route path="/about-us" element={<AboutPage />} />
              <Route path="/contact-us" element={<ContactPage />} />
              <Route path="/refund-cancellation" element={<RefundPolicyPage />} />
              <Route path="/login" element={<AuthPage mode="login" />} />
              <Route path="/signup" element={<AuthPage mode="signup" />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <InquiryModal />
        <FeedbackModal />
        <TravelBot />
        <WhatsAppButton />
        <ToastContainer />
      </BrowserRouter>
    </UIProvider>
  );
}

export default App;
