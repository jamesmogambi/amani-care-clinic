"use client";

import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    number: "01",
    question: "How do I book an appointment at Amani Care?",
    answer: "You can book an appointment through our online booking system on the Appointments page, by calling our main line at +254 701 694 004, or by visiting our medical center in person. Our scheduling team is available Monday through Friday, 8 AM to 6 PM, and Saturday 9 AM to 4 PM."
  },
  {
    number: "02",
    question: "What insurance plans do you accept?",
    answer: "We accept most major insurance providers including NHIF, AAR, Jubilee, Britam, UAP, and many others. Please contact our billing department or check with your insurance provider to confirm coverage before your visit."
  },
  {
    number: "03",
    question: "What should I bring to my first appointment?",
    answer: "Please bring a valid photo ID, your insurance card, a list of current medications, any previous medical records or test results, and a list of questions or concerns you'd like to discuss with your doctor."
  },
  {
    number: "04",
    question: "Do you offer telemedicine or virtual consultations?",
    answer: "Yes, we offer telemedicine appointments for follow-up visits, medication management, and certain types of consultations. Please contact our scheduling team to determine if your visit type is appropriate for a virtual appointment."
  },
  {
    number: "05",
    question: "What are your emergency room hours and location?",
    answer: "Our emergency department is open 24/7, 365 days a year. It is located at our main medical center at 123 Medical Center Drive, Nairobi. For life-threatening emergencies, please call +254 701 694 005 or proceed directly to the ER."
  },
  {
    number: "06",
    question: "How can I access my medical records?",
    answer: "You can access your medical records through our patient portal, by submitting a written request to our medical records department, or by calling +254 701 694 004. Please allow 3-5 business days for record requests."
  },
  {
    number: "07",
    question: "What payment methods do you accept?",
    answer: "We accept cash, major credit cards (Visa, Mastercard, American Express), mobile money (M-Pesa, Airtel Money), and bank transfers. Payment plans are available for eligible patients - please contact our billing department."
  },
  {
    number: "08",
    question: "Can I get a referral to a specialist?",
    answer: "Yes, our primary care physicians can provide referrals to our in-house specialists or to external specialists as needed. Please schedule an appointment with a primary care doctor to discuss your referral needs."
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <div className="page-title">
        <div className="heading">
          <div className="container">
            <div className="row d-flex justify-content-center text-center">
              <div className="col-lg-8">
                <h1 className="heading-title">Frequently Asked Questions</h1>
                <p className="mb-0">
                  Find answers to common questions about our medical services, appointments, insurance, and more.
                </p>
              </div>
            </div>
          </div>
        </div>
        <nav className="breadcrumbs">
          <div className="container">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li className="current">FAQ</li>
            </ol>
          </div>
        </nav>
      </div>

      <section id="faq" className="faq section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="faq-wrapper">
                {faqs.map((faq, index) => (
                  <div
                    key={faq.number}
                    className={`faq-item ${openIndex === index ? "faq-active" : ""}`}
                    data-aos="fade-up"
                    data-aos-delay={150 + index * 50}
                  >
                    <div className="faq-header" onClick={() => setOpenIndex(openIndex === index ? -1 : index)}>
                      <span className="faq-number">{faq.number}</span>
                      <h4>{faq.question}</h4>
                      <div className="faq-toggle">
                        <i className="bi bi-plus"></i>
                        <i className="bi bi-dash"></i>
                      </div>
                    </div>
                    <div className="faq-content">
                      <div className="content-inner">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}