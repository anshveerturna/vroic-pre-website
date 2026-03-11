'use client'

import { FadeIn } from './fade-in'

/* Accurate brand SVG logos from simple-icons (MIT) */
const SalesforceLogo = () => (
  <svg viewBox="0 0 24 24" fill="#00A1E0" className="w-8 h-8">
    <path d="M10.006 5.415a4.195 4.195 0 0 1 3.045-1.306c1.56 0 2.954.9 3.69 2.205.63-.3 1.35-.45 2.1-.45 2.7 0 4.875 2.175 4.875 4.875s-2.175 4.875-4.875 4.875c-.375 0-.75-.045-1.11-.12a3.72 3.72 0 0 1-3.3 1.995c-.6 0-1.17-.135-1.68-.45a4.161 4.161 0 0 1-3.735 2.31c-1.845 0-3.42-1.2-3.975-2.865a3.471 3.471 0 0 1-.96.135C1.785 17.019 0 15.234 0 13.039c0-1.62.975-3.015 2.37-3.63A4.144 4.144 0 0 1 2.1 7.875a4.069 4.069 0 0 1 4.08-4.08 4.08 4.08 0 0 1 3.826 1.62Z"/>
  </svg>
)

const SAPLogo = () => (
  <svg viewBox="0 0 24 24" fill="#0FAAFF" className="w-8 h-8">
    <path d="M0 6.000v12.000l10.626-3.385c.097.275.264.498.481.67l-2.105.89v2.585L24 12.000 9.002 5.24v2.586l2.105.889a1.32 1.32 0 0 0-.481.67L0 6.001Zm12.75 4.474c0-.558.37-1.026.879-1.176L10.5 7.826v8.348l3.129-1.472a1.265 1.265 0 0 1-.879-1.176v-3.052Zm1.125-1.226c.637 0 1.125.45 1.125 1.226v3.052c0 .637-.488 1.226-1.125 1.226-.636 0-1.125-.45-1.125-1.226v-3.052c0-.636.489-1.226 1.125-1.226Z"/>
  </svg>
)

const OracleLogo = () => (
  <svg viewBox="0 0 24 24" fill="#F80000" className="w-8 h-8">
    <path d="M7.066 18.372A6.372 6.372 0 0 1 7.066 5.628h9.868a6.372 6.372 0 1 1 0 12.744H7.066Zm9.726-2.48a3.892 3.892 0 0 0 0-7.784H7.208a3.892 3.892 0 0 0 0 7.784h9.584Z"/>
  </svg>
)

const HubSpotLogo = () => (
  <svg viewBox="0 0 24 24" fill="#FF7A59" className="w-8 h-8">
    <path d="M18.164 7.93V5.084a2.198 2.198 0 0 0 1.267-1.984v-.066A2.198 2.198 0 0 0 17.235.838h-.066a2.198 2.198 0 0 0-2.196 2.196v.066c0 .864.502 1.612 1.23 1.967v2.862a5.665 5.665 0 0 0-2.755 1.282l-7.287-5.67a2.396 2.396 0 0 0 .098-.678A2.382 2.382 0 1 0 3.876 5.24l7.048 5.49a5.7 5.7 0 0 0-.453 2.24c0 .855.19 1.664.53 2.393l-2.14 2.14a1.783 1.783 0 0 0-.526-.086 1.8 1.8 0 1 0 1.8 1.8 1.78 1.78 0 0 0-.086-.525l2.103-2.103a5.697 5.697 0 1 0 6.012-8.66Zm-1.01 8.045a2.926 2.926 0 1 1 .001-5.853 2.926 2.926 0 0 1 0 5.853Z"/>
  </svg>
)

const SnowflakeLogo = () => (
  <svg viewBox="0 0 24 24" fill="#29B5E8" className="w-8 h-8">
    <path d="M12.394 4.823a.582.582 0 0 0-.788 0l-2.86 2.86a.558.558 0 0 0 .394.953h1.28v3.278L7.545 9.96l-.001-1.28c0-.353-.425-.526-.673-.278l-2.86 2.86a.558.558 0 0 0 0 .788l2.86 2.86c.248.248.673.075.673-.278v-1.28L10.42 11.7v3.278H9.14a.394.394 0 0 0-.394.673l2.86 2.86a.558.558 0 0 0 .788 0l2.86-2.86a.394.394 0 0 0-.394-.673h-1.28V11.7l2.876 1.852v1.28c0 .353.425.526.673.278l2.86-2.86a.558.558 0 0 0 0-.788l-2.86-2.86c-.248-.248-.673-.075-.673.278v1.28L14.58 11.7V8.636h1.28a.394.394 0 0 0 .394-.673Z"/>
  </svg>
)

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
)

const MicrosoftLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
    <rect x="1" y="1" width="10.5" height="10.5" fill="#F25022"/>
    <rect x="12.5" y="1" width="10.5" height="10.5" fill="#7FBA00"/>
    <rect x="1" y="12.5" width="10.5" height="10.5" fill="#00A4EF"/>
    <rect x="12.5" y="12.5" width="10.5" height="10.5" fill="#FFB900"/>
  </svg>
)

const SlackLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
    <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52Zm1.27 0a2.527 2.527 0 0 1 2.522-2.52 2.527 2.527 0 0 1 2.522 2.52v6.313A2.527 2.527 0 0 1 8.834 24a2.527 2.527 0 0 1-2.523-2.522v-6.313Z" fill="#E01E5A"/>
    <path d="M8.834 5.042a2.528 2.528 0 0 1-2.523-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.522 2.522v2.52H8.834Zm0 1.271a2.527 2.527 0 0 1 2.522 2.521 2.527 2.527 0 0 1-2.522 2.523H2.522A2.527 2.527 0 0 1 0 8.834a2.527 2.527 0 0 1 2.522-2.521h6.312Z" fill="#36C5F0"/>
    <path d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.523h-2.522V8.834Zm-1.27 0a2.527 2.527 0 0 1-2.523 2.523 2.527 2.527 0 0 1-2.521-2.523V2.522A2.527 2.527 0 0 1 15.163 0a2.527 2.527 0 0 1 2.523 2.522v6.312Z" fill="#2EB67D"/>
    <path d="M15.163 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.163 24a2.527 2.527 0 0 1-2.521-2.522v-2.522h2.521Zm0-1.27a2.527 2.527 0 0 1-2.521-2.523 2.527 2.527 0 0 1 2.521-2.521h6.315A2.527 2.527 0 0 1 24 15.163a2.528 2.528 0 0 1-2.522 2.523h-6.315Z" fill="#ECB22E"/>
  </svg>
)

const NotionLogo = () => (
  <svg viewBox="0 0 24 24" fill="#000000" className="w-7 h-7">
    <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L18.29 2.14c-.467-.373-.746-.56-1.586-.466L3.713 2.7c-.467.046-.56.28-.373.466l1.119 1.04Zm.793 3.172v13.856c0 .747.373 1.027 1.214.98l14.523-.84c.84-.046.933-.56.933-1.166V6.354c0-.606-.233-.933-.746-.886l-15.177.886c-.56.047-.747.327-.747.886v.14Zm14.337.373c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.747 0-.933-.234-1.494-.933l-4.577-7.186v6.952l1.448.327s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.214-.14c-.094-.514.28-.886.747-.933l3.222-.186Z"/>
  </svg>
)

const GitHubLogo = () => (
  <svg viewBox="0 0 24 24" fill="#181717" className="w-7 h-7">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
)

const GmailLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457Z" fill="#EA4335"/>
  </svg>
)

const JiraLogo = () => (
  <svg viewBox="0 0 24 24" fill="#0052CC" className="w-7 h-7">
    <path d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005Zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.758a1.001 1.001 0 0 0-1.001-1.001ZM23 0H11.44a5.214 5.214 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1.005 1.005 0 0 0 23 0Z"/>
  </svg>
)

const integrations = [
  { name: 'Salesforce', Logo: SalesforceLogo },
  { name: 'SAP', Logo: SAPLogo },
  { name: 'Oracle', Logo: OracleLogo },
  { name: 'HubSpot', Logo: HubSpotLogo },
  { name: 'Snowflake', Logo: SnowflakeLogo },
  { name: 'Google Workspace', Logo: GoogleLogo },
  { name: 'Microsoft 365', Logo: MicrosoftLogo },
  { name: 'Slack', Logo: SlackLogo },
  { name: 'Notion', Logo: NotionLogo },
  { name: 'GitHub', Logo: GitHubLogo },
  { name: 'Gmail', Logo: GmailLogo },
  { name: 'Jira', Logo: JiraLogo },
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
                <integration.Logo />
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
