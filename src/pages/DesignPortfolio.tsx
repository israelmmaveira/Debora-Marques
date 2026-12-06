import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PageTransition } from '../components/PageTransition'
import { MediaModal } from '../components/MediaModal'
import { ProjectCover } from '../components/ProjectCover'
import { SectionHeading } from '../components/SectionHeading'
import { ContactBanner } from '../components/ContactBanner'
import { designCategories, designProjects } from '../data/portfolio'
import type { DesignCategory, DesignProject } from '../data/portfolio'

type Filter = DesignCategory | 'todos'

export default function DesignPortfolio() {
  const [filter, setFilter] = useState<Filter>('todos')
  const [selected, setSelected] = useState<DesignProject | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const projects =
    filter === 'todos'
      ? designProjects
      : designProjects.filter((project) => project.category === filter)

  const openProject = (project: DesignProject) => {
    setSelected(project)
    setModalOpen(true)
  }

  return (
    <PageTransition>
      <section className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          as="h1"
          eyebrow="Projetos visuais"
          title={
            <>
              Design que <span className="highlight">conta história</span>.
            </>
          }
          italic="Identidade, campanha e interfaces."
          description="Uma seleção de marcas, campanhas e produtos digitais. Clique em qualquer projeto para ver o estudo de caso."
        />

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar projetos por categoria"
        >
          {designCategories.map((category) => {
            const active = filter === category.value
            return (
              <button
                key={category.value}
                type="button"
                onClick={() => setFilter(category.value)}
                aria-pressed={active}
                className={`relative isolate rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'text-cream'
                    : 'border border-ink/15 bg-white text-ink/60 hover:border-brandBlue hover:text-ink'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="design-filter-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {category.label}
              </button>
            )
          })}
        </div>
      </section>

      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {projects.map((project) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="group overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-soft-bento transition-shadow hover:shadow-card"
            >
              <button
                type="button"
                onClick={() => openProject(project)}
                className="flex h-full w-full flex-col text-left"
              >
                <ProjectCover project={project} />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-cream px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-ink/60">
                        {project.tag}
                      </span>
                      <span className="font-mono text-[11px] text-ink/60">
                        {project.year}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-lg font-extrabold leading-tight text-ink transition-colors group-hover:text-brandBlue">
                      {project.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/60">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4 text-xs font-bold text-brandBlue">
                    <span className="underline underline-offset-2">Ver mais</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={2.4}
                    />
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {selected && (
        <MediaModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          tag={selected.tag}
          meta={`Ano: ${selected.year}`}
          title={selected.title}
          description={selected.description}
          deliverables={selected.deliverables}
          visual={<ProjectCover project={selected} className="h-full w-full" />}
        />
      )}

      <ContactBanner />
    </PageTransition>
  )
}
