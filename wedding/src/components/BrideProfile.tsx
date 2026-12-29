import { Divider, Photo, Reveal, Unveil } from "./shared";

export default function BrideProfile() {
  return (
    <article className="profile bride paper">
      <div className="profile-photo"><div className="arch"><Photo src="/images/bride-smita.jpg" alt="वधू स्मिता" position="50% 30%" /></div></div>
      <div className="profile-text">
        <Reveal><p className="role">वधू</p></Reveal>
        <h2><Unveil>चि. सौ. कां. स्मिता</Unveil></h2>
        <Reveal delay={0.15}><p className="degree" lang="en">B. Pharmacy</p></Reveal>
        <Divider />
        <Reveal delay={0.25}><p>कै. आनंदराव गुंडू पाटील व श्रीमती शेवंता आनंदराव पाटील, हरळी बु. यांची नात.</p></Reveal>
      </div>
    </article>
  );
}
