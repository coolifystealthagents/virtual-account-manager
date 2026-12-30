import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import PageHero from "@/components/PageHero";
import {
  octoberBlog as october12Blog,
  octoberDate as october12Date,
} from "@/lib/october12-blog";
import { october13Blog, october13Date } from "@/lib/october13-blog";
import { october15Blog, october15Date } from "@/lib/october15-blog";
import { october16Blog, october16Date } from "@/lib/october16-blog";
import { october22Blog, october22Date } from "@/lib/october22-blog";
import { october25Blog, october25Date } from "@/lib/october25-blog";
import { october26Blog, october26Date } from "@/lib/october26-blog";
import { october27Blog, october27Date } from "@/lib/october27-blog";
import { november03Blog, november03Date } from "@/lib/november03-blog";
import { november05Blog, november05Date } from "@/lib/november05-blog";
import { november06Blog, november06Date } from "@/lib/november06-blog";
import { november07Blog, november07Date } from "@/lib/november07-blog";
import { november08Blog, november08Date } from "@/lib/november08-blog";
import { november10Blog, november10Date } from "@/lib/november10-blog";
import { november11Blog, november11Date } from "@/lib/november11-blog";
import { november12Blog, november12Date } from "@/lib/november12-blog";
import { november16Blog, november16Date } from "@/lib/november16-blog";
import { november17Blog, november17Date } from "@/lib/november17-blog";
import { november18Blog, november18Date } from "@/lib/november18-blog";
import { november19Blog, november19Date } from "@/lib/november19-blog";
import { november24Blog, november24Date } from "@/lib/november24-blog";
import { november23Blog, november23Date } from "@/lib/november23-blog";
import { november22Blog, november22Date } from "@/lib/november22-blog";
import { november21Blog, november21Date } from "@/lib/november21-blog";
import { november20Blog, november20Date } from "@/lib/november20-blog";
import { november09Blog, november09Date } from "@/lib/november09-blog";
import { november02Blog, november02Date } from "@/lib/november02-blog";
import { december29Blog, december29Date } from "@/lib/december29-blog";
export const metadata = {
  title: "Blogs and practical insights",
  description: "Practical articles for " + site.audience + ".",
  alternates: { canonical: "/blog" },
};
const articles = [...december29Blog.map((x) => ({...x, published: december29Date, label: "December 29, 2026"})),
  ...november24Blog.map((x) => ({...x, published: november24Date, label: "November 24, 2026"})),
  ...november23Blog.map((x) => ({...x, published: november23Date, label: "November 23, 2026"})),
  ...november22Blog.map((x) => ({...x, published: november22Date, label: "November 22, 2026"})),
  ...november21Blog.map((x) => ({...x, published: november21Date, label: "November 21, 2026"})),
  ...november20Blog.map((x) => ({...x, published: november20Date, label: "November 20, 2026"})),
  ...november19Blog.map((x) => ({...x, published: november19Date, label: "November 19, 2026"})),
  ...november18Blog.map((x) => ({...x, published: november18Date, label: "November 18, 2026"})),
  ...november17Blog.map((x) => ({...x, published: november17Date, label: "November 17, 2026"})),
  ...november16Blog.map((x) => ({...x, published: november16Date, label: "November 16, 2026"})),
  ...november12Blog.map((x) => ({...x, published: november12Date, label: "November 12, 2026"})),
  ...november11Blog.map((x) => ({...x, published: november11Date, label: "November 11, 2026"})),
  ...november10Blog.map((x) => ({...x, published: november10Date, label: "November 10, 2026"})),
  ...november09Blog.map((x) => ({...x, published: x.publishedAt, label: "November 9, 2026"})),
  ...november08Blog.map((x) => ({...x, published: x.publishedAt, label: "November 8, 2026"})),
  ...november05Blog.map((x) => ({...x, published: x.publishedAt, label: x.visibleDate})),...november03Blog.map((x) => ({
    ...x,
    published: x.publishedAt,
    label: x.visibleDate,
  })),
  ...november02Blog.map((x) => ({
    ...x,
    published: november02Date,
    label: "November 2, 2026",
  })),
  ...october27Blog.map((x) => ({
    ...x,
    published: october27Date,
    label: "October 27, 2026",
  })),
  ...october26Blog.map((x) => ({
    ...x,
    published: october26Date,
    label: "October 26, 2026",
  })),
  ...october25Blog.map((x) => ({
    ...x,
    published: october25Date,
    label: "October 25, 2026",
  })),
  ...october22Blog.map((x) => ({
    ...x,
    published: october22Date,
    label: "October 22, 2026",
  })),
  ...october16Blog.map((x) => ({
    ...x,
    published: october16Date,
    label: "October 16, 2026",
  })),
  ...october15Blog.map((x) => ({
    ...x,
    published: october15Date,
    label: "October 15, 2026",
  })),
  ...october13Blog.map((x) => ({
    ...x,
    published: october13Date,
    label: "October 13, 2026",
  })),
  ...october12Blog.map((x) => ({
    ...x,
    published: october12Date,
    label: "October 12, 2026",
  })),
];
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Virtual Account Manager blog"
        title="Practical guidance for the work behind the work."
        copy="Field guides, checklists, and frameworks for more accountable customer coordination."
      />
      <section className="section library-page">
        <div className="wrap">
          <div className="library-heading">
            <div>
              <p className="eyebrow">Latest guidance</p>
              <h2>Make the next workflow easier.</h2>
            </div>
            <p>
              Explore clear, practical ways to organize account plans, customer
              communication, renewals, and handoffs.
            </p>
          </div>
          <div className="article-grid">
            {articles.map((x, i) => (
              <Link
                className={
                  "article-card " + (i === 0 ? "featured-article" : "")
                }
                href={"/blog/" + x.slug}
                key={x.slug}
              >
                <Image className="article-card-image" src={x.thumbnail} alt="" width={1200} height={630} sizes={i===0?'(max-width: 900px) 100vw, 900px':'(max-width: 620px) 100vw, 50vw'} priority={i===0}/>
                <span className="article-card-copy"><span>{x.category}</span><h2>{x.title}</h2><time dateTime={x.published}>{x.label}</time><b>Read guide →</b></span>
              </Link>
            ))}
            {site.blog.map((x: any) => (
              <Link className="article-card" href={"/blog/" + x[0]} key={x[0]}>
                <span className="article-card-copy"><span>{x[2]}</span><h2>{x[1]}</h2><b>Read guide →</b></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
