import { pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

interface Options {
  /** Link text mapped to its target, in display order */
  links: Record<string, string>
}

// The site-wide top bar: wordmark and a short menu. It sits in the shared header
// next to Search and Darkmode and replaces the Explorer sidebar.
export default ((opts: Options) => {
  const TopNav: QuartzComponent = ({ fileData, cfg }: QuartzComponentProps) => (
    <>
      <a class="wordmark" href={pathToRoot(fileData.slug!)}>
        {cfg.pageTitle}
      </a>
      <nav class="site-nav" aria-label="Site">
        {Object.entries(opts.links).map(([text, link]) => (
          <a href={link}>{text}</a>
        ))}
      </nav>
    </>
  )

  TopNav.css = `
.page-header > header {
  flex-wrap: wrap;
  gap: 0.6rem 1.25rem;
  margin: 0 0 2rem 0;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid var(--lightgray);
  box-sizing: border-box;
}

.wordmark {
  margin-right: auto;
  font-family: var(--headerFont);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--secondary);
}

.site-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.5rem;
  font-family: var(--headerFont);
  font-size: 0.975rem;
}

.site-nav a {
  color: var(--dark);
  font-weight: 700;
}

.site-nav a:hover {
  color: var(--secondary);
}

@media all and (max-width: 800px) {
  .site-nav {
    order: 1;
    flex-basis: 100%;
  }
}
`

  return TopNav
}) satisfies QuartzComponentConstructor<Options>
