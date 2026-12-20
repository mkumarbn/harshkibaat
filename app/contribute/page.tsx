import type { Metadata } from "next";
import Link from "next/link";
import QRCode from "qrcode";
import CopyButton from "@/components/copy-button";
import SocialIcon, { socialLinks } from "@/components/social-icon";
import { PAYPAL_URL, UPI_ID, UPI_PAYEE_NAME, WHATSAPP_CHANNEL_URL, upiPaymentLink } from "@/lib/support";

export const metadata: Metadata = {
  title: "Contribute to Harsh ki Baat",
  description:
    "Support Harsh Kumar's independent Hindi journalism and the Harsh ki Baat YouTube channels with a voluntary contribution by UPI or PayPal.",
  alternates: { canonical: "/contribute" },
};

const whatsappUrl = socialLinks.find((link) => link.id === "whatsapp")!.href;

const otherWays = [
  {
    title: "Subscribe on YouTube",
    text: "Subscribe and turn on notifications for all three channels. It helps the videos reach more people.",
    href: "https://www.youtube.com/@harshkibaatLIVE?sub_confirmation=1",
    cta: "Subscribe",
  },
  {
    title: "Join the WhatsApp channel",
    text: "Get the latest videos and updates on your phone, as soon as they are out.",
    href: WHATSAPP_CHANNEL_URL,
    cta: "Join channel",
  },
  {
    title: "Read the books",
    text: "Hindutva Ki Hattrick and Performer to Reformer are available in Hindi and English on Amazon.",
    href: "/about-us#books-heading",
    cta: "See the books",
    internal: true,
  },
  {
    title: "Share with others",
    text: "Share the videos and this website with friends and family on WhatsApp and social media.",
    href: "/#share-heading",
    cta: "Share",
    internal: true,
  },
];

export default async function ContributePage() {
  const upiLink = upiPaymentLink();
  // Built from UPI_ID at build time, so the QR code always matches the ID shown beside it.
  const qrSvg = upiLink
    ? await QRCode.toString(upiLink, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#0e1a30", light: "#ffffff" } })
    : null;

  return (
    <main id="main-content">
      <section className="page-heading section-wrap">
        <p className="eyebrow"><span /> सहयोग करें · CONTRIBUTE</p>
        <h1>Support <em>independent<br />journalism.</em></h1>
        <p>
          Many viewers have asked how they can contribute to Harsh Kumar&apos;s work and YouTube channels.
          Your support keeps the daily live shows, reporting and analysis going.
        </p>
      </section>

      <section className="contribute-section section-wrap">
        <div className="contribute-methods">
          <article className="contribute-card contribute-upi">
            <p className="contribute-card-label">IN INDIA · UPI</p>
            <h2>Scan and pay with any UPI app</h2>
            {upiLink && qrSvg ? (
              <>
                <div className="contribute-qr" role="img" aria-label={`UPI QR code for ${UPI_ID}`} dangerouslySetInnerHTML={{ __html: qrSvg }} />
                <p className="contribute-apps">Google Pay · PhonePe · Paytm · BHIM · any bank app</p>
                <div className="contribute-upi-id">
                  <span>UPI ID</span>
                  <b>{UPI_ID}</b>
                  <CopyButton className="contribute-copy" text={UPI_ID} label="Copy" />
                </div>
                <a className="button button-red contribute-upi-app" href={upiLink}>Pay with UPI app <span aria-hidden="true">→</span></a>
                <p className="contribute-note">
                  On a phone, the button opens your UPI app. Before you confirm, check that the payee
                  name shown is <b>{UPI_PAYEE_NAME}</b>.
                </p>
              </>
            ) : (
              <>
                <p className="contribute-pending">
                  UPI details are being added. Until then, message us on WhatsApp and we&apos;ll send you the UPI ID.
                </p>
                <a className="button button-dark" href={whatsappUrl} target="_blank" rel="noreferrer">Message on WhatsApp <span aria-hidden="true">↗</span></a>
              </>
            )}
          </article>

          <article className="contribute-card contribute-paypal">
            <p className="contribute-card-label">FROM ANYWHERE · PAYPAL</p>
            <h2>Contribute from outside India</h2>
            <p>Use PayPal to contribute with an international card or your PayPal balance, in any currency.</p>
            <a className="button button-paypal" href={PAYPAL_URL} target="_blank" rel="noreferrer">Contribute with PayPal <span aria-hidden="true">↗</span></a>
            <p className="contribute-note">PayPal opens in a new tab: paypal.me/harshkibaat</p>
          </article>
        </div>

        <aside className="contribute-promise">
          <p className="contribute-hindi">आपका सहयोग, हमारी ताक़त।</p>
          <ul>
            <li><b>Voluntary, any amount.</b> Every contribution, small or large, is valued.</li>
            <li><b>No paywall.</b> All videos stay free to watch for everyone.</li>
            <li><b>Questions?</b> Write to <a href="mailto:harsh-kumar@outlook.com">harsh-kumar@outlook.com</a>.</li>
          </ul>
        </aside>
      </section>

      <section className="contribute-other">
        <div className="section-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> MORE WAYS TO HELP</p>
              <h2>Support without <em>paying.</em></h2>
            </div>
          </div>
          <ul className="contribute-ways">
            {otherWays.map((way, index) => (
              <li key={way.title}>
                <span className="contribute-way-number">0{index + 1}</span>
                <h3>{way.title}</h3>
                <p>{way.text}</p>
                {way.internal ? (
                  <Link href={way.href}>{way.cta} <span aria-hidden="true">→</span></Link>
                ) : (
                  <a href={way.href} target="_blank" rel="noreferrer">{way.cta} <span aria-hidden="true">↗</span></a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-contact section-wrap">
        <div>
          <p className="eyebrow"><span /> COLLABORATIONS &amp; BUSINESS</p>
          <h2>Want to work with us?</h2>
          <p>For collaborations and business enquiries, reach us on WhatsApp or by email.</p>
        </div>
        <div className="contribute-contact-actions">
          <a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><SocialIcon id="whatsapp" /> WhatsApp</a>
          <Link className="button button-dark" href="/contact">Contact us <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}
