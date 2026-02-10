import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Cat, 
  Dog, 
  Smile, 
  Zap, 
  MessageSquareQuote, 
  RefreshCw,
  Github
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- API Configurations ---
const APIS = {
  CAT_FACT: "https://catfact.ninja/fact",
  DOG_IMAGE: "https://dog.ceo/api/breeds/image/random",
  JOKE: "https://official-joke-api.appspot.com/random_joke",
  ANIME_QUOTE: "https://animechan.xyz/api/random/quote",
  ADVICE: "https://api.adviceslip.com/advice"
};

const FeatureCard = ({ title, icon: Icon, fetchFn, renderContent }: any) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await fetchFn();
      setData(res);
    } catch (err) {
      console.error(`Error fetching ${title}:`, err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <motion.div 
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="card-header">
        <Icon color="#00d2ff" size={24} />
        <h3>{title}</h3>
      </div>
      <div className="card-content">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <RefreshCw className="animate-spin" />
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {data ? renderContent(data) : "Loading..."}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <button className="refresh-btn" onClick={loadData} disabled={loading}>
        <RefreshCw size={16} /> New {title}
      </button>
    </motion.div>
  );
};

function App() {
  return (
    <div className="container">
      <header>
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          API Fun Portal
        </motion.h1>
        <p>Exploring the world of Public APIs with Ko Paing 🥧</p>
      </header>

      <div className="grid">
        {/* Cat Fact Card */}
        <FeatureCard 
          title="Cat Fact"
          icon={Cat}
          fetchFn={async () => (await axios.get(APIS.CAT_FACT)).data}
          renderContent={(data: any) => <p>{data.fact}</p>}
        />

        {/* Dog Image Card */}
        <FeatureCard 
          title="Random Dog"
          icon={Dog}
          fetchFn={async () => (await axios.get(APIS.DOG_IMAGE)).data}
          renderContent={(data: any) => (
            <div className="img-container">
              <img src={data.message} alt="Dog" />
            </div>
          )}
        />

        {/* Joke Card */}
        <FeatureCard 
          title="Daily Joke"
          icon={Smile}
          fetchFn={async () => (await axios.get(APIS.JOKE)).data}
          renderContent={(data: any) => (
            <div>
              <p><strong>{data.setup}</strong></p>
              <p style={{ marginTop: '10px', color: '#00d2ff' }}>{data.punchline}</p>
            </div>
          )}
        />

        {/* Anime Quote Card */}
        <FeatureCard 
          title="Anime Quote"
          icon={MessageSquareQuote}
          fetchFn={async () => (await axios.get(APIS.ANIME_QUOTE)).data}
          renderContent={(data: any) => (
            <div>
              <p>"{data.quote}"</p>
              <p style={{ marginTop: '10px', fontSize: '0.9rem', color: '#9d50bb' }}>
                — {data.character} ({data.anime})
              </p>
            </div>
          )}
        />

        {/* Random Advice Card */}
        <FeatureCard 
          title="Wise Advice"
          icon={Zap}
          fetchFn={async () => (await axios.get(APIS.ADVICE)).data}
          renderContent={(data: any) => <p>{data.slip.advice}</p>}
        />
      </div>

      <footer className="footer">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
          <a href="https://github.com/public-apis/public-apis" target="_blank" style={{ color: '#fff' }}><Github /></a>
        </div>
        <p>Built with ❤️ by Ko Paing (🥧) inside OpenClaw</p>
        <p style={{ fontSize: '0.8rem', marginTop: '5px' }}>Powered by Public-APIs Repository</p>
      </footer>
    </div>
  );
}

export default App;
