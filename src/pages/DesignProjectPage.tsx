import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { PageTransition } from '../components/PageTransition'
import { GraphicSticker } from '../components/GraphicSticker'
import { ContactBanner } from '../components/ContactBanner'
import { designProjects } from '../data/portfolio'
import { asset } from '../lib/assets'

export default function DesignProjectPage() {
  const { slug } = useParams()
  const project = designProjects.find((item) => item.slug === slug)

  if (!project) return <Navigate to="/design" replace />

  const { caseStudy } = project

  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-3xl space-y-8">
        <Link
          to="/design"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brandBlue transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.4} />
          Voltar para Design
        </Link>

        <section className="relative overflow-hidden rounded-[2.5rem] border border-ink/10 bg-white p-7 shadow-soft-bento sm:p-10 lg:p-12">
          <GraphicSticker
            name="eye"
            className="absolute -right-16 -top-16 w-56 opacity-[0.08]"
            rotate={-8}
          />
          <div className="relative z-10">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-brandBlue" />
              {project.tag}
            </span>
            <h1 className="display-tight mt-5 text-4xl text-balance text-brandBlue sm:text-5xl lg:text-6xl">
              {caseStudy.title}
            </h1>
            <p className="mt-3 font-display text-xl leading-snug text-brandBlue sm:text-2xl">
              {caseStudy.subtitle}
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink/70 sm:text-base">
              {caseStudy.description}
            </p>
          </div>
        </section>

        <section className="overflow-hidden rounded-[2.5rem] border border-ink/10 bg-white shadow-soft-bento">
          <img
            src={asset(caseStudy.galleryUrl)}
            alt={caseStudy.galleryAlt}
            loading="lazy"
            decoding="async"
            className="w-full"
          />
        </section>
      </div>

      <ContactBanner />
    </PageTransition>
  )
}
