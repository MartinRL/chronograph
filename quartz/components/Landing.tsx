import { existsSync } from "fs"
import readingTime from "reading-time"
import { Date as DateTime, formatDate } from "./Date"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { QuartzPluginData } from "../plugins/vfile"
import { FullSlug, QUARTZ, joinSegments, pathToRoot, resolveRelative } from "../util/path"
import { unescapeHTML } from "../util/escape"
import { i18n } from "../i18n"
import style from "./styles/landing.scss"

interface ReadingPath {
  title: string
  blurb: string
  /** Essay slugs in reading order */
  slugs: string[]
}

interface Options {
  author: { name: string; portrait: string }
  /** Slug of the essay shown large at the top */
  featured: string
  featuredLabel: string
  /** Root-level pages that are not essays */
  exclude: string[]
  paths: ReadingPath[]
}

const briefSlug = /^digest\/\d{4}-\d{2}\/\d{4}-\d{2}-\d{2}$/

// The front page: every root-level essay by date, curated reading paths and the
// latest digest briefs. Renders on `index` only.
export default ((opts: Options) => {
  const Landing: QuartzComponent = ({ fileData, allFiles, cfg }: QuartzComponentProps) => {
    if (fileData.slug !== "index") return null

    const here = fileData.slug!
    const href = (slug: string) => resolveRelative(here, slug as FullSlug)
    const date = (d: Date) => formatDate(d, cfg.locale)
    const readTime = (f: QuartzPluginData) =>
      i18n(cfg.locale).components.contentMeta.readingTime({
        minutes: Math.ceil(readingTime(f.text ?? "").minutes),
      })
    const updated = (f: QuartzPluginData) => {
      const { created, modified } = f.dates ?? {}
      return created && modified && modified.toDateString() !== created.toDateString()
        ? modified
        : undefined
    }
    // an essay has a thumbnail when quartz/static/thumbs/<slug>.jpg exists
    const thumb = (slug: string) =>
      existsSync(joinSegments(QUARTZ, "static", "thumbs", `${slug}.jpg`))
        ? joinSegments(pathToRoot(here), "static", "thumbs", `${slug}.jpg`)
        : undefined

    const essays = allFiles
      .filter((f) => f.slug && f.dates && !f.slug.includes("/") && !opts.exclude.includes(f.slug))
      .sort((a, b) => b.dates!.created.getTime() - a.dates!.created.getTime())
    const bySlug = new Map<string, QuartzPluginData>(essays.map((f) => [f.slug as string, f]))
    const featured = bySlug.get(opts.featured)
    const featuredThumb = thumb(opts.featured)
    const featuredUpdated = featured && updated(featured)

    const briefs = allFiles
      .filter((f) => briefSlug.test(f.slug ?? ""))
      .sort((a, b) => b.slug!.localeCompare(a.slug!))
    const day = (f: QuartzPluginData) => {
      const [y, m, d] = f.slug!.split("/")[2].split("-").map(Number)
      return new Date(y, m - 1, d)
    }
    // the first TL;DR bullet of a brief
    const topLine = (f: QuartzPluginData) =>
      unescapeHTML(
        (f.text ?? "")
          .split("TL;DR")[1]
          ?.split("\n")
          .map((line) => line.trim())
          .find((line) => line.length > 0) ??
          f.description ??
          "",
      )
    const months = [...new Set(briefs.map((f) => f.slug!.split("/")[1]))]
    const monthLabel = (ym: string) => {
      const [y, m] = ym.split("-").map(Number)
      return new Date(y, m - 1, 1).toLocaleDateString(cfg.locale, {
        month: "short",
        year: "numeric",
      })
    }

    return (
      <div class="landing">
        <section class="landing-intro">
          <h1>{cfg.pageTitle}</h1>
          <p class="lede">{fileData.frontmatter?.description}</p>
          <p class="byline">
            <img src={opts.author.portrait} alt="" width={44} height={44} />
            <strong>{opts.author.name}</strong>
            {essays.length > 0 && (
              <span class="mono">
                {essays.length} essays · {briefs.length} daily briefs · first entry{" "}
                {date(essays.at(-1)!.dates!.created)}
              </span>
            )}
          </p>
        </section>

        {featured && (
          <section class="landing-feature">
            {featuredThumb && (
              <a class="art" href={href(opts.featured)} tabIndex={-1} aria-hidden="true">
                <img src={featuredThumb} alt="" />
              </a>
            )}
            <div class="words">
              <p class="eyebrow">{opts.featuredLabel}</p>
              <h2>
                <a href={href(opts.featured)}>{featured.frontmatter?.title}</a>
              </h2>
              <p class="sub">{featured.frontmatter?.description}</p>
              <p class="when mono">
                <DateTime date={featured.dates!.created} locale={cfg.locale} /> ·{" "}
                {readTime(featured)}
                {featuredUpdated && <small>Updated {date(featuredUpdated)}</small>}
              </p>
            </div>
          </section>
        )}

        <section class="landing-block" id="essays">
          <div class="head">
            <h2>Essays</h2>
            <span class="mono">newest first · {essays.length} in all</span>
          </div>
          <div class="log">
            {essays.map((f) => {
              const image = thumb(f.slug!)
              const changed = updated(f)
              return (
                <article class={image ? "entry" : "entry plain"}>
                  <span class="date">
                    <DateTime date={f.dates!.created} locale={cfg.locale} />
                  </span>
                  <div class="text">
                    <h3>
                      <a href={href(f.slug!)}>{f.frontmatter?.title}</a>
                    </h3>
                    <p class="desc">{f.frontmatter?.description}</p>
                    <p class="meta">
                      {readTime(f)}
                      {changed && ` · updated ${date(changed)}`}
                    </p>
                  </div>
                  {image && (
                    <a class="thumb" href={href(f.slug!)} tabIndex={-1} aria-hidden="true">
                      <img src={image} alt="" loading="lazy" />
                    </a>
                  )}
                </article>
              )
            })}
          </div>
        </section>

        <section class="landing-block" id="reading-paths">
          <div class="head">
            <h2>Reading paths</h2>
            <span class="mono">essays that build on each other</span>
          </div>
          <div class="threads">
            {opts.paths.map((path) => (
              <div class="thread">
                <h3>{path.title}</h3>
                <p>{path.blurb}</p>
                <ol>
                  {path.slugs
                    .map((slug) => bySlug.get(slug))
                    .filter((f): f is QuartzPluginData => f !== undefined)
                    .map((f) => (
                      <li>
                        <a href={href(f.slug!)}>{f.frontmatter?.title}</a>
                        <span class="mono">
                          <DateTime date={f.dates!.created} locale={cfg.locale} /> · {readTime(f)}
                        </span>
                      </li>
                    ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {briefs.length > 0 && (
          <section class="landing-block" id="digest">
            <div class="head">
              <h2>Daily D4 Digest</h2>
              <span class="mono">
                {briefs.length} briefs since {date(day(briefs.at(-1)!))}
              </span>
            </div>
            <p class="blurb">
              A daily intelligence brief on agentic engineering, analyzed through the D1-D4
              framework. The top line of the five latest:
            </p>
            <div class="log">
              {briefs.slice(0, 5).map((f) => (
                <article class="entry brief">
                  <span class="date">
                    <DateTime date={day(f)} locale={cfg.locale} />
                  </span>
                  <div class="text">
                    <p class="desc">
                      <a href={href(f.slug!)}>{topLine(f)}</a>
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <p class="months">
              <span class="mono">All briefs by month</span>
              {months.map((ym) => (
                <a href={href(`digest/${ym}/index`)}>{monthLabel(ym)}</a>
              ))}
              <a href={href("digest/index")}>About the digest</a>
            </p>
          </section>
        )}
      </div>
    )
  }

  Landing.css = style
  return Landing
}) satisfies QuartzComponentConstructor<Options>
