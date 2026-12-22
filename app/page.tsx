"use client";

import { MotionConfig } from "framer-motion";

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Education from "@/components/Education";
import RecentProjects from "@/components/RecentProjects";
import Clients from "@/components/Clients";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <AboutMe />
        <Experience />
        <Certifications />
        <Education />
        <RecentProjects />
        <Clients />
      </main>
      <Footer />
    </MotionConfig>
  );
};

export default Home;
