import SmoothScroll from "@/components/ui/SmoothScroll";
import FloatingPetals from "@/components/ui/FloatingPetals";
// import MusicPlayer from "@/components/ui/MusicPlayer";
import HeroSection from "@/components/sections/HeroSection";
import EventsSection from "@/components/sections/EventsSection";
import CountdownSection from "@/components/sections/CountdownSection";
import InvitationSection from "@/components/sections/InvitationSection";
import GallerySection from "@/components/sections/GallerySection";
import FamilySection from "@/components/sections/FamilySection";
import LocationSection from "@/components/sections/LocationSection";
// import RSVPSection from "@/components/sections/RSVPSection";
import FinaleSection from "@/components/sections/FinaleSection";

export default function Home() {
  return (
    <SmoothScroll>
      <FloatingPetals count={16} />
      
      {/* <MusicPlayer /> */}
      <main className="flex flex-col">
        <HeroSection />
        <div className="h-6 sm:h-8 md:h-12 lg:h-16" />
        <EventsSection />
        <div className="h-6 sm:h-8 md:h-12 lg:h-16 " />
        <CountdownSection />
        <div className="h-6 sm:h-8 md:h-12 lg:h-16 " />
        <InvitationSection />
        <div className="h-6 sm:h-8 md:h-12 lg:h-16" />
        {/* <GallerySection />
        <div className="h-6 sm:h-8 md:h-12 lg:h-16" /> */}
        <FamilySection />
        <div className="h-6 sm:h-8 md:h-12 lg:h-16" />
        <LocationSection />
        <div className="h-6 sm:h-8 md:h-12 lg:h-16" />
        <FinaleSection />
      </main>
    </SmoothScroll>
  );
}
