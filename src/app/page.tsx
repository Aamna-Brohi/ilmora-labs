import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Introduction from "@/components/sections/Introduction";
import Services from "@/components/sections/Services";
import Products from "@/components/sections/Products";
import Impact from "@/components/sections/Impact";
import WhyIlmora from "@/components/sections/WhyIlmora";
import Industries from "@/components/sections/Industries";
import About from "@/components/sections/About";
import Team from "@/components/sections/Team";
import Contact from "@/components/sections/Contact";

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded focus:bg-amber focus:px-4 focus:py-2 focus:font-bold focus:text-navy">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero /><Introduction /><Services /><Products /><Impact /><WhyIlmora /><Industries /><About /><Team /><Contact />
      </main>
      <Footer />
    </>
  );
}
