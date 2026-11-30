import Hero from "../../modules/landing-page/hero";
import AboutUs from "../../modules/landing-page/about-us";
import Theme from "../../modules/landing-page/theme";
import Sponsor from "@/src/modules/landing-page/sponsor";
import Events from "../../modules/landing-page/events";
// import SponsorCta from "../../modules/landing-page/sponsor-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutUs />
      <Theme />
      <Gallery/>
      <Events />
      <Sponsor/>
      {/* <SponsorCta /> */}
    </>
  );
}
