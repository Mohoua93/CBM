import { useCallback, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AppRouter from "./routes/AppRouter";
import WhatsAppButton from "./components/WhatsAppButton";
import IntroAnimation from "./components/IntroAnimation";

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const finishIntro = useCallback(() => setShowIntro(false), []);

  return (
    <BrowserRouter>
      {showIntro && <IntroAnimation onFinish={finishIntro} />}
      <Header />
      <AppRouter />
      <Footer />
      <WhatsAppButton />
    </BrowserRouter>
  );
}

export default App;
