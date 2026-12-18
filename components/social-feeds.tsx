import Image from "next/image";
import FacebookPagePlugin from "@/components/facebook-page-plugin";
import SocialIcon, { socialLinks } from "@/components/social-icon";
import { formatVideoDate } from "@/lib/channels";
import type { FacebookPost } from "@/lib/facebook";

const facebookUrl = socialLinks.find((link) => link.id === "facebook")!.href;

// Shows posts from the Graph API as cards when a Page access token is configured,
// otherwise Facebook's own Page Plugin embed.
export default function SocialFeeds({ posts }: { posts: FacebookPost[] | null }) {
  return (
    <section className="social-section" aria-labelledby="social-heading">
      <div className="section-wrap">
        <div className="social-section-heading">
          <span className="social-card-icon"><SocialIcon id="facebook" /></span>
          <div>
            <h2 id="social-heading">Latest on Facebook</h2>
            <p>Fresh posts and updates from Harsh ki Baat.</p>
          </div>
          <a className="social-card-follow" href={facebookUrl} target="_blank" rel="noreferrer">
            Follow <span aria-hidden="true">↗</span>
          </a>
        </div>

        {posts?.length ? (
          <ul className="facebook-posts">
            {posts.map((post) => (
              <li key={post.id}>
                <a className="facebook-post" href={post.url} target="_blank" rel="noreferrer">
                  {post.image && (
                    <Image src={post.image} alt="" width={600} height={314} unoptimized loading="lazy" />
                  )}
                  <span className="facebook-post-body">
                    {post.message && <span className="facebook-post-message">{post.message}</span>}
                    <span className="facebook-post-meta">
                      <time dateTime={post.publishedAt}>{formatVideoDate(post.publishedAt)}</time>
                      <span>View on Facebook <span aria-hidden="true">↗</span></span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="social-card">
            <FacebookPagePlugin pageUrl={facebookUrl} />
            <a className="social-card-more" href={facebookUrl} target="_blank" rel="noreferrer">
              See all posts on Facebook <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
