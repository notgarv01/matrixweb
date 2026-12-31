import { FullScreenScrollFX } from "@/components/motion/FullScreenScrollFX";
import { CompanyWorthShowcase } from "@/components/motion/CompanyWorthShowcase";
import { ParallaxSolutions } from "@/components/motion/ParallaxSolutions";
import { ProcessCanvasSection } from "@/components/motion/ProcessCanvasSection";
import { ScrollMorphShowcase } from "@/components/motion/ScrollMorphShowcase";
import { StickyCurtainLayer } from "@/components/motion/StickyCurtainLayer";
import PartnersSection from "@/components/PartnersSection";
import ContactWithGlobe from "@/components/ui/contact-with-globe";

export default function HomePage() {
  return (
    <div className="mono-surface-dark relative flex flex-col overflow-x-clip bg-[#04060A]">
      <StickyCurtainLayer zIndex={10} elevated={false}>
        <FullScreenScrollFX />
      </StickyCurtainLayer>

      <StickyCurtainLayer zIndex={15} className="bg-[#07090E]">
        <CompanyWorthShowcase />
      </StickyCurtainLayer>

      <StickyCurtainLayer zIndex={20} className="bg-white">
        <PartnersSection />
      </StickyCurtainLayer>

      <StickyCurtainLayer zIndex={30} className="mono-surface-dark bg-[#0A111E]">
        <ParallaxSolutions />
      </StickyCurtainLayer>

      <StickyCurtainLayer zIndex={40} className="bg-white">
        <ProcessCanvasSection />
      </StickyCurtainLayer>

      {/* Horizontal curtain temporarily commented out — vertical reveal active */}
      <StickyCurtainLayer zIndex={50} direction="vertical" className="mono-surface-dark bg-[#08101C]">
        <ScrollMorphShowcase />
      </StickyCurtainLayer>

      <StickyCurtainLayer zIndex={75} direction="vertical" className="mono-surface-dark bg-[#070B14]">
        <section
          id="contact"
          className="mono-surface-dark rounded-t-[28px] bg-[#070B14] text-white sm:rounded-t-[36px]"
        >
          <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-28 lg:px-12">
            <ContactWithGlobe />
          </div>
        </section>
      </StickyCurtainLayer>
      {/* Horizontal footer wipe runway temporarily commented out (paired with Footer vertical mode)
      <div
        aria-hidden="true"
        className="mono-surface-dark relative z-[74] hidden h-[55vh] w-full bg-[#070B14] md:block"
      />
      */}
    </div>
  );
}
