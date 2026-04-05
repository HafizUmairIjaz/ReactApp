import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import Background from './components/layouts/Background';
import Navbar from './components/layouts/Navbar';
import Footer from './components/layouts/Footer';
import HomePage from './components/pages/HomePage';
import About from './components/pages/About';
import Contact from './components/pages/Contact';
import Store from './components/pages/Store';
import SignIn from './components/pages/SignIn';
import SignUp from './components/pages/SignUp';
import PageNotFound from './components/pages/PageNotFound';

const App = () => (
  <BrowserRouter>
    <ThemeProvider>
      <ToastProvider>
        <Background />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/store" element={<Store />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
        <Footer />
      </ToastProvider>
    </ThemeProvider>
  </BrowserRouter>
);

export default App;
