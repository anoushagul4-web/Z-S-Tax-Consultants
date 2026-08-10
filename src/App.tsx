import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Founder from "./pages/Founder";
import Services from "./pages/Services";
import WhyChooseUs from "./pages/WhyChooseUs";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import BookAppointment from "./pages/BookAppointment";

function WebsiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WebsiteLayout><Home /></WebsiteLayout>} />
        <Route path="/about" element={<WebsiteLayout><About /></WebsiteLayout>} />
        <Route path="/founder" element={<WebsiteLayout><Founder /></WebsiteLayout>} />
        <Route path="/services" element={<WebsiteLayout><Services /></WebsiteLayout>} />
        <Route path="/why-choose-us" element={<WebsiteLayout><WhyChooseUs /></WebsiteLayout>} />
        <Route path="/blog" element={<WebsiteLayout><Blog /></WebsiteLayout>} />
        <Route path="/contact" element={<WebsiteLayout><Contact /></WebsiteLayout>} />
        <Route path="/book-appointment" element={<WebsiteLayout><BookAppointment /></WebsiteLayout>} />
      </Routes>
    </BrowserRouter>
  );
}
