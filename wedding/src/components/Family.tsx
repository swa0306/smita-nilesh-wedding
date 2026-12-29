import { hosts, wellwishers } from "@/data/wedding";
import { Reveal } from "./shared";

export default function Family() {
  return (
    <section className="family paper">
      <h2 className="sr-only">कुटुंब</h2>
      <Reveal className="family-col hosts"><h3>आपले नम्र:</h3><ul>{hosts.map((n) => <li key={n}>{n}</li>)}</ul></Reveal>
      <div className="family-rule" aria-hidden />
      <Reveal className="family-col" delay={0.15}><h3>आपले स्नेहांकित:</h3><ul>{wellwishers.map((n) => <li key={n}>{n}</li>)}</ul></Reveal>
      <p className="samast">समस्त – पाटील, होडगे, नांदवडेकर परिवार, अखिल मित्र मंडळी.</p>
    </section>
  );
}
