import type { Metadata } from "next";
import PolicyPage, { type PolicySection } from "@/components/PolicyPage";
import { pageMeta, routes, seo } from "@/lib/content";

export const metadata: Metadata = pageMeta(seo.privacy, routes.privacy);

const sections: PolicySection[] = [
  {
    title: "Information We Collect",
    intro: "We may collect the following types of information:",
    items: [
      <><strong className="font-semibold text-forest">Personal Information:</strong> Name, phone number, email address, billing/shipping address.</>,
      <><strong className="font-semibold text-forest">Payment Information:</strong> Used to process orders securely through third-party payment gateways.</>,
      <><strong className="font-semibold text-forest">Technical Information:</strong> IP address, browser type, device information, and usage data via cookies or similar technologies.</>,
    ],
  },
  {
    title: "How We Use Your Information",
    items: [
      "To process and deliver orders.",
      "To send transactional communications such as order updates or shipping alerts.",
      "To respond to customer inquiries or service requests.",
      "To improve website functionality, services, and user experience.",
      "For marketing purposes (only with your explicit consent).",
    ],
  },
  {
    title: "Data Sharing",
    items: [
      "We do not sell, rent, or trade your personal data.",
      "We may share necessary information with third-party service providers such as payment gateways, delivery partners, or IT service providers — only to fulfill your order or maintain the website.",
      "Personal information may be disclosed if required by law or legal proceedings.",
    ],
  },
  {
    title: "Data Security",
    items: [
      "We implement reasonable security measures to protect your data from unauthorized access, alteration, or disclosure.",
      "However, no online transmission is 100% secure. You acknowledge this risk when using the site.",
    ],
  },
  {
    title: "Cookies and Tracking Technologies",
    items: [
      "Cookies are used to personalize your experience, analyze site traffic, and provide relevant ads.",
      "You can manage or disable cookies via your browser settings, although this may affect site functionality.",
    ],
  },
  {
    title: "Third-Party Links",
    items: ["This website may contain links to third-party websites. We are not responsible for the privacy practices or content of those websites."],
  },
  {
    title: "Your Rights",
    items: ["You may request access to or correction of your personal data.", "You may opt out of marketing communications at any time."],
  },
  {
    title: "Changes to This Policy",
    items: ["This privacy policy may be updated periodically. Continued use of the website after changes indicates acceptance of the revised policy."],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Privacy"
      accent="Policy"
      intro="This Privacy Policy outlines how personal information is collected, used, and safeguarded when you interact with the Fresh Mewa website. By accessing or using the website, you agree to the practices described below."
      sections={sections}
    />
  );
}
