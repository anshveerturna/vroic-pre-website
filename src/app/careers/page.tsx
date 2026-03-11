import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ArrowLeft, Mail } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join vroic and help build the execution layer for AI agents. We are hiring engineers who care about craft.',
  alternates: {
    canonical: '/careers',
  },
}

const openRoles = [
  {
    title: 'AI Agent Reliability & Governance Engineer',
    team: 'Infrastructure',
    type: 'Full-time',
    location: 'Remote',
    description:
      'Own the reliability, security, and governance backbone of the vroic agent execution runtime. You will build the systems that keep AI agents predictable and safe at scale — token budget management and optimisation, circuit breakers, retry strategies, rate limiting, structured audit trails, correlation tracing, and the security guardrails that harden agent-to-service boundaries.',
    requirements: [
      '4+ years of backend or distributed systems engineering experience',
      'Hands-on experience building resilient systems (circuit breakers, bulkhead patterns, graceful degradation)',
      'Strong understanding of LLM token economics and techniques for prompt/response optimisation',
      'Familiarity with security controls for AI workloads — input validation, auth hardening, rate limiting, secrets management',
      'Proficiency in TypeScript / Node.js; Python a plus',
    ],
  },
  {
    title: 'Semantic Search, Knowledge Graph & GraphRAG Engineer',
    team: 'AI',
    type: 'Full-time',
    location: 'Remote',
    description:
      'Build the retrieval and knowledge layer that powers AI agent context. You will design vector search pipelines, knowledge graph schemas, and GraphRAG architectures that give agents accurate, grounded information at the right time — replacing brittle prompt stuffing with structured, traversable knowledge.',
    requirements: [
      '3+ years working with search systems, embeddings, or graph databases',
      'Experience with vector databases (Pinecone, Weaviate, Qdrant, or similar)',
      'Experience with knowledge graph tooling (Neo4j, Amazon Neptune, or similar)',
      'Familiarity with GraphRAG patterns and retrieval-augmented generation pipelines',
      'Strong Python and/or TypeScript skills',
    ],
  },
  {
    title: 'Frontend Engineer',
    team: 'Product',
    type: 'Full-time',
    location: 'Remote',
    description:
      'Own the visual workflow builder and the developer experience from end to end. You will build interactive canvas editors, real-time data displays, and the kind of interfaces that make complex systems feel approachable. React 19, Next.js 15, and a deep care for craft.',
    requirements: [
      '4+ years of frontend engineering experience',
      'Expert-level React and modern CSS (Tailwind)',
      'Experience building complex interactive UIs (editors, canvases, data-heavy UIs)',
      'An eye for design and obsession with polish',
    ],
  },
  {
    title: 'Enterprise Integration Engineer — SAP, Oracle & Beyond',
    team: 'Platform',
    type: 'Full-time',
    location: 'Remote',
    description:
      'Build and maintain deep integrations with enterprise systems — beginning with Oracle and SAP and expanding to the broader ERP/CRM landscape. You will design API connectors and adapters, handle complex data mapping, manage OAuth/credential flows, and ensure reliable enterprise data pipelines that AI agents can operate on with confidence.',
    requirements: [
      '3+ years working with Oracle, SAP, or similar enterprise APIs and data models',
      'Experience designing ERP/CRM adapters and integration middleware',
      'Strong TypeScript / Node.js skills',
      'Comfort with enterprise authentication flows (OAuth, SAML, API keys)',
    ],
  },
]

export default function CareersPage() {
  return (
    <main>
      <Navbar />

      <section className="pt-32 pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#0B0B0B]/40 hover:text-[#2563EB] transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            Back to home
          </Link>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B0B0B]">
            Careers at vroic
          </h1>
          <p className="mt-5 text-lg text-[#0B0B0B]/50 leading-relaxed max-w-2xl">
            We&apos;re building the execution infrastructure for AI agents — the
            layer that lets AI interact with the real world. We&apos;re small,
            focused, and looking for people who want to do the best work of their
            career.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                title: 'Craft over speed',
                description:
                  'We ship fast, but never at the expense of quality. Every detail matters.',
              },
              {
                title: 'Autonomy by default',
                description:
                  'You own your domain end-to-end. We trust you to make good decisions.',
              },
              {
                title: 'Build in the open',
                description:
                  'Clear communication, honest feedback, and a bias for transparency.',
              },
            ].map((value) => (
              <div
                key={value.title}
                className="glass-card p-6 rounded-[18px]"
              >
                <h3 className="text-sm font-semibold text-[#0B0B0B]">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-[#0B0B0B]/45 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open positions */}
      <section className="py-16 border-t border-[#0B0B0B]/6">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-bold tracking-tight text-[#0B0B0B]">
            Open positions
          </h2>
          <p className="mt-2 text-sm text-[#0B0B0B]/45">
            All roles are remote-first. We work async with overlap hours.
          </p>

          <div className="mt-10 space-y-6">
            {openRoles.map((role) => (
              <div
                key={role.title}
                className="glass-card p-8 rounded-[18px]"
              >
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-[8px] bg-[#2563EB]/5 border border-[#2563EB]/10 text-[11px] font-medium text-[#2563EB] uppercase tracking-wider">
                    {role.team}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-[8px] bg-[#0B0B0B]/4 border border-[#0B0B0B]/6 text-[11px] font-medium text-[#0B0B0B]/50 uppercase tracking-wider">
                    {role.type}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-[8px] bg-[#0B0B0B]/4 border border-[#0B0B0B]/6 text-[11px] font-medium text-[#0B0B0B]/50 uppercase tracking-wider">
                    {role.location}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold text-[#0B0B0B]">
                  {role.title}
                </h3>
                <p className="mt-3 text-sm text-[#0B0B0B]/50 leading-relaxed">
                  {role.description}
                </p>

                <div className="mt-5">
                  <p className="text-xs font-medium text-[#0B0B0B]/35 uppercase tracking-wider mb-3">
                    What we&apos;re looking for
                  </p>
                  <ul className="space-y-2">
                    {role.requirements.map((req) => (
                      <li
                        key={req}
                        className="flex items-start gap-2 text-sm text-[#0B0B0B]/60"
                      >
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-[#2563EB]/40 shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`mailto:careers@vroic.com?subject=Application: ${encodeURIComponent(role.title)}`}
                  className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-[12px] bg-[#0B0B0B] text-white text-sm font-medium hover:bg-[#0B0B0B]/85 transition-colors"
                >
                  <Mail size={14} />
                  Apply for this role
                </a>
              </div>
            ))}
          </div>

          <div className="mt-12 glass-card p-8 rounded-[18px] border-dashed text-center">
            <p className="text-sm text-[#0B0B0B]/50">
              Don&apos;t see a perfect fit? We&apos;re always interested in
              exceptional people.
            </p>
            <a
              href="mailto:careers@vroic.com?subject=General Application"
              className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-[#2563EB] underline underline-offset-4 hover:text-[#2563EB]/80 transition-colors"
            >
              Send us a note
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
