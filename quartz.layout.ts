import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { QuartzComponentProps } from "./quartz/components/types"

const author = {
  name: "Martin Rosén-Lidholm",
  portrait: "/static/mrl-portrait-small.jpg",
  linkedin: "https://www.linkedin.com/in/martin-rosen-lidholm/",
}

const notFrontPage = (page: QuartzComponentProps) => page.fileData.slug !== "index"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [
    Component.TopNav({
      links: {
        Essays: "/#essays",
        "Reading paths": "/#reading-paths",
        "Daily Digest": "/#digest",
        About: "/cv",
      },
    }),
    Component.Search(),
    Component.Darkmode(),
  ],
  afterBody: [Component.Lightbox()],
  footer: Component.Footer({
    name: author.name,
    links: {
      CV: "/cv",
      Cases: "/cases",
      LinkedIn: author.linkedin,
      RSS: "/index.xml",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    // The front page. It renders on `index` only and lists every root-level essay
    // by date. Curation lives here: the featured essay and the reading paths.
    // An essay gets a thumbnail when quartz/static/thumbs/<slug>.jpg exists.
    Component.Landing({
      author,
      featured: "software-civil-engineering",
      featuredLabel: "Start here · the thesis",
      exclude: ["index", "cv", "cases"],
      paths: [
        {
          title: "The discipline",
          blurb:
            "The case for software as an engineering discipline, and a reply to its sharpest objection.",
          slugs: ["software-civil-engineering", "steel-is-sampled-too"],
        },
        {
          title: "From spec to running code",
          blurb: "How a specification becomes the product, one layer at a time.",
          slugs: ["the-spec-is-the-product", "the-screens-left-the-repo", "two-stage-sdd-rocket"],
        },
        {
          title: "Running the factory",
          blurb: "What the factory is for, who decides in it, and what it is not.",
          slugs: [
            "sustained-output-is-the-job",
            "the-outcome-domain-model-applied-to-the-factory",
            "who-decides-in-the-factory",
            "a-workshop-is-not-a-factory",
          ],
        },
      ],
    }),
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: notFrontPage,
    }),
    Component.ConditionalRender({
      component: Component.ArticleTitle(),
      condition: notFrontPage,
    }),
    Component.ContentMeta(),
    Component.AuthorInfo({
      name: author.name,
      portraitPath: author.portrait,
      linkedinUrl: author.linkedin,
    }),
    Component.TagList(),
  ],
  left: [],
  right: [Component.DesktopOnly(Component.TableOfContents()), Component.Backlinks()],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [],
  right: [],
}
