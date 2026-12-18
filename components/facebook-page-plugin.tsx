"use client";

import { useEffect, useRef, useState } from "react";

const FEED_HEIGHT = 620;

// Facebook's Page Plugin renders at a fixed pixel width (180–500px), so size it to its column.
export default function FacebookPagePlugin({ pageUrl }: { pageUrl: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(([entry]) => {
      const available = Math.floor(entry.contentRect.width / 10) * 10;
      setWidth(Math.min(500, Math.max(180, available)));
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const params = new URLSearchParams({
    href: pageUrl,
    tabs: "timeline",
    width: String(width),
    height: String(FEED_HEIGHT),
    small_header: "true",
    adapt_container_width: "true",
    hide_cover: "false",
    show_facepile: "false",
  });

  return (
    <div ref={frameRef} className="social-feed-frame">
      {width > 0 && (
        <iframe
          key={width}
          src={`https://www.facebook.com/plugins/page.php?${params}`}
          width={width}
          height={FEED_HEIGHT}
          title="Latest Facebook posts from Harsh ki Baat"
          loading="lazy"
          allow="encrypted-media; picture-in-picture; web-share"
        />
      )}
    </div>
  );
}
