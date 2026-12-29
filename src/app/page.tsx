import type { Metadata } from "next";
import Cloth from "@/components/cloth/Cloth";
import Booking from "@/components/site/Booking";
import Breathe from "@/components/site/Breathe";
import Footer from "@/components/site/Footer";
import Hero from "@/components/site/Hero";
import Navbar from "@/components/site/Navbar";
import Practices from "@/components/site/Practices";
import {
  Begin,
  Name,
  Questions,
  Teacher,
  Testimonials,
  Why,
} from "@/components/site/Sections";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Cloth />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Name />
        <Practices />
        <Breathe />
        <Why />
        <Teacher />
        <Testimonials />
        <Begin />
        <Booking />
        <Questions />
      </main>
      <Footer cloth />
    </>
  );
}
