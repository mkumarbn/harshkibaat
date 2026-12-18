import Link from "next/link";

export default function SupportBand() {
  return (
    <section className="support-band" aria-labelledby="support-heading">
      <div className="support-band-inner section-wrap">
        <div>
          <p className="support-band-kicker">सहयोग करें · CONTRIBUTE</p>
          <h2 id="support-heading">Support independent journalism</h2>
          <p>
            Many viewers have asked how they can contribute to Harsh Kumar&apos;s work and YouTube
            channels. Every contribution, small or large, is voluntary and valued.
          </p>
        </div>
        <Link className="support-band-button" href="/contribute">
          Contribute now <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
