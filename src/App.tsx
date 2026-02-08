
import Header from './components/Header';
import Hero from './components/Hero';
import WhyTradeIT from './components/WhyTradeIT';
import Results from './components/Results';
import Benefits from './components/Benefits';
import AppDownload from './components/AppDownload';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <WhyTradeIT />
        <Results />
        <Benefits />
        <AppDownload />
      </main>
      <Footer />
    </div>
  );
}

export default App;
