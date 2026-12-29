import { CalendarPlus } from "lucide-react";
import { events } from "@/data/wedding";
import { HaldiArt, MandapArt } from "./art";
import { Divider, Reveal } from "./shared";

export default function Ceremonies() {
  return (
    <section id="events">
      <h2 className="sr-only">सोहळे</h2>
      <p className="label events-label paper">THE CELEBRATION</p>
      {events.map((e, i) => (
        <article key={e.id} className={`event ${e.id} ${i ? "dark-burgundy" : "paper"}`}>
          <Reveal className="event-art">{e.id === "haldi" ? <HaldiArt /> : <MandapArt />}</Reveal>
          <div className="event-text">
            <Reveal><h3>{e.title}</h3></Reveal>
            <Divider />
            <Reveal delay={0.2} className="timeline"><p>{e.date}</p><p>{e.time}</p></Reveal>
            <a className="btn" href={e.ics} download={`smita-nilesh-${e.id}.ics`}><CalendarPlus size={18} /> कॅलेंडरमध्ये जोडा</a>
          </div>
        </article>
      ))}
    </section>
  );
}
