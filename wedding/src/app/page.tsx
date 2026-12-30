"use client";
import { MotionConfig } from "motion/react";
import AutoScroll from "@/components/AutoScroll";
import BrideProfile from "@/components/BrideProfile";
import Ceremonies from "@/components/Ceremonies";
import Contact from "@/components/Contact";
import Countdown from "@/components/Countdown";
import Family from "@/components/Family";
import GroomProfile from "@/components/GroomProfile";
import Hero from "@/components/Hero";
import LoveStory from "@/components/LoveStory";
import MusicControl from "@/components/MusicControl";
import Navigation from "@/components/Navigation";
import RoyalFooter from "@/components/RoyalFooter";
import RoyalIntro from "@/components/RoyalIntro";
import Senders from "@/components/Senders";
import Venue from "@/components/Venue";
import WeddingGallery from "@/components/WeddingGallery";

export default function Page() {
  return (
    <MotionConfig reducedMotion="user">
      <RoyalIntro />
      <div id="site">
        <Navigation />
        <main>
          <Hero />
          <div className="paithani" aria-hidden />
          <div id="couple">
            <h2 className="sr-only">वधू-वर परिचय</h2>
            <BrideProfile />
            <div className="joining" aria-hidden><span>स्मिता</span><i>×</i><span>निलेश</span></div>
            <GroomProfile />
          </div>
          <LoveStory />
          <Countdown />
          <Ceremonies />
          <WeddingGallery />
          <div className="paithani" aria-hidden />
          <Venue />
          <Contact />
          <Family />
          <Senders />
        </main>
        <RoyalFooter />
        <MusicControl />
        <AutoScroll />
      </div>
    </MotionConfig>
  );
}