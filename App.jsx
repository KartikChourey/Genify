import { useEffect, useRef, useState } from 'react';
import './App.css';

function App() {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [transcript, setTranscript] = useState('');
  const inputRef = useRef(null);
  const imageRef = useRef(null);
  const downloadRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const section = document.querySelector(targetId);
        section?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = event => {
        const result = event.results[0][0].transcript;
        setPrompt(result);
        setTranscript(result);
      };

      recognition.onerror = () => {
        console.warn('Speech recognition error');
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const handleGenerate = () => {
    if (prompt.trim() === '') return;
    const params = new URLSearchParams({
      nologo: "true",
      width: "1024",
      height: "1024"
    });
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?${params}`;
    setLoading(true);
    const img = new Image();
    img.src = url;

    img.onload = () => {
      setImageUrl(url);
      setLoading(false);
      new Audio('https://cdn.pixabay.com/audio/2021/08/08/audio_404282b54b.mp3').play();
      setTimeout(() => {
        imageRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    };

    img.onerror = () => {
      alert("Failed to load image. Try again.");
      setLoading(false);
    };
  };

  const handleMic = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start();
    }
  };

  return (
    <>
      <header className="navbar">
        <div className="nav-container">
          <div className="logo" color='Green'>GENIFY</div>
          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#image-generator">Image Generator</a>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#login">Login</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <h1>AI Image Generator</h1>
          <p className="hero-subtitle">
            Access the most advanced AI models and generate images from text prompts instantly.
          </p>
          <div className="prompt-bar">
            <input
              ref={inputRef}
              type="text"
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder="Describe what you want to see..."
              id="input-value"
            />
            <button id="generate-btn" onClick={handleGenerate}>Generate</button>
            <button onClick={handleMic} className="mic-btn">🎤</button>
          </div>
          <p className="try-suggestion">Try this: <strong>Baby hedgehog wearing a flower crown in a garden</strong></p>
        </section>

        <section id="image-generator" className="image-section">
          {loading && <div className="loading-spinner"></div>}

          {!loading && imageUrl && (
            <div id="images-visible" className="image-container">
              <p id="imageContainerText">Here’s your image for: "{prompt}"</p>
              <img ref={imageRef} id="generated-image" src={imageUrl} alt={prompt} />
              <a
                ref={downloadRef}
                href={imageUrl}
                className="download-btn"
                download="generated-image.png"
              >
                Download Image
              </a>
            </div>
          )}
        </section>

        <section id="features" className="features-section">
          <h2>The only AI Image Generator you need</h2>
          <div className="feature-cards">
            <div className="feature-card">
              <img src="/images/image1.jpg" alt="AI Models" />
              <h3>Multiple AI Models</h3>
              <p>Choose from high-quality, fast, or stylized models to match your needs.</p>
            </div>
            <div className="feature-card">
              <img src="/images/image2.jpg" alt="Styles" />
              <h3>Pick style, filters, perspective</h3>
              <p>No need for long or complex prompts — just use presets!</p>
            </div>
            <div className="feature-card">
              <img src="/images/image3.jpg" alt="Realism" />
              <h3>High-end textures and realism</h3>
              <p>From skin tones to lighting, everything looks natural.</p>
            </div>
          </div>
        </section>

        <section id="pricing" className="pricing-section">
          <h2>Get a plan and start creating</h2>
          <div className="pricing-cards">
            <div className="pricing-card">
              <h3>Essential</h3>
              <p className="price">₹338.75/month</p>
              <ul>
                <li>84,000 AI credits/year</li>
                <li>Generate images, videos, music</li>
                <li>Commercial AI license</li>
              </ul>
              <button>Get Essential</button>
            </div>
            <div className="pricing-card premium">
              <h3>Premium</h3>
              <p className="price">₹725/month</p>
              <ul>
                <li>216,000 AI credits/year</li>
                <li>Custom model training</li>
                <li>Access 250M+ premium assets</li>
              </ul>
              <button>Get Premium</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2025 GENIFY. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
