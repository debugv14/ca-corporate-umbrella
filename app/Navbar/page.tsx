"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Imperial_Script } from "next/font/google";
import { BookConsultationModal } from "../utils/bookConsultantModal"; // 👈 import modal

const imperial = Imperial_Script({ subsets: ["latin"], weight: "400" });

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // 👈 for modal visibility

  return (
    <>
      <nav className="border-b bg-white shadow-sm fixed w-full z-50 top-0">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          
          {/* Logo / Brand */}
          <Link
            href="/"
            className={`text-4xl font-bold ${imperial.className}`}
          >
            ca-amrita
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 text-[#32012F] font-medium">
            <Link href="/about" className="hover:bg-[#F3E8F1] rounded-md px-2 py-1 transition-colors">About</Link>
            <Link href="/services" className="hover:bg-[#F3E8F1] rounded-md px-2 py-1 transition-colors">Services</Link>
            <Link href="/resources" className="hover:bg-[#F3E8F1] rounded-md px-2 py-1 transition-colors">Resources</Link>
            <Link href="/testimonials" className="hover:bg-[#F3E8F1] rounded-md px-2 py-1 transition-colors">Testimonials</Link>
            <Link href="/contact" className="hover:bg-[#F3E8F1] rounded-md px-2 py-1 transition-colors">Contact</Link>
          </div>

          {/* Call to Action */}
          <div className="hidden md:flex text-[#32012F]">
            <Button
              onClick={() => setIsModalOpen(true)} // 👈 open modal
              className="bg-[#32012F] text-white hover:bg-[#4b1a49] transition-colors"
            >
              Book a Consultation
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-white border-t shadow-sm">
            <div className="flex flex-col space-y-2 py-3 px-6 text-gray-700">
              <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
              <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
              <Link href="/services" onClick={() => setIsOpen(false)}>Services</Link>
              <Link href="/resources" onClick={() => setIsOpen(false)}>Resources</Link>
              <Link href="/testimonials" onClick={() => setIsOpen(false)}>Testimonials</Link>
              <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>

              {/* Mobile CTA Button */}
              <Button
                className="mt-2 bg-[#32012F] text-white hover:bg-[#4b1a49]"
                onClick={() => {
                  setIsModalOpen(true);
                  setIsOpen(false);
                }}
              >
                Book a Consultation
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* 👇 Modal component - always available globally */}
      <BookConsultationModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  );
}
