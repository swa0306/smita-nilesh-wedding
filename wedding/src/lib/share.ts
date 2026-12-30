import { shareMessage } from "@/data/wedding";

export const CARD = "/images/preview.jpg";
let card: File | null = null;

/** click आधीच फोटो तयार ठेवतो; नाहीतर फोन share अडवू शकतो. */
export async function loadCard() {
  if (card) return;
  try {
    const res = await fetch(CARD);
    if (res.ok) card = new File([await res.blob()], "smita-nilesh-invitation.jpg", { type: "image/jpeg" });
  } catch { /* फोटो नसेल तर फक्त संदेश जाईल */ }
}

export const siteUrl = () => window.location.origin + window.location.pathname;
export const fullMessage = () => `${shareMessage}\n\n${siteUrl()}`;

/** false = या ब्राउझरमध्ये share सुविधा नाही. */
export async function shareWithCard() {
  if (!navigator.share) return false;
  const text = fullMessage();
  const withFile = card && navigator.canShare?.({ files: [card] });
  try {
    await navigator.share(withFile ? { files: [card as File], text } : { text });
  } catch (e) {
    return (e as Error).name === "AbortError";
  }
  return true;
}