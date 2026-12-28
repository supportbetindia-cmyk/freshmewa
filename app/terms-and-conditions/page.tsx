import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage, { type PolicySection } from "@/components/PolicyPage";
import { pageMeta, routes, seo } from "@/lib/content";

export const metadata: Metadata = pageMeta(seo.terms, routes.terms);

const link = "font-semibold text-forest underline underline-offset-2 hover:text-gold";

const sections: PolicySection[] = [
  {
    title: "General Use",
    items: [
      "By using this website, you confirm that you are at least 18 years old or are using the website under the supervision of a parent or legal guardian.",
      "All content on this website is for informational purposes only and is subject to change without notice.",
    ],
  },
  {
    title: "User Responsibilities",
    items: [
      "Users agree not to misuse the website by knowingly introducing viruses, trojans, or other malicious material.",
      "You must not attempt to gain unauthorized access to the server, database, or any part of the site.",
    ],
  },
  {
    title: "Product & Service Descriptions",
    items: [
      "All efforts are made to ensure accuracy in product descriptions, images, pricing, and availability.",
      "However, we do not warrant that product descriptions or other content are complete, current, or error-free.",
    ],
  },
  {
    title: "Order Acceptance & Cancellation",
    items: [
      "Placing an order on this website does not constitute a confirmed order. We reserve the right to refuse or cancel any order for reasons including but not limited to product availability, pricing errors, or suspected fraud.",
      <>
        Once placed, orders may not be canceled or modified unless otherwise stated in our{" "}
        <Link href={routes.shipping} className={link}>Shipping & Returns Policy</Link>.
      </>,
    ],
  },
  {
    title: "Pricing and Payment",
    items: [
      "All prices are displayed in INR (₹) and are inclusive of all taxes (MRP).",
      "Payments can be made online through our secure payment gateway (Razorpay) or by Cash on Delivery where available. Pack offers apply to online payments only. The website is not liable for any payment gateway errors.",
    ],
  },
  {
    title: "Intellectual Property",
    items: [
      "All text, graphics, logos, images, and other materials on this website are the intellectual property of their respective owners and protected by copyright and trademark laws.",
      "Unauthorized use or duplication of any materials is prohibited.",
    ],
  },
  {
    title: "Limitation of Liability",
    items: [
      "We are not responsible for any indirect or consequential damages that may arise from the use or inability to use the website or the products purchased through it.",
      "Liability is limited to the value of the product purchased, if applicable.",
    ],
  },
  {
    title: "Modifications to Terms",
    items: ["These terms may be revised at any time without prior notice. Continued use of the site after changes implies acceptance of those changes."],
  },
  {
    title: "Governing Law",
    items: ["These terms shall be governed by and construed in accordance with the laws of India."],
  },
];

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms &"
      accent="Conditions"
      intro="These Terms and Conditions govern your use of the Fresh Mewa website (www.bestfreshmewa.com) and the purchase of products offered herein. By accessing or using this website, you agree to be bound by these terms. Please read them carefully."
      sections={sections}
    />
  );
}
