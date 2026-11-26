"use client";

import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { project } from "@/data/project";

export default function SelectedWork({
  featured = false,
}: {
  featured?: boolean;
}) {
  const items = featured ? project.filter((item) => item.featured) : project;
  const hasMore = featured && project.length > items.length;

  return (
    <>
      <div className="work-list">
        {items.map((item) => {
          const primaryUrl = item.playStoreUrl || item.appStoreUrl || item.liveUrl;
          const hasStoreLinks = Boolean(item.playStoreUrl || item.appStoreUrl);

          return (
            <article key={item.name} className="work-row">
              <div className="work-main">
                <p className="eyebrow">
                  {item.subtitle || "Mobile application"}
                </p>
                <h3>
                  {primaryUrl ? (
                    <a
                      href={primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.name} <FiArrowUpRight />
                    </a>
                  ) : (
                    item.name
                  )}
                </h3>
                <p>{item.description}</p>
                <div className="work-stack">
                  {item.stack.map((stack) => (
                    <span key={stack.name}>{stack.name}</span>
                  ))}
                </div>
              </div>
              <div className="work-links">
                {item.playStoreUrl && (
                  <a
                    href={item.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on Play Store <FiArrowUpRight />
                  </a>
                )}
                {item.appStoreUrl && (
                  <a
                    href={item.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on App Store <FiArrowUpRight />
                  </a>
                )}
                {!hasStoreLinks && item.sourceUrl && (
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View source <FiArrowUpRight />
                  </a>
                )}
                {!hasStoreLinks && !item.sourceUrl && (
                  <span className="work-platform">
                    {item.status || "Store in progress"}
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
      {hasMore && (
        <Link className="text-link all-work" href="/portfolio">
          See all projects <FiArrowUpRight />
        </Link>
      )}
    </>
  );
}
