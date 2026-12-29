import { FullScreenScrollFX } from "@/components/motion/FullScreenScrollFX";
import { ParallaxSolutions } from "@/components/motion/ParallaxSolutions";
import { ProcessCanvasSection } from "@/components/motion/ProcessCanvasSection";
import { ScrollMorphShowcase } from "@/components/motion/ScrollMorphShowcase";
import { StickyCurtainLayer } from "@/components/motion/StickyCurtainLayer";
import PartnersSection from "@/components/PartnersSection";
import ContactWithGlobe from "@/components/ui/contact-with-globe";

export default function HomePage() {
  return (
    <div className="relative flex flex-col overflow-x-clip bg-[#04060A]">
      <StickyCurtainLayer zIndex={10} elevated={false}>
        <FullScreenScrollFX />
      </StickyCurtainLayer>

      <StickyCurtainLayer zIndex={20} className="bg-white">
        <PartnersSection />
      </StickyCurtainLayer>

      <StickyCurtainLayer zIndex={30} className="bg-[#0A111E]">
        <ParallaxSolutions />
      </StickyCurtainLayer>

      <StickyCurtainLayer zIndex={40} className="bg-white">
        <ProcessCanvasSection />
      </StickyCurtainLayer>

      <StickyCurtainLayer zIndex={50} direction="horizontal" className="bg-[#08101C]">
        <ScrollMorphShowcase />
      </StickyCurtainLayer>

      <StickyCurtainLayer zIndex={75} direction="vertical" className="bg-[#070B14]">
        <section
          id="contact"
          className="rounded-t-[28px] bg-[#070B14] text-white sm:rounded-t-[36px]"
        >
          <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-28 lg:px-12">
            <ContactWithGlobe
              subtitle="Contact"
              title="Get in touch"
              description="Message or call our Udaipur team directly. Spin the globe to see where our clients work."
            />
          </div>
        </section>
      </StickyCurtainLayer>
      {/* Solid z-[74] 55vh dark runway paired with Footer's -mt-[155vh] so Footer starts sliding immediately after #contact finishes with zero dead scroll */}
      <div
        aria-hidden="true"
        className="relative z-[74] hidden h-[55vh] w-full bg-[#070B14] md:block"
      />
    </div>
  );
}
