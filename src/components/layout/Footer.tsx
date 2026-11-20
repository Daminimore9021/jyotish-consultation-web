"use client";

import Link from "next/link";
import { Facebook, Twitter, Instagram, Youtube } from "@/components/ui/SocialIcons";
import { AstroLogo } from "@/components/ui/AstroLogo";

export default function Footer() {
  return (
    <footer className="bg-[#05010B] pt-16 pb-8 border-t border-white/10 text-white relative">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="md:col-span-1">
            <Link href="/" className="inline-block mb-6 group">
              <AstroLogo className="w-12 h-12 group-hover:scale-105 transition-transform duration-500 mx-auto md:mx-0" />
            </Link>
            <p className="text-[10px] text-text-secondary leading-relaxed font-light text-center md:text-left max-w-xs mx-auto md:mx-0">
              Jai Satyguru Jyotish — Authentic Vedic Janam Kundli, planetary analysis, and personal guidance with Vinod Kumar Joshi.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-[10px] uppercase tracking-widest font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-[10px] text-text-secondary font-light text-center md:text-left">
              <li><Link href="/kundli" className="hover:text-primary transition-colors text-accent font-medium">Free Janam Kundli</Link></li>
              <li><Link href="/astrologers" className="hover:text-primary transition-colors">Consult Vinod Kumar Joshi (Chat & Call)</Link></li>
              <li><Link href="/bookings" className="hover:text-primary transition-colors">My Appointments</Link></li>
              <li><Link href="/readings" className="hover:text-primary transition-colors">Vedic Readings</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Jai Satyguru Jyotish</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-[10px] uppercase tracking-widest font-semibold mb-6">Address</h4>
            <ul className="space-y-3 text-[10px] text-text-secondary font-light text-center md:text-left">
              <li>Texas United States</li>
              <li>New York</li>
              <li className="text-primary mt-4">123-456-7890</li>
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-[10px] uppercase tracking-widest font-semibold mb-6">Follow Us</h4>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                <Facebook className="w-3 h-3 text-white" />
              </div>
              <div className="w-6 h-6 rounded-full bg-sky-500 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                <Twitter className="w-3 h-3 text-white" />
              </div>
              <div className="w-6 h-6 rounded-full bg-pink-600 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                <Instagram className="w-3 h-3 text-white" />
              </div>
              <div className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                <Youtube className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[9px] text-text-secondary font-light">
          <div>© 2026 Jai Satyguru Jyotish. All Rights Reserved.</div>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary transition-colors">Terms & Conditions</Link>
            <Link href="#" className="hover:text-primary transition-colors">Shipping Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
