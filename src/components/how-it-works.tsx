'use client'

import { FadeIn } from './fade-in'

const integrations = [
  { name: 'Salesforce', logoSrc: 'https://cdn.brandfetch.io/idVE84WdIN/theme/dark/logo.svg?c=1bxid64Mup7aczewSAYMX&t=1667559911541' },
  { name: 'SAP', logoSrc: 'https://cdn.brandfetch.io/idQXbkxScC/theme/dark/logo.svg?c=1bxid64Mup7aczewSAYMX&t=1675843845700' },
  { name: 'Oracle', logoSrc: 'https://cdn.brandfetch.io/idnq7H7qT0/theme/dark/symbol.svg?c=1bxid64Mup7aczewSAYMX&t=1668081507500' },
  { name: 'HubSpot', logoSrc: 'https://cdn.brandfetch.io/idRt0LuzRf/theme/dark/symbol.svg?c=1bxid64Mup7aczewSAYMX&t=1761193635069' },
  { name: 'Snowflake', logoSrc: 'https://cdn.brandfetch.io/idJz-fGD_q/theme/dark/symbol.svg?c=1bxid64Mup7aczewSAYMX&t=1668517499361' },
  { name: 'Google Workspace', logoSrc: 'https://cdn.brandfetch.io/id6O2oGzv-/theme/dark/symbol.svg?c=1bxid64Mup7aczewSAYMX&t=1755835725776' },
  { name: 'Microsoft 365', logoSrc: 'https://cdn.brandfetch.io/idchmboHEZ/theme/dark/symbol.svg?c=1bxid64Mup7aczewSAYMX&t=1727706673120' },
  { name: 'Slack', logoSrc: 'https://cdn.brandfetch.io/idJ_HhtG0Z/w/400/h/400/theme/dark/icon.jpeg?c=1bxid64Mup7aczewSAYMX&t=1745381282564' },
  { name: 'Notion', logoSrc: 'https://cdn.brandfetch.io/idPYUoikV7/theme/dark/symbol.svg?c=1bxid64Mup7aczewSAYMX&t=1714126994748' },
  { name: 'GitHub', logoSrc: 'https://cdn.brandfetch.io/idZAyF9rlg/theme/dark/symbol.svg?c=1bxid64Mup7aczewSAYMX&t=1719469980739' },
  { name: 'Gmail', logoSrc: 'https://cdn.brandfetch.io/id5o3EIREg/theme/dark/symbol.svg?c=1bxid64Mup7aczewSAYMX&t=1696475443284' },
  { name: 'Jira', logoSrc: 'https://cdn.brandfetch.io/id63p8eMbd/theme/dark/logo.svg?c=1bxid64Mup7aczewSAYMX&t=1772368140592' },
]

export function Integrations() {
  return (
    <section id="integrations" className="relative py-28 sm:py-36 overflow-hidden section-divider">
      <div className="relative max-w-[1200px] mx-auto px-6">
        <FadeIn>
          <div className="text-center max-w-[560px] mx-auto">
            <span className="inline-block px-3 py-1 rounded-full accent-tag text-[11px] font-semibold uppercase tracking-[0.08em] mb-5">
              Integrations
            </span>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#0B0B0B]">
              Connected to the systems
              <br />
              your business runs on
            </h2>
            <p className="mt-5 text-[16px] text-[#6B6B6B] leading-[1.7] font-normal">
              Pre-built connectors for the enterprise systems that matter.
              OAuth-based authentication with encrypted credential storage and automatic token refresh.
            </p>
          </div>
        </FadeIn>

        {/* Integration grid */}
        <FadeIn delay={0.15}>
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {integrations.map((integration, i) => (
              <div
                key={integration.name}
                className="group glass-card rounded-[14px] p-5 flex flex-col items-center gap-3 hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:-translate-y-[1px] transition-all duration-300"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={integration.logoSrc} alt={integration.name} className="h-12 w-auto max-w-[6rem] object-contain" />
                <span className="text-[13px] font-medium text-[#0B0B0B] text-center">
                  {integration.name}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="mt-8 text-center text-[14px] text-[#A3A3A3]">
            And many more via our extensible connector framework
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
