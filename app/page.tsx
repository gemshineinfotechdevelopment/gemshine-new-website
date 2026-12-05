import About from "@/components/About";
import Contact from "@/components/Contact";
import CTA from "@/components/CTA";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Protect from "@/components/Protect";
import Services from "@/components/Services";
import Why from "@/components/Why";

export default function Page() {
  return <main id="main"><Hero /><About /><Services /><Protect /><Why /><Process /><CTA /><Contact /></main>;
}
