import { MessageCircle, Phone } from "lucide-react";
import { phones, shareMessage } from "@/data/wedding";
import { Reveal, ShareButton } from "./shared";

export default function Contact() {
  return (
    <section className="contact dark-burgundy">
      <h2 className="foil">मोबाईल संपर्क</h2>
      <div className="contact-grid">
        {phones.map((p, i) => (
          <Reveal key={p} delay={i * 0.15} className="contact-item">
            <p className="phone">{p}</p>
            <div className="actions">
              <a className="btn" href={`tel:${p}`}><Phone size={18} /> Call Now</a>
              <a className="btn" href={`https://wa.me/91${p}?text=${encodeURIComponent("नमस्कार! स्मिता आणि निलेश यांच्या विवाह सोहळ्याबद्दल संपर्क करत आहे.")}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> WhatsApp</a>
            </div>
          </Reveal>
        ))}
      </div>
      <ShareButton className="btn btn-gold" />
      <a className="wa-share" href={`https://wa.me/?text=${encodeURIComponent(shareMessage)}`} target="_blank" rel="noopener noreferrer">WhatsApp वर निमंत्रण पाठवा</a>
    </section>
  );
}
