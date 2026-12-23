import { useEffect, useMemo, useRef, useState } from "react";
import { Gift, Heart, QrCode, Sparkles } from "lucide-react";

const MESSAGE_SETS = [
  {
    message: "O Natal é tempo de renovar a esperança em cada coração, reacender sonhos e fortalecer a fé em dias melhores.\n\nEntre luzes, abraços e lembranças especiais, essa celebração inspira união, gratidão e amor verdadeiro.\n\nQue cada mensagem natalina seja um convite para cultivar alegria, paz e recomeços cheios de significado.",
    audio: "/music/mensagem-natal-01.mp3",
  },
  {
    message: "Enquanto as crianças sonham com presentes debaixo da árvore e os adultos relembram os momentos preciosos do passado, lembre-se de que o Natal é um tempo para renovar nossos laços familiares e amizades.\n\nÉ uma oportunidade para expressarmos gratidão por aqueles que tornam nossas vidas especiais e para demonstrar amor e carinho, pois são essas conexões que tornam a vida verdadeiramente rica.",
    audio: "/music/mensagem-natal-02.mp3",
  },
];

function useTypewriter(text: string, active: boolean, speed = 60) {
  const [visible, setVisible] = useState("");

  useEffect(() => {
    if (!active) {
      setVisible("");
      return;
    }
    let index = 0;
    setVisible("");
    const timer = window.setInterval(() => {
      index += 1;
      setVisible(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, speed);
    return () => window.clearInterval(timer);
  }, [text, active, speed]);

  return visible;
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const selectedSet = useMemo(() => MESSAGE_SETS[Math.floor(Math.random() * MESSAGE_SETS.length)], []);
  const typedMessage = useTypewriter(selectedSet.message, opened);

  useEffect(() => () => {
    audioRef.current?.pause();
  }, []);
  const shareUrl = typeof window !== "undefined" ? window.location.href : "https://natalqr.manus.space";
  const qrUrl = useMemo(() => `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=12&data=${encodeURIComponent(shareUrl)}`, [shareUrl]);

  const openSurprise = () => {
    setOpened(true);
    const audio = audioRef.current;
    if (audio) {
      void audio.play().catch(() => undefined);
    }
  };

  return (
    <main className="christmas-page">
      <div className="snow snow-one" />
      <div className="snow snow-two" />
      <div className="glow glow-top" />
      <div className="glow glow-bottom" />

      <header className="topbar">
        <div className="brand"><span className="brand-mark"><Sparkles size={15} /></span><span>Natal <b>com carinho</b></span></div>
        <button className="qr-trigger" onClick={() => setShowQr((value) => !value)} aria-label="Mostrar QR Code"><QrCode size={18} /><span>Compartilhar</span></button>
      </header>

      <section className={`hero ${opened ? "is-open" : ""}`}>
        {!opened ? (
          <div className="intro-card">
            <div className="ornament"><span>✦</span><span>✧</span><span>✦</span></div>
            <p className="eyebrow">uma surpresa especial para você</p>
            <h1>O Natal fica mais bonito quando é <em>compartilhado.</em></h1>
            <button className="open-button" onClick={openSurprise}><Gift size={19} /> Abrir minha mensagem <span>→</span></button>
            <p className="hint">uma experiência feita com carinho</p>
          </div>
        ) : (
          <div className="message-card">
            <div className="card-topline"><span>25</span><span>DEZ</span><span>2026</span></div>
            <div className="message-icon"><Heart size={19} fill="currentColor" /></div>
            <p className="eyebrow">uma mensagem para você</p>
            <h1>Feliz <em>Natal!</em></h1>
            <div className="divider"><i /><span>✦</span><i /></div>
            <p className="typed-message">{typedMessage}<span className="cursor">|</span></p>
          </div>
        )}
      </section>

      <audio ref={audioRef} src={selectedSet.audio} preload="metadata" loop />

      {showQr && <div className="qr-modal-backdrop" onClick={() => setShowQr(false)}><div className="qr-modal" onClick={(event) => event.stopPropagation()}><button className="close-qr" onClick={() => setShowQr(false)}>×</button><QrCode size={23} /><h2>Compartilhe esta surpresa</h2><p>Escaneie ou envie este QR Code para alguém especial.</p><img src={qrUrl} alt="QR Code para abrir a mensagem de Natal" /><small>aponte a câmera do celular</small></div></div>}
    </main>
  );
}
