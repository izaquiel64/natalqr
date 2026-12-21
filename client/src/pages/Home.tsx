import { useEffect, useMemo, useRef, useState } from "react";
import { Gift, Heart, Music2, QrCode, Sparkles, Volume2, VolumeX } from "lucide-react";

const DEFAULT_MESSAGE = `Que o seu Natal seja iluminado por carinho, paz e bons encontros.\n\nQue cada detalhe desta época aqueça o seu coração e que o novo ano chegue cheio de motivos para sorrir.\n\nCom carinho,\nIzaquiel`;

function useTypewriter(text: string, active: boolean, speed = 34) {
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

function useChristmasMusic(isPlaying: boolean) {
  const audioRef = useRef<AudioContext | null>(null);
  const timersRef = useRef<number[]>([]);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!isPlaying) {
      timersRef.current.forEach(window.clearTimeout);
      timersRef.current = [];
      return;
    }

    const AudioCtx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = audioRef.current ?? new AudioCtx();
    audioRef.current = ctx;
    void ctx.resume();
    setStarted(true);

    const notes = [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 440.0, 349.23];
    let step = 0;
    const playNote = () => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[step % notes.length];
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.8);
      step += 1;
      timersRef.current.push(window.setTimeout(playNote, 620));
    };
    playNote();

    return () => {
      timersRef.current.forEach(window.clearTimeout);
      timersRef.current = [];
    };
  }, [isPlaying]);

  return { started };
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const typedMessage = useTypewriter(DEFAULT_MESSAGE, opened);
  const { started } = useChristmasMusic(musicOn && opened);
  const shareUrl = typeof window !== "undefined" ? window.location.href : "https://natalqr.manus.space";
  const qrUrl = useMemo(() => `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=12&data=${encodeURIComponent(shareUrl)}`, [shareUrl]);

  const openSurprise = () => {
    setOpened(true);
    setMusicOn(true);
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
            <p className="intro-copy">Preparamos uma pequena mensagem para aquecer seu coração. Coloque o som e abra quando estiver pronto.</p>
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
            <div className="message-footer"><span>com carinho,</span><strong>Izaquiel</strong></div>
          </div>
        )}
      </section>

      <footer className="bottom-area">
        <div className="music-control">
          <button className={`sound-button ${musicOn ? "playing" : ""}`} onClick={() => setMusicOn((value) => !value)} aria-label={musicOn ? "Pausar música" : "Tocar música"}>{musicOn ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
          <div><strong>{musicOn ? "Uma trilha para este momento" : "Música natalina"}</strong><span>{started && musicOn ? "tocando suavemente" : "toque para ativar"}</span></div>
          <div className="equalizer" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        </div>
        <p className="footer-note"><Music2 size={13} /> deixe a magia do Natal tocar</p>
      </footer>

      {showQr && <div className="qr-modal-backdrop" onClick={() => setShowQr(false)}><div className="qr-modal" onClick={(event) => event.stopPropagation()}><button className="close-qr" onClick={() => setShowQr(false)}>×</button><QrCode size={23} /><h2>Compartilhe esta surpresa</h2><p>Escaneie ou envie este QR Code para alguém especial.</p><img src={qrUrl} alt="QR Code para abrir a mensagem de Natal" /><small>aponte a câmera do celular</small></div></div>}
    </main>
  );
}
