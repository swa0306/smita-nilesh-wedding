"use client";
import { useEffect, useState } from "react";
import { Copy, Download, MessageCircle, MessageSquare, Send, Share2 } from "lucide-react";
import { CARD, fullMessage, loadCard, shareWithCard, siteUrl } from "@/lib/share";
import { shareMessage } from "@/data/wedding";

async function copy() {
  try { await navigator.clipboard.writeText(fullMessage()); return true; }
  catch { window.prompt("हे निमंत्रण कॉपी करा:", fullMessage()); return false; }
}

export function ShareButton({ className = "btn" }: { className?: string }) {
  const [note, setNote] = useState("");
  useEffect(() => { void loadCard(); }, []);
  const share = async () => {
    if (await shareWithCard()) return;
    if (await copy()) setNote("निमंत्रण कॉपी झाले!");
    setTimeout(() => setNote(""), 3000);
  };
  return (
    <span className="share">
      <button type="button" className={className} onClick={share}><Share2 size={18} /> फोटोसह निमंत्रण पाठवा</button>
      <span role="status" className="share-note">{note}</span>
    </span>
  );
}

export function ShareOptions() {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => setUrl(siteUrl()), []);
  const e = encodeURIComponent;
  const full = url ? `${shareMessage}\n\n${url}` : shareMessage;
  const ext = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <div className="share-options">
      <ShareButton className="btn btn-gold" />
      <div className="actions">
        <a className="btn" href={`https://wa.me/?text=${e(full)}`} {...ext}><MessageCircle size={18} /> WhatsApp</a>
        <a className="btn" href={`https://t.me/share/url?url=${e(url)}&text=${e(shareMessage)}`} {...ext}><Send size={18} /> Telegram</a>
        <a className="btn" href={`sms:?&body=${e(full)}`}><MessageSquare size={18} /> SMS</a>
        <button type="button" className="btn" onClick={async () => { if (await copy()) { setCopied(true); setTimeout(() => setCopied(false), 3000); } }}>
          <Copy size={18} /> {copied ? "कॉपी झाले!" : "कॉपी करा"}
        </button>
        <a className="btn" href={CARD} download="smita-nilesh-invitation.jpg"><Download size={18} /> पत्रिका फोटो</a>
      </div>
    </div>
  );
}