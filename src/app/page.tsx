"use client";
import { CTA } from "@/components/CTA";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { NavBar } from "@/components/Navbar";

export default function Home(){
  return (
    <main className="min-h-screen">
        <NavBar/>
        <Hero />
        <Features />
        <CTA />
        <Footer />
    </main>
  )
}