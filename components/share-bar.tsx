"use client";

import { useSyncExternalStore } from "react";
import CopyButton from "@/components/copy-button";
import SocialIcon from "@/components/social-icon";
import { WHATSAPP_CHANNEL_URL } from "@/lib/support";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://harshkibaat.com";
const shareText = "Harsh ki Baat: Hindi news, live discussions and analysis from Harsh Kumar";
const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${siteUrl}`)}`;

const canShare = () => typeof navigator !== "undefined" && typeof navigator.share === "function";

// Lets viewers pass the website on, mainly over WhatsApp, and join the WhatsApp channel.
export default function ShareBar() {
  const nativeShare = useSyncExternalStore(() => () => {}, canShare, () => false);

  return (
    <section className="share-bar" aria-labelledby="share-heading">
      <div className="share-bar-inner section-wrap">
        <div className="share-bar-copy">
          <h2 id="share-heading">Share Harsh ki Baat</h2>
          <p>यह वेबसाइट अपने मित्रों और परिवार को भेजें · Send this website to friends and family.</p>
        </div>
        <div className="share-bar-actions">
          <a className="share-button share-whatsapp" href={whatsappShareUrl} target="_blank" rel="noreferrer">
            <SocialIcon id="whatsapp" /> Share on WhatsApp
          </a>
          {nativeShare && (
            <button
              type="button"
              className="share-button"
              onClick={() => navigator.share({ title: "Harsh ki Baat", text: shareText, url: siteUrl }).catch(() => {})}
            >
              Share <span aria-hidden="true">↗</span>
            </button>
          )}
          <CopyButton className="share-button" text={siteUrl} label="Copy link" />
          <a className="share-button share-channel" href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noreferrer">
            Join WhatsApp channel <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
