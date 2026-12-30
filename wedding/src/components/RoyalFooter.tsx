import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { Mandala, Reveal } from "./shared";
import { ShareButton } from "./Share";

export default function RoyalFooter() {
  return (
    <footer className="footer dark-burgundy">
      <div className="footer-mandala"><Mandala /></div>
      <Reveal className="ganpati-ring small"><Image src="/images/ganpati-bappa.png" alt="श्री गणपती बाप्पा" width={200} height={200} /></Reveal>
      <Reveal><h2 className="foil">स्मिता <span aria-label="आणि">❤️</span> निलेश</h2></Reveal>
      <Reveal className="footer-lines"><p>नव्या नात्याची...</p><p>नव्या स्वप्नांची...</p><p>सुंदर सुरुवात!</p></Reveal>
      <Reveal><p>आपली उपस्थिती आणि आशीर्वाद हीच आमच्यासाठी अनमोल भेट!</p><p className="samast">समस्त पाटील, होडगे आणि नांदवडेकर परिवार.</p><p className="intro-date">२४ जानेवारी २०२७</p></Reveal>
      <div className="actions"><ShareButton /><a className="btn" href="#invitation"><ArrowUp size={18} /> वर जा</a></div>
    </footer>
  );
}