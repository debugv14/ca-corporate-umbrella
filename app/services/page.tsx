"use client";

import { Card } from "@/components/ui/card";
import {
  FileText,
  Calculator,
  Building2,
  TrendingUp,
  Shield,
  BookOpen,
  Users,
  FileCheck,
  Briefcase,
  PieChart,
  DollarSign,
  ClipboardCheck
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <FileText className="text-blue-900" size={32} />,
      title: "Tax Planning & Filing",
      description: "Comprehensive tax planning and filing services for individuals and businesses. Ensure compliance while maximizing your tax benefits."
    },
    {
      icon: <Calculator className="text-blue-900" size={32} />,
      title: "GST Services",
      description: "Complete GST registration, filing, and compliance services. Stay updated with all GST regulations and requirements."
    },
    {
      icon: <FileCheck className="text-blue-900" size={32} />,
      title: "Audit & Assurance",
      description: "Statutory, internal, and tax audits conducted with thoroughness and professionalism to ensure accuracy and compliance."
    },
    {
      icon: <BookOpen className="text-blue-900" size={32} />,
      title: "Bookkeeping & Accounting",
      description: "Maintain accurate financial records with our comprehensive bookkeeping and accounting services tailored to your business."
    },
    {
      icon: <Building2 className="text-blue-900" size={32} />,
      title: "Company Formation",
      description: "Complete assistance in company registration, incorporation, and compliance for starting your new business venture."
    },
    {
      icon: <TrendingUp className="text-blue-900" size={32} />,
      title: "Financial Consulting",
      description: "Expert financial advice and consulting to help you make informed decisions and achieve your business goals."
    },
    {
      icon: <PieChart className="text-blue-900" size={32} />,
      title: "Management Accounting",
      description: "Strategic management accounting services including budgeting, forecasting, and financial analysis for better decision-making."
    },
    {
      icon: <Shield className="text-blue-900" size={32} />,
      title: "Income Tax Returns",
      description: "Accurate preparation and filing of income tax returns for individuals, HUFs, firms, and companies with timely submission."
    },
    {
      icon: <Users className="text-blue-900" size={32} />,
      title: "Payroll Management",
      description: "Efficient payroll processing, salary structuring, and compliance with labor laws to streamline your HR operations."
    },
    {
      icon: <Briefcase className="text-blue-900" size={32} />,
      title: "Business Advisory",
      description: "Strategic business advisory services to help you grow your business, improve efficiency, and increase profitability."
    },
    {
      icon: <DollarSign className="text-blue-900" size={32} />,
      title: "Investment Advisory",
      description: "Professional investment planning and advisory services to help you build wealth and secure your financial future."
    },
    {
      icon: <ClipboardCheck className="text-blue-900" size={32} />,
      title: "Regulatory Compliance",
      description: "Ensure compliance with all regulatory requirements including ROC filings, annual returns, and statutory obligations."
    }
  ];

  return (
    <section id="services" className="py-5 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 mb-4">
            Comprehensive CA Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We offer a complete range of chartered accountancy services designed
            to meet all your financial and compliance needs under one roof.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-lg transition-shadow border-gray-200"
            >
              <div className="mb-1">{service.icon}</div>
              <h3 className="text-gray-900 mb-1">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
