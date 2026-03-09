import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ContactPopup from "./ContactPopup";
import LoginModal from "./LoginModal";
import { useState } from "react";

export default function Layout() {
  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-brand-light transition-colors duration-300">
      <Header onOpenContact={() => setIsContactPopupOpen(true)} />
      <main className="flex-grow">
        <Outlet 
          context={{ 
            openContact: () => setIsContactPopupOpen(true),
            requireAuth: () => setIsLoginModalOpen(true)
          }} 
        />
      </main>
      <Footer />
      <ContactPopup
        isOpen={isContactPopupOpen}
        onClose={() => setIsContactPopupOpen(false)}
      />
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
}
