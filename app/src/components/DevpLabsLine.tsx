// The Labs line, version 2 of the badge (agent-kit docs/labs-badge.md,
// ADR-0011): the last line of every DevPartners Labs site's footer. Copy it
// as it is, except: `year` is when the site was first published, and
// `termsHref` is the site's own terms of use if it has them. `className`
// carries the line's layout and the footer's text style (see the doc); the
// badge takes no styles. Serve devp-labs-badge-v2.svg from the site's root.
export function DevpLabsLine({
  year = "2026",
  termsHref = "https://devpartners.com/labs-terms.html",
  className = "devp-labs-line",
}: {
  year?: string;
  termsHref?: string;
  className?: string;
}) {
  return (
    <p className={className.includes("devp-labs-line") ? className : `devp-labs-line ${className}`}>
      <span>
        &copy; {year} Development Partners Software LLC <span aria-hidden="true">&middot;</span>
      </span>
      <a href={termsHref}>Terms</a>
      <a className="devp-labs-badge" href="https://devpartners.com/labs" data-devp-labs-badge="2">
        <img src="/devp-labs-badge-v2.svg" alt="A DevPartners Labs project" width="204" height="26" />
      </a>
    </p>
  );
}
