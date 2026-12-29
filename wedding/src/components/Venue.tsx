"use client";
import { LocateFixed, Map, MapPin, Navigation2 } from "lucide-react";
import { venue } from "@/data/wedding";
import { directionsUrl, mapUrl, useLocationDirections } from "@/hooks/useLocationDirections";
import { VenueArt } from "./art";
import { Reveal } from "./shared";

export default function Venue() {
  const { status, message, url, locate } = useLocationDirections();
  const ext = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <section id="venue" className="venue">
      <div className="venue-art dark-emerald"><Reveal><VenueArt /></Reveal></div>
      <div className="venue-text paper">
        <Reveal>
          <p className="venue-welcome">आपले स्वागत आहे!</p>
          <h2>विवाह स्थळ</h2>
          <address><MapPin size={28} aria-hidden /><span><strong>{venue.name}</strong>{venue.lines.map((l) => <span key={l}>{l}</span>)}</span></address>
          <div className="actions">
            <a className="btn btn-solid" href={directionsUrl} {...ext}><Navigation2 size={18} /> GET DIRECTIONS</a>
            <a className="btn" href={mapUrl} {...ext}><Map size={18} /> Open Google Maps</a>
            <button type="button" className="btn" onClick={locate} disabled={status === "loading"}><LocateFixed size={18} /> माझे सध्याचे स्थान वापरा</button>
          </div>
          <p role="status" className="geo-note">{message}</p>
          {status === "ready" && <a className="geo-link" href={url} {...ext}>तुमच्या स्थानापासून मार्ग उघडा</a>}
        </Reveal>
      </div>
    </section>
  );
}
