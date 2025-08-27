import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import University from "./components/University";
import Contact from "./components/Contact";
import Footer from "./components/footer";


export default function App() {
  return (
    <div className="bg-[#0f172a] text-white">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-12 space-y-24">
        <Hero />
        <Projects />
        <University />
        <Contact />
           <Footer />
     
      </main>
    </div>
  );
}
