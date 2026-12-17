import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import UploadModal from "./components/UploadModal.jsx";
import Home from "./pages/Home.jsx";
import ConsolePage from "./pages/ConsolePage.jsx";
import PlayerPage from "./pages/PlayerPage.jsx";
import LibraryPage from "./pages/LibraryPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const [upload, setUpload] = useState(null); // null | { console?: id }
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const openUpload = (consoleId) => setUpload({ console: consoleId });

  return (
    <div className="app">
      <div className="crt" aria-hidden="true" />
      <Header onUpload={() => openUpload()} />
      <main>
        <Routes>
          <Route path="/" element={<Home onUpload={openUpload} />} />
          <Route path="/console/:id" element={<ConsolePage onUpload={openUpload} />} />
          <Route path="/play/:id" element={<PlayerPage />} />
          <Route path="/library" element={<LibraryPage onUpload={openUpload} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {upload && <UploadModal initialConsole={upload.console} onClose={() => setUpload(null)} />}
    </div>
  );
}
