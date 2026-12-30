import { MessageCircle, Phone } from "lucide-react";
import { phones } from "@/data/wedding";
import { Reveal } from "./shared";
import { ShareOptions } from "./Share";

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
      <ShareOptions />
    </section>
  );
}