import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Preloader from "./components/Preloader.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ChatWidget from "./components/ChatWidget.jsx";
import Home from "./pages/Home.jsx";
import HomeTwo from "./pages/HomeTwo.jsx";
import OurYachts from "./pages/OurYachts.jsx";
import PopularDestinations from "./pages/PopularDestinations.jsx";
import DestinationsDetails from "./pages/DestinationsDetails.jsx";
import BlogGrid from "./pages/BlogGrid.jsx";
import Contact from "./pages/Contact.jsx";

// Scroll ke atas setiap pindah halaman (Home <-> Home Two)
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function BackToTopButton() {
  return (
    <div className="scrollAtas">
      <button
        id="tombolAtas"
        className="tombol-scroll"
        type="button"
        aria-label="Kembali ke atas"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
      >
        ▲
      </button>
    </div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <Preloader />
      <ScrollToTop />
      <Navbar />
      {/* key = pathname supaya animasi transisi halaman jalan tiap pindah */}
      <main key={location.pathname} className="page-transition">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home-two" element={<HomeTwo />} />
          <Route path="/our-yachts" element={<OurYachts />} />
          <Route path="/popular-destinations" element={<PopularDestinations />} />
          <Route path="/destinations-details" element={<DestinationsDetails />} />
          <Route path="/blog-grid" element={<BlogGrid />} />
          <Route path="/contact" element={<Contact />} />
          {/* rute lain diarahkan ke Home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <ChatWidget />
      <BackToTopButton />
    </>
  );
}
