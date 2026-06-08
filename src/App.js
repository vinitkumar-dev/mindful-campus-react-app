
import './index.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from "./pages/Home/HomePage";
import JournalPage from "./pages/Journal/JournalPage";
import ChatbotPage from './pages/Chatbot/ChatbotPage';
import PeerSupportPage from './pages/PeerSupport/PeerSupportPage';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AboutPage from "./pages/Static/AboutPage";
import PrivacyPolicy from "./pages/Static/PrivacyPolicy";
import ContactForm from "./pages/Static/ContactForm";


function App() {
  return (
    <div className="App">
      <Router>
      <Navbar />
      <Routes>
        
        <Route path="/" element={<HomePage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/chatbot" element={<ChatbotPage />} />
        <Route path="/peersupport" element={<PeerSupportPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/contact" element={<ContactForm />} />
      </Routes>
      <Footer />
    </Router>
    </div>
  );
}

export default App;
