// DevPartners Labs badge, version 2 (agent-kit docs/labs-badge.md, ADR-0011).
// Serve devp-labs-badge-v2.svg from the site's own root (public/). Copy as-is.
export function DevpLabsBadge() {
  return (
    <a className="devp-labs-badge" href="https://devpartners.com/labs" data-devp-labs-badge="2">
      <img src="/devp-labs-badge-v2.svg" alt="A DevPartners Labs project" width="204" height="26" />
    </a>
  );
}
