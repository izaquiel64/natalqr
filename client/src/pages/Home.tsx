import { useEffect, useMemo, useRef, useState } from "react";
import { Gift, Heart, Music2, QrCode, Sparkles, Volume2, VolumeX } from "lucide-react";

const MESSAGE = "O Natal é tempo de renovar a esperança em cada coração, reacender sonhos e fortalecer a fé em dias melhores.\n\nEntre luzes, abraços e lembranças especiais, essa celebração inspira união, gratidão e amor verdadeiro.\n\nQue cada mensagem natalina seja um convite para cultivar alegria, paz e recomeços cheios de significado.";
const AUDIO_SRC = "/music/mensagem-natal-01.m4a";

function useTypewriter(text: string, active: boolean, speed = 30) {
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
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const typedMessage = useTypewriter(MESSAGE, opened);

  useEffect(() => () => {
    audioRef.current?.pause();
  }, []);
  const shareUrl = typeof window !== "undefined" ? window.location.href : "https://natalqr.manus.space";
  const qrUrl = useMemo(() => `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=12&data=${encodeURIComponent(shareUrl)}`, [shareUrl]);

  const openSurprise = () => {
    setOpened(true);
    const audio = audioRef.current;
    if (audio) {
      void audio.play().then(() => setMusicOn(true)).catch(() => setMusicOn(false));
    }
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) {
      audio.pause();
      setMusicOn(false);
    } else {
      void audio.play().then(() => setMusicOn(true)).catch(() => setMusicOn(false));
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

      <footer className="bottom-area">
        <div className="music-control">
          <button className={`sound-button ${musicOn ? "playing" : ""}`} onClick={toggleMusic} aria-label={musicOn ? "Pausar música" : "Tocar música"}>{musicOn ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
          <div><strong>Música desta mensagem</strong><span>{musicOn ? "tocando agora" : "toque para ativar"}</span></div>
          <Music2 className="music-note" size={17} aria-hidden="true" />
        </div>
        <p className="footer-note"><Music2 size={13} /> uma trilha escolhida para este momento</p>
      </footer>
      <audio ref={audioRef} src={AUDIO_SRC} preload="metadata" loop />

      {showQr && <div className="qr-modal-backdrop" onClick={() => setShowQr(false)}><div className="qr-modal" onClick={(event) => event.stopPropagation()}><button className="close-qr" onClick={() => setShowQr(false)}>×</button><QrCode size={23} /><h2>Compartilhe esta surpresa</h2><p>Escaneie ou envie este QR Code para alguém especial.</p><img src={qrUrl} alt="QR Code para abrir a mensagem de Natal" /><small>aponte a câmera do celular</small></div></div>}
    </main>
  );
}
