import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { STORE_INFO } from "../../../data/storeData";

type PolicyItem = {
  id: string;
  title: string;
  body?: string[];
  subItems?: { label: string; text: string }[];
};

type PolicyGroup = {
  id: string;
  heading: string;
  items: PolicyItem[];
};

const POLICY_GROUPS: PolicyGroup[] = [
  {
    id: "terms-and-conditions",
    heading: "Terms and Conditions",
    items: [
      {
        id: "section-1",
        title: "1. Introduction and Acceptance",
        body: [
          "Welcome to KUYENI. These Terms and Conditions govern your use of our website, WhatsApp store, Instagram store and all orders placed with us. By accessing our platform or placing an order, you agree to be bound by these Terms, our Privacy Policy and Return Policy.",
        ],
      },
      {
        id: "section-2",
        title: "2. Eligibility",
        body: [
          "You must be at least 18 years old to place an order. You are responsible for maintaining the confidentiality of your account and all activities under your account.",
        ],
      },
      {
        id: "section-3",
        title: "3. Products, Authenticity and Pricing",
        subItems: [
          {
            label: "3.1",
            text: "All products sold by KUYENI are 100% genuine and sourced from authorized distributors.",
          },
          {
            label: "3.2",
            text: "Product images are for illustrative purposes only. Actual colour may vary slightly due to lighting and device screen resolution.",
          },
          {
            label: "3.3",
            text: "Prices are listed in Nigerian Naira (₦) and are subject to change without notice. Prices exclude delivery fees unless stated otherwise.",
          },
          {
            label: "3.4",
            text: "All product listings are invitations to treat and not binding offers. We reserve the right to cancel any order due to pricing error, stock error or suspected fraudulent activity.",
          },
        ],
      },
      {
        id: "section-4",
        title: "4. Order Acceptance",
        subItems: [
          {
            label: "4.1",
            text: "An order is only accepted after we confirm via phone call or WhatsApp and issue an Order ID.",
          },
          {
            label: "4.2",
            text: "We reserve the right to cancel bulk orders, reseller orders, orders using invalid promo codes, or orders with suspected fraud.",
          },
          {
            label: "4.3",
            text: "If a product becomes out of stock after payment due to inventory error or supplier failure, our obligation is limited to a full refund within 5 to 7 working days or an offer of an equivalent replacement at the same price.",
          },
        ],
      },
      {
        id: "section-5",
        title: "5. Payment Terms",
        body: ["5.1 Within Port Harcourt: 30% Commitment Fee"],
        subItems: [
          {
            label: "a)",
            text: "All Port Harcourt Payment on Delivery orders require a 30% non-refundable commitment fee to confirm the order and book a rider.",
          },
          {
            label: "b)",
            text: "This commitment fee is part of your total payment and not an extra charge. It covers order processing and logistics booking.",
          },
          {
            label: "c)",
            text: "Example: For an item of ₦20,000, you pay ₦6,000 commitment fee now to confirm, and pay the balance of ₦14,000 when the rider arrives and you inspect the item.",
          },
          {
            label: "d)",
            text: "The 30% commitment fee is non-refundable if the customer cancels after dispatch, provides a wrong address, has an unreachable phone number, or refuses delivery without a valid manufacturing defect.",
          },
          {
            label: "e)",
            text: "If KUYENI fails to deliver the order, the 30% commitment fee is 100% refundable.",
          },
          {
            label: "5.2",
            text: "Outside Port Harcourt (Nationwide): All orders outside Port Harcourt require 100% prepayment via Paystack or Bank Transfer before dispatch. There is no Payment on Delivery outside Port Harcourt.",
          },
        ],
      },
      {
        id: "section-6",
        title: "6. Delivery",
        subItems: [
          {
            label: "6.1",
            text: "Port Harcourt Intra-City Delivery: 1 to 3 working days via KUYENI riders or contracted dispatch.",
          },
          {
            label: "6.2",
            text: "Nationwide Delivery: Delivered via third-party logistics partners including DHL, GIG Logistics and other couriers. Estimated timelines are 24 to 72 hours.",
          },
        ],
      },
      {
        id: "section-7",
        title: "7. Third-Party Logistics (DHL and GIG Logistics)",
        subItems: [
          {
            label: "7.1",
            text: "Once an order is handed over to DHL, GIG Logistics or any third-party courier, delivery timelines are estimates provided by the courier and not guarantees by KUYENI.",
          },
          {
            label: "7.2",
            text: "KUYENI shall not be liable for delays, loss, damage, theft or mishandling that occurs while the parcel is in the custody of the third-party courier.",
          },
          {
            label: "7.3",
            text: "In the event of loss or damage by the courier, KUYENI's responsibility is limited to assisting the customer with the courier's claims process and providing proof of dispatch. Any refund or replacement shall only be made after the courier compensates KUYENI.",
          },
          {
            label: "7.4",
            text: "The customer must inspect the parcel in the presence of the courier and note any visible damage on the delivery waybill before signing. Signing the waybill without any note is acceptance that the parcel was received in good condition.",
          },
        ],
      },
      {
        id: "section-8",
        title: "8. Shipping Address and Failed Delivery",
        subItems: [
          {
            label: "8.1",
            text: "The customer is solely responsible for providing an accurate shipping address, landmark, LGA and active phone number. Any additional fees for re-routing due to incorrect address provided by the customer shall be borne by the customer.",
          },
          {
            label: "8.2",
            text: "If a customer provides a wrong address, unreachable phone number, or refuses delivery without a valid manufacturing defect, the customer shall bear the full return logistics cost.",
          },
          {
            label: "8.3",
            text: "KUYENI reserves the right to blacklist and refuse service to any customer with 2 or more failed deliveries.",
          },
        ],
      },
      {
        id: "section-9",
        title: "9. Inspect Before You Pay (Port Harcourt Only)",
        subItems: [
          {
            label: "9.1",
            text: "Customers are allowed visual inspection only, for a maximum of 3 minutes at the point of delivery.",
          },
          {
            label: "9.2",
            text: "Inspection does not include installation of software, peeling off manufacturer warranty seals, or testing electronics for more than 60 seconds.",
          },
          {
            label: "9.3",
            text: "Once the 70% balance is paid and the rider leaves, the sale is deemed final and accepted.",
          },
        ],
      },
      {
        id: "section-10",
        title: "10. Returns and Refunds",
        subItems: [
          {
            label: "10.1",
            text: "KUYENI operates a 7-Day Return Policy for eligible items only: wrong item sent or sealed manufacturing defect.",
          },
          {
            label: "10.2",
            text: "Mandatory Evidence: All return claims must be accompanied by an unboxing video recorded at the point of delivery. Claims without an unboxing video will be denied.",
          },
          {
            label: "10.3",
            text: "Items Not Returnable: Items with broken seals, used items, earphones, phone accessories after insertion, personal care items, and items bought on sales promotion.",
          },
          {
            label: "10.4",
            text: "For nationwide orders, the customer bears the cost of returning the item to Port Harcourt via DHL or GIG Logistics.",
          },
          {
            label: "10.5",
            text: "Refunds are processed within 5 to 7 working days after inspection of the returned item, minus the initial delivery fee. The 30% commitment fee is non-refundable where the customer cancels.",
          },
        ],
      },
      {
        id: "section-11",
        title: "11. Warranty",
        body: [
          "KUYENI is a retailer and not a manufacturer. Warranty is limited to manufacturer warranty where applicable. Warranty does not cover battery damage, screen damage, water damage, burn damage or damage from misuse.",
        ],
      },
      {
        id: "section-12",
        title: "12. Consumer Protection",
        subItems: [
          {
            label: "12.1",
            text: "KUYENI complies with the Federal Competition and Consumer Protection Act 2018 and the Nigeria Data Protection Act 2023.",
          },
          {
            label: "12.2",
            text: "Customers have the right to lodge complaints to the Federal Competition and Consumer Protection Commission (FCCPC) via contact@fccpc.gov.ng or fccpc.gov.ng.",
          },
          {
            label: "12.3",
            text: "By placing an order, the customer acknowledges that they were given the opportunity to inspect before paying and to provide unboxing video evidence as required.",
          },
        ],
      },
      {
        id: "section-13",
        title: "13. Limitation of Liability",
        subItems: [
          {
            label: "13.1",
            text: 'Our website and products are provided on an "AS IS" basis.',
          },
          {
            label: "13.2",
            text: "To the fullest extent permitted by Nigerian law, KUYENI, its owners, staff and logistics partners shall not be liable for any indirect, incidental, special or consequential damages, loss of profit or loss of data.",
          },
          {
            label: "13.3",
            text: "Our maximum aggregate liability for any claim shall not exceed the amount paid by the customer for that specific product.",
          },
        ],
      },
      {
        id: "section-14",
        title: "14. Indemnification and Evidence",
        body: [
          "You agree to indemnify and hold KUYENI harmless from any claims, damages or legal fees arising from breach of these Terms or misuse of products. WhatsApp chats, voice notes, delivery photos and rider reports shall serve as evidence of delivery and inspection.",
        ],
      },
      {
        id: "section-15",
        title: "15. Voucher, Promo Codes and Bulk Orders",
        body: [
          "We reserve the right to cancel bulk orders, reseller orders, orders using expired or fake promo codes, or orders suspected of money laundering.",
        ],
      },
      {
        id: "section-16",
        title: "16. Force Majeure",
        body: [
          "KUYENI shall not be liable for failure to deliver due to events beyond our control including flood, fire, fuel scarcity, protest, insecurity, government policy, network failure or courier strike.",
        ],
      },
      {
        id: "section-17",
        title: "17. Governing Law and Dispute Resolution",
        body: [
          "These Terms are governed by the laws of the Federal Republic of Nigeria. Any dispute shall first be referred to mediation at the Multi-Door Courthouse, Rivers State. If unresolved, it shall be subject to the jurisdiction of the High Court of Rivers State, Port Harcourt.",
        ],
      },
      {
        id: "section-18",
        title: "18. Severability and Entire Agreement",
        body: [
          "If any provision of these Terms is found to be invalid or unenforceable by a court in Nigeria, that provision shall be removed and the remaining provisions shall remain in full force. These Terms constitute the entire agreement between you and KUYENI.",
        ],
      },
      {
        id: "section-19",
        title: "19. Changes to Terms",
        body: [
          "We reserve the right to update these Terms at any time. Updated Terms will be posted on our website and will take effect from the date of posting.",
        ],
      },
    ],
  },
  {
    id: "privacy-policy",
    heading: "Privacy Policy",
    items: [
      {
        id: "section-20",
        title: "20. Information We Collect",
        body: [
          "We collect your name, phone number, delivery address, order history, IP address and device information.",
        ],
      },
      {
        id: "section-21",
        title: "21. What We Do Not Store",
        body: [
          "We do not store your ATM card details. All online payments are securely processed by Paystack.",
        ],
      },
      {
        id: "section-22",
        title: "22. How We Use Your Information",
        body: [
          "We use your information to process and deliver orders via DHL or GIG Logistics, provide customer support and improve our services.",
        ],
      },
      {
        id: "section-23",
        title: "23. Data Sharing",
        body: [
          "We only share your name, phone number and delivery address with our delivery partners for the sole purpose of delivering your order, in compliance with the Nigeria Data Protection Act 2023.",
        ],
      },
      {
        id: "section-24",
        title: "24. Your Rights",
        body: [
          "You may request access, correction or deletion of your personal data by emailing privacy@kuyeni.com.",
        ],
      },
      {
        id: "section-25",
        title: "25. Data Retention",
        body: [
          "We retain order data for 5 years for business and tax record purposes.",
        ],
      },
    ],
  },
  {
    id: "cookie-policy",
    heading: "Cookie Policy",
    items: [
      {
        id: "section-26",
        title: "26. What Are Cookies",
        body: [
          "Cookies are small files stored on your device to improve your browsing experience.",
        ],
      },
      {
        id: "section-27",
        title: "27. Types of Cookies We Use",
        subItems: [
          {
            label: "a)",
            text: "Essential Cookies: Required for the site to function including cart and checkout.",
          },
          {
            label: "b)",
            text: "Functional Cookies: To remember your delivery address.",
          },
          {
            label: "c)",
            text: "Analytics Cookies: Google Analytics to understand website traffic.",
          },
          {
            label: "d)",
            text: "Advertising Cookies: Meta Pixel and TikTok Pixel to show relevant products.",
          },
        ],
      },
      {
        id: "section-28",
        title: "28. Consent and Control",
        body: [
          "By using our website, you consent to our use of cookies. You can disable cookies in your browser settings, but some features may not function properly.",
        ],
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-bg-primary text-text-primary pt-28 pb-20 px-4 sm:px-6 lg:px-14">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-text-secondary hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        <header className="pb-8 border-b border-border">
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
            KUYENI E-Commerce: Terms and Conditions, Privacy Policy and Cookie
            Policy
          </h1>
          {/* <p className="mt-3 text-xs sm:text-sm text-text-secondary">
            www.kuyeni.com | Port Harcourt, Rivers State, Nigeria | Effective
            Date: 26th October, 2026
          </p> */}
        </header>

        <div className="mt-10 space-y-12">
          {POLICY_GROUPS.map((group) => (
            <section key={group.id} id={group.id} className="space-y-8">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary pb-3 border-b border-border">
                {group.heading}
              </h2>

              <div className="space-y-7">
                {group.items.map((item) => (
                  <article key={item.id} id={item.id} className="space-y-2.5">
                    <h3 className="text-base sm:text-lg font-bold text-text-primary">
                      {item.title}
                    </h3>

                    {item.body?.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-base leading-relaxed text-text-secondary"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {item.subItems && (
                      <ul className="space-y-2 pt-1">
                        {item.subItems.map((sub) => (
                          <li
                            key={sub.label}
                            className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-text-secondary"
                          >
                            <span className="font-semibold text-text-primary shrink-0">
                              {sub.label}
                            </span>
                            <span>{sub.text}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
