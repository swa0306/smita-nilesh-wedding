"use client";
import { useState } from "react";
import { venue } from "@/data/wedding";

const dest = encodeURIComponent(venue.mapQuery);
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${dest}`;
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${dest}`;

export function useLocationDirections() {
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("");

  const fail = (text: string) => { setStatus("error"); setMessage(text); };

  const locate = () => {
    if (!navigator.geolocation) return fail("या ब्राउझरमध्ये स्थान सुविधा नाही. कृपया “GET DIRECTIONS” बटण वापरा.");
    setStatus("loading");
    setMessage("तुमचे स्थान शोधत आहोत...");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const u = `${directionsUrl}&origin=${coords.latitude},${coords.longitude}`;
        setUrl(u);
        setStatus("ready");
        setMessage("स्थान मिळाले. नकाशा उघडला नसेल तर खालील दुव्यावर टॅप करा.");
        window.open(u, "_blank", "noopener,noreferrer");
      },
      (err) => fail(err.code === err.PERMISSION_DENIED
        ? "हरकत नाही! स्थान परवानगी न देताही “GET DIRECTIONS” बटणाने मार्ग पाहता येईल."
        : "स्थान मिळू शकले नाही. कृपया “GET DIRECTIONS” बटण वापरा."),
      { timeout: 10000 },
    );
  };
  return { status, message, url, locate };
}
