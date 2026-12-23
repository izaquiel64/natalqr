import { useMemo, useState } from "react";
import { Gift, Heart, QrCode, Sparkles } from "lucide-react";

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const shareUrl = typeof window !== "undefined" ? window.location.href : "https://natalqr.manus.space";
  const qrUrl = useMemo(() => `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=12&data=${encodeURIComponent(shareUrl)}`, [shareUrl]);

  const openSurprise = () => {
    setOpened(true);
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
            <p className="eyebrow">mensagem personalizada</p>
            <h1>Seu <em>cartão</em></h1>
            <div className="divider"><i /><span>✦</span><i /></div>
            <p className="typed-message empty-message">A mensagem que você enviar será colocada aqui, aparecendo letra por letra.</p>
          </div>
        )}
      </section>

      {showQr && <div className="qr-modal-backdrop" onClick={() => setShowQr(false)}><div className="qr-modal" onClick={(event) => event.stopPropagation()}><button className="close-qr" onClick={() => setShowQr(false)}>×</button><QrCode size={23} /><h2>Compartilhe esta surpresa</h2><p>Escaneie ou envie este QR Code para alguém especial.</p><img src={qrUrl} alt="QR Code para abrir a mensagem de Natal" /><small>aponte a câmera do celular</small></div></div>}
    </main>
  );
}
