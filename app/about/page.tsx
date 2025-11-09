"use client";

import { motion, Variants } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SplitHeading } from "../stylings/split-text/page";
import { InfiniteLoading } from "../stylings/infinite-loading/page";

export default function About() {
  const features = [
    "Certified Chartered Accountant (ACA)",
    "4+ Years of Experience in Financial Services",
    "Expert in Taxation, Auditing & Compliance",
    "Personalized Financial Consulting",
    "Transparent and Ethical Practices",
    "Timely Delivery & Client Satisfaction",
  ];

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    },
  };


  return (
    <section
      id="about"
      className="min-h-screen bg-[#FAF8FB] flex items-start py-12 md:py-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-stretch">

          {/* Left Column – About Content */}
          <motion.div
            className="flex flex-col justify-center space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <div className="inline-block px-4 py-2 bg-[#E8DFF0] text-[#32012F] font-medium rounded-full w-fit shadow-sm">
              About Us
            </div>

            <div>
              {/* <h2 className="text-4xl font-extrabold text-[#32012F] mb-2 tracking-tight">
                AMRITA VERMA
              </h2> */}
              <SplitHeading text="AMRITA VERMA" />
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Chartered Accountant
              </h3>
            </div>

            <p className="text-gray-700 leading-relaxed text-[1.05rem]">
              <strong>CA Amrita Verma</strong> is a qualified Chartered Accountant (ACA)
              with over <strong>4 years of professional experience</strong> in financial,
              taxation, and compliance services. At <strong>Amrita & Co</strong>, we
              focus on providing <em>transparent</em>, <em>ethical</em>, and
              <em> client-focused</em> financial solutions tailored to the needs of
              individuals and businesses alike.
            </p>

            <p className="text-gray-700 leading-relaxed text-[1.05rem]">
              Our firm upholds a strong commitment to accuracy, professionalism, and
              timely delivery — ensuring every client receives precise, compliant, and
              growth-oriented financial guidance.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center gap-3 hover:translate-x-1 transition-transform duration-100"
                >
                  <CheckCircle2 className="text-[#32012F]" size={20} />
                  <span className="text-gray-800">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column – Firm Details Card */}
          <motion.div
            className="flex flex-col justify-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0, x: 60 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
            }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-center hover:-translate-y-1">
              <h4 className="text-2xl font-semibold text-[#32012F] mb-4 border-b pb-3">
                Firm Details
              </h4>
              <ul className="text-gray-700 space-y-3">
                <li>
                  <strong>Firm Name:</strong> Amrita & Co
                </li>
                <li>
                  <strong>Proprietor:</strong> CA Amrita Verma
                </li>
                <li>
                  <strong>FRN:</strong> 038166C
                </li>
                <li>
                  <strong>MRN:</strong> 484293
                </li>
                <li>
                  <strong>PAN:</strong> BUCPV0491H
                </li>
                <li>
                  <strong>Membership:</strong> ACA (Associate Member)
                </li>
                <li>
                  <strong>Address:</strong> 4/126, Vibhav Khand, Gomti Nagar,
                  Lucknow, Uttar Pradesh – 226010, India
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
