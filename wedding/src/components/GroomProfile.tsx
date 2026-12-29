import { Divider, Photo, Reveal, Unveil } from "./shared";

export default function GroomProfile() {
  return (
    <article className="profile groom">
      <div className="profile-text">
        <Reveal><p className="role">वर</p></Reveal>
        <h2><Unveil>चि. निलेश</Unveil></h2>
        <Reveal delay={0.15}><p className="degree" lang="en">MSc (Chemistry)</p></Reveal>
        <Divider />
        <Reveal delay={0.25}><p>श्री नरसिंगराव कल्लाप्पा पाटील, रा. किटवाड (होसूर), ता. चंदगड यांचे सुपुत्र.</p></Reveal>
      </div>
      <div className="profile-photo"><div className="arch"><Photo src="/images/groom-nilesh.jpg" alt="वर निलेश" position="50% 25%" /></div></div>
    </article>
  );
}
