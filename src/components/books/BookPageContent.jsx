import { motion } from 'motion/react';

function KineticHeading({ text, size = 'text-[22px]' }) {
  const words = text.split(' ');
  return (
    <div className="relative pb-2">
      <h2 className={`font-serif ${size} font-semibold leading-tight text-[#2A1C16]`}>
        {words.map((word, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 + idx * 0.06, ease: 'easeOut' }}
            className="mr-1.5 inline-block"
          >
            {word}
          </motion.span>
        ))}
      </h2>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.55, delay: 0.24, ease: 'easeOut' }}
        className="mt-1.5 h-[1.5px] w-20 origin-left bg-gradient-to-r from-[#A88955] to-[#C5A36A]"
      />
    </div>
  );
}

function LetterReveal({ text, className = '' }) {
  return (
    <span className={className}>
      {text.split('').map((char, idx) => (
        <motion.span
          key={idx}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: 0.1 + idx * 0.03 }}
          className="inline-block"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

function HighlightedBody({ body, highlight }) {
  if (!body) return null;
  if (!highlight || !body.includes(highlight)) {
    return (
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.26 }}
        className="mt-2.5 font-sans text-[11px] leading-relaxed text-[#292521]"
      >
        {body}
      </motion.p>
    );
  }

  const [before, after] = body.split(highlight);
  return (
    <motion.p
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.26 }}
      className="mt-2.5 font-sans text-[11px] leading-relaxed text-[#292521]"
    >
      {before}
      <motion.span
        initial={{ backgroundSize: '0% 100%' }}
        animate={{ backgroundSize: '100% 100%' }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="bg-gradient-to-r from-[#C5A36A]/30 to-[#C5A36A]/30 bg-no-repeat px-1 font-medium text-[#38271F]"
      >
        {highlight}
      </motion.span>
      {after}
    </motion.p>
  );
}

function ArchiveDiagram({ label, tone = '#A88955' }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.22 }}
      className="relative mt-3 overflow-hidden border-y border-[#38271F]/20 bg-[#E6D8BE]/55 px-3 py-2"
    >
      <svg viewBox="0 0 260 78" className="h-[78px] w-full" aria-label={label} role="img">
        <path d="M18 39H242" stroke={tone} strokeOpacity=".38" strokeDasharray="3 4" />
        <path d="M58 18L130 39L202 18M58 60L130 39L202 60" stroke={tone} strokeOpacity=".72" fill="none" />
        {[58, 130, 202].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={39} r={i === 1 ? 8 : 5} fill="#F1E8D8" stroke={tone} strokeWidth="1.4" />
            <circle cx={x} cy={39} r="2" fill={tone} />
          </g>
        ))}
        <path d="M130 10V68" stroke="#38271F" strokeOpacity=".16" />
        <text x="130" y="75" textAnchor="middle" fill="#493328" fontSize="7" letterSpacing="2.1">{label}</text>
      </svg>
      <span className="absolute right-2 top-1 font-sans text-[8px] uppercase tracking-[0.16em] text-[#8f7242]">ARCHIVE SCHEMATIC</span>
    </motion.div>
  );
}

function ProjectPage({ pageData }) {
  return (
    <div className="mt-1 flex flex-1 flex-col overflow-hidden">
      <p className="font-sans text-[8px] font-semibold uppercase tracking-[0.18em] text-[#8f7242]">{pageData.title}</p>
      <KineticHeading text={pageData.heading} size="text-[19px]" />
      <ArchiveDiagram label={pageData.visualLabel} />
      <HighlightedBody body={pageData.body} />
      <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#38271F]/15 pt-2">
        <div>
          <p className="font-serif text-[11px] font-semibold text-[#38271F]">Problem</p>
          <p className="mt-0.5 font-sans text-[9px] leading-snug text-[#493328]">{pageData.problem}</p>
        </div>
        <div>
          <p className="font-serif text-[11px] font-semibold text-[#38271F]">Solution</p>
          <p className="mt-0.5 font-sans text-[9px] leading-snug text-[#493328]">{pageData.solution}</p>
        </div>
      </div>
      <p className="mt-2 border-l-2 border-[#C5A36A] pl-2 font-serif text-[10px] italic leading-snug text-[#493328]">Contribution — {pageData.contribution}</p>
      <div className="mt-2 flex flex-wrap gap-1">
        {pageData.features.map((feature, idx) => (
          <motion.span key={feature} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34 + idx * 0.05 }} className="rounded border border-[#38271F]/20 bg-[#E5D7BE] px-1.5 py-0.5 font-sans text-[8.5px] font-medium text-[#2A1C16]">
            {feature}
          </motion.span>
        ))}
      </div>
      <div className="mt-1 flex flex-wrap gap-x-2 gap-y-0.5 font-sans text-[8px] uppercase tracking-[0.08em] text-[#8f7242]">
        {pageData.tech.map((item) => <span key={item}>· {item}</span>)}
      </div>
    </div>
  );
}

function WorksPage({ pageData }) {
  return (
    <div className="flex flex-1 flex-col justify-center py-2">
      <span className="mb-3 h-px w-12 bg-[#C5A36A]" />
      <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#8f7242]">Royal Archive · Projects Book</p>
      <KineticHeading text={pageData.heading} size="text-[31px]" />
      <HighlightedBody body={pageData.body} />
      <ArchiveDiagram label="IDEA → SYSTEM → FIELD" />
      <div className="mt-4 space-y-1.5">
        {pageData.projects.map((project, idx) => (
          <motion.div key={project} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.34 + idx * 0.08 }} className="flex items-center gap-2 border-b border-[#38271F]/15 pb-1 font-serif text-[13px] text-[#38271F]">
            <span className="font-sans text-[9px] text-[#A88955]">0{idx + 1}</span>{project}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function WhiteboardArtifact({ variant = 'network' }) {
  if (variant === 'security') {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative mt-4 border border-[#2B6660]/35 bg-[#E5EFE9] p-3">
        <p className="font-sans text-[8px] uppercase tracking-[0.18em] text-[#2B6660]">AES-GCM / CLIENT SIDE</p>
        <div className="mt-3 flex items-center justify-between gap-2">
          {['PLAIN', 'CIPHER', 'ROOM'].map((label, idx) => (
            <motion.div key={label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.14 }} className="flex h-12 flex-1 flex-col items-center justify-center border border-[#2B6660]/45 bg-[#F1E8D8] font-sans text-[8px] text-[#24504D]">
              <span className="text-[13px]">{idx === 1 ? '•••' : idx === 2 ? '⌁' : 'Aa'}</span>{label}
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8 }} className="mt-3 h-px origin-left bg-[#C5A36A]" />
      </motion.div>
    );
  }
  return (
    <div className="relative mt-4 border-y border-[#2B6660]/35 bg-[#E7F0EA] px-2 py-3">
      <span className="absolute right-2 top-1 font-sans text-[8px] uppercase tracking-[0.16em] text-[#2B6660]">LIVE PATH</span>
      <svg viewBox="0 0 260 94" className="h-[94px] w-full">
        <path d="M18 70C66 70 68 23 115 23S158 70 207 70 220 28 242 28" fill="none" stroke="#2B6660" strokeWidth="1.2" strokeDasharray="4 4" />
        <path d="M18 28C48 28 52 58 89 58s38-30 70-30 40 36 83 36" fill="none" stroke="#A88955" strokeWidth="1" strokeDasharray="2 5" />
        {[18, 89, 159, 242].map((cx, idx) => (
          <g key={cx}><circle cx={cx} cy={idx % 2 ? 58 : 70} r="6" fill="#F1E8D8" stroke="#2B6660" /><circle cx={cx} cy={idx % 2 ? 58 : 70} r="2" fill="#2B6660" /></g>
        ))}
        <motion.circle r="3.2" fill="#C5A36A" animate={{ cx: [18, 89, 159, 242], cy: [70, 58, 70, 28] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }} />
      </svg>
    </div>
  );
}

function BlackoutArtifact({ variant = 'progression' }) {
  if (variant === 'auth') {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative mt-4 overflow-hidden border border-[#7D343A]/55 bg-[#242022] p-3 text-[#E4D5C2]">
        <motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }} className="absolute inset-y-0 w-8 bg-[#A54D4D]/20 blur-sm" />
        <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#C0716D]">ACCESS ARCHITECTURE // CLEARANCE REQUIRED</p>
        <div className="mt-3 space-y-2 font-mono text-[9px]">
          {['IDENTITY', 'ROLE', 'REQUEST'].map((label, idx) => <div key={label} className="flex items-center gap-2"><span className="w-14 text-[#C0716D]">{label}</span><span className="h-2 flex-1 bg-[#E4D5C2]/20" /><span className="text-[#C5A36A]">{idx === 2 ? 'ALLOW?' : 'LOCKED'}</span></div>)}
        </div>
      </motion.div>
    );
  }
  if (variant === 'dossier') {
    return (
      <div className="relative mt-4 border-l-4 border-[#7D343A] bg-[#E7D9C7] p-3">
        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#7D343A]">FIELD DOSSIER / EVENT CONTROL</p>
        <div className="mt-3 space-y-1.5">
          {['BRIEFING', 'CHALLENGE', 'SCOREBOARD'].map((item, idx) => <motion.div key={item} initial={{ width: 0, opacity: 0 }} animate={{ width: '100%', opacity: 1 }} transition={{ delay: idx * 0.18 }} className="flex items-center justify-between border-b border-[#7D343A]/25 pb-1 font-serif text-[12px] text-[#3A2024]"><span>{item}</span><span className="font-mono text-[8px] text-[#7D343A]">CONTROL {idx + 1}</span></motion.div>)}
        </div>
      </div>
    );
  }
  return (
    <div className="relative mt-4 border border-[#7D343A]/55 bg-[#242022] p-3 text-[#E4D5C2]">
      <div className="absolute right-0 top-7 h-3 w-20 bg-[#7D343A]/60" />
      <div className="absolute right-5 top-12 h-3 w-12 bg-[#7D343A]/45" />
      <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#C0716D]">CASE FILE 02 / CLASSIFIED</p>
      <p className="mt-3 font-serif text-[22px] tracking-[0.12em] text-[#E4D5C2]">BLACKOUT</p>
      <p className="mt-1 font-mono text-[8px] text-[#C5A36A]">TEAM PROGRESSION // FLAG VALIDATION</p>
    </div>
  );
}

function LunarArtifact({ variant = 'observations' }) {
  if (variant === 'alignment') {
    return (
      <div className="relative mt-4 overflow-hidden border border-[#56627D]/35 bg-[#E7E9ED] p-2">
        <svg viewBox="0 0 260 112" className="h-[112px] w-full">
          {[20, 52, 84, 116, 148, 180, 212, 244].map((x) => <path key={x} d={`M${x} 0V112`} stroke="#56627D" strokeOpacity=".22" strokeWidth=".6" />)}
          {[16, 44, 72, 100].map((y) => <path key={y} d={`M0 ${y}H260`} stroke="#56627D" strokeOpacity=".22" strokeWidth=".6" />)}
          <path d="M14 86C72 20 120 92 174 31S222 28 248 18" fill="none" stroke="#A88955" strokeWidth="1.3" />
          <motion.path d="M14 86C72 20 120 92 174 31S222 28 248 18" fill="none" stroke="#3B4868" strokeWidth="2" strokeDasharray="2 80" animate={{ strokeDashoffset: [0, -80] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }} />
          {[34, 96, 171, 232].map((cx, idx) => <circle key={cx} cx={cx} cy={[63, 58, 34, 24][idx]} r="3.4" fill="#F1E8D8" stroke="#3B4868" />)}
        </svg>
        <span className="absolute right-2 top-1 font-sans text-[8px] tracking-[0.16em] text-[#56627D]">GRID REF / 23.4°</span>
      </div>
    );
  }
  if (variant === 'telemetry') {
    return (
      <div className="relative mt-4 border border-[#56627D]/35 bg-[#E7E9ED] p-3">
        <p className="font-sans text-[8px] uppercase tracking-[0.18em] text-[#56627D]">PAIRWISE DISTANCE / TELEMETRY</p>
        <div className="mt-3 flex items-end gap-2 border-b border-[#56627D]/35 pb-1">
          {[24, 44, 31, 60, 39, 72, 51].map((height, idx) => <motion.div key={idx} initial={{ height: 0 }} animate={{ height }} transition={{ delay: idx * 0.08 }} className="flex-1 bg-[#56627D]/55" />)}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[8px] text-[#56627D]"><span>OBS A</span><span>OBS B</span><span>Δ 0.018</span></div>
      </div>
    );
  }
  return (
    <div className="relative mt-4 border border-[#56627D]/35 bg-[#E7E9ED] p-2">
      <svg viewBox="0 0 260 112" className="h-[112px] w-full">
        <defs><radialGradient id="lunarSurface"><stop offset="0" stopColor="#B8B8B5" /><stop offset="1" stopColor="#6B7180" /></radialGradient></defs>
        <circle cx="62" cy="56" r="35" fill="url(#lunarSurface)" opacity=".75" />
        <circle cx="198" cy="56" r="35" fill="url(#lunarSurface)" opacity=".52" />
        <path d="M97 56H163" stroke="#A88955" strokeDasharray="3 4" />
        <path d="M62 20V92M27 56H97M198 20V92M163 56H233" stroke="#3B4868" strokeOpacity=".45" strokeWidth=".7" />
        <motion.circle cx="62" cy="56" r="6" fill="none" stroke="#A88955" animate={{ r: [5, 17, 5], opacity: [1, .2, 1] }} transition={{ duration: 2.1, repeat: Infinity }} />
        <motion.path d="M94 56C121 21 142 91 166 56" fill="none" stroke="#A88955" strokeWidth="1.2" strokeDasharray="3 3" animate={{ strokeDashoffset: [0, -24] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }} />
        <text x="62" y="106" textAnchor="middle" fill="#56627D" fontSize="7">OHRC / TMC-2</text><text x="198" y="106" textAnchor="middle" fill="#56627D" fontSize="7">IIRS / MATCH</text>
      </svg>
    </div>
  );
}

function CycloneArtifact({ variant = 'track' }) {
  if (variant === 'dispatch') {
    return (
      <div className="relative mt-4 overflow-hidden border border-[#416B73]/45 bg-[#DDE8E6] p-2">
        <svg viewBox="0 0 260 105" className="h-[105px] w-full">
          <path d="M0 30H260M0 70H260M60 0V105M145 0V105M218 0V105" stroke="#416B73" strokeOpacity=".22" />
          <path d="M20 82L78 62L126 76L188 37L240 55" fill="none" stroke="#C17A48" strokeWidth="1.5" />
          {[20, 78, 126, 188, 240].map((cx, idx) => <motion.circle key={cx} cx={cx} cy={[82, 62, 76, 37, 55][idx]} r="4" fill={idx === 2 ? '#B04F46' : '#416B73'} animate={{ scale: [1, 1.35, 1] }} transition={{ delay: idx * .12, duration: 1.8, repeat: Infinity }} />)}
          <text x="8" y="15" fill="#416B73" fontSize="7" letterSpacing="1.5">RRAS RESOURCE NETWORK</text>
        </svg>
      </div>
    );
  }
  if (variant === 'stack') {
    return (
      <div className="relative mt-4 border border-[#416B73]/45 bg-[#DDE8E6] p-3">
        <p className="font-sans text-[8px] uppercase tracking-[0.18em] text-[#416B73]">OPERATIONAL LAYERS</p>
        <div className="mt-3 space-y-1.5">{['METEOROLOGY', 'HAZARD', 'DISPATCH', 'ALERT'].map((label, idx) => <motion.div key={label} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * .12 }} className="flex items-center gap-2"><span className="w-20 font-mono text-[8px] text-[#416B73]">{label}</span><div className="h-2 flex-1" style={{ backgroundColor: idx === 1 ? '#B04F46' : '#416B73', opacity: .2 + idx * .12 }} /><span className="font-mono text-[8px] text-[#416B73]">0{idx + 1}</span></motion.div>)}</div>
      </div>
    );
  }
  return (
    <div className="relative mt-4 overflow-hidden border border-[#416B73]/45 bg-[#DDE8E6] p-2">
      <span className="absolute right-2 top-1 font-sans text-[8px] tracking-[0.16em] text-[#416B73]">RADAR / 06:40 UTC</span>
      <svg viewBox="0 0 260 112" className="h-[112px] w-full">
        <path d="M0 32C54 22 94 45 132 30S208 18 260 35M0 82C64 66 94 93 150 75S212 73 260 85" fill="none" stroke="#416B73" strokeOpacity=".3" />
        <path d="M12 92C44 75 64 84 82 59S107 23 138 47S158 89 196 70S228 45 248 50" fill="none" stroke="#B04F46" strokeWidth="2" strokeDasharray="5 4" />
        <motion.path d="M128 57L245 20A124 124 0 0 0 204 96Z" fill="#B04F46" opacity=".12" animate={{ rotate: 360 }} style={{ transformOrigin: '128px 57px' }} transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }} />
        <circle cx="128" cy="57" r="7" fill="none" stroke="#B04F46" /><circle cx="128" cy="57" r="2" fill="#B04F46" />
      </svg>
    </div>
  );
}

function ProjectContribution({ text }) {
  return <p className="mt-3 border-l-2 border-[#C5A36A] pl-2 font-serif text-[10px] italic leading-snug text-[#493328]"><span className="not-italic font-semibold">Contribution record — </span>{text}</p>;
}

function ProjectList({ items, className = '' }) {
  return <div className={`space-y-1.5 ${className}`}>{items.map((item, idx) => <motion.div key={item} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .22 + idx * .07 }} className="flex items-start gap-2 border-b border-[#38271F]/12 pb-1 font-sans text-[10px] leading-snug text-[#38271F]"><span className="font-mono text-[8px] text-[#A88955]">0{idx + 1}</span><span>{item}</span></motion.div>)}</div>;
}

export function BookPageContent({
  side,
  pageData,
  pageIndex,
  totalPages,
  isTurning = false,
  has3DPortrait = false,
  onPrev,
  onNext,
  onClose,
}) {
  if (!pageData) return null;

  let skillDelayCounter = 0;

  // PAGE 02 — FULL-BLEED CURVED 3D PORTRAIT (image + typography mapped onto 3D mesh!)
  if (pageData.type === 'portrait') {
    return (
      <div
        key={`${side}-${pageIndex}`}
        className={`relative h-[440px] w-[310px] overflow-hidden select-none ${
          has3DPortrait ? 'bg-transparent' : 'bg-[#211A16]'
        }`}
      >
        {!isTurning && !has3DPortrait && (
          <>
            <motion.img
              src={pageData.imageSrc}
              alt={pageData.captionName}
              initial={{ opacity: 0.4, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
              style={{
                filter: 'sepia(0.08) saturate(0.92) contrast(1.04) brightness(0.98)',
              }}
              className="h-full w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#160f0b]/88 via-[#160f0b]/40 to-transparent"
            />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
              className="absolute inset-x-5 bottom-11 text-left"
            >
              <p className="font-serif text-[23px] font-medium leading-tight tracking-wide text-[#F1E8D8]">
                <LetterReveal text={pageData.captionName} />
              </p>
              <p className="mt-0.5 font-sans text-[10.5px] font-medium tracking-[0.14em] text-[#E5D7BE]/90">
                {pageData.captionRole}
              </p>
            </motion.div>
          </>
        )}

        {has3DPortrait && !isTurning && (
          <div className="pointer-events-none absolute inset-x-5 bottom-11 text-left">
            <p className="font-serif text-[23px] font-medium leading-tight tracking-wide text-[#F1E8D8]">
              <LetterReveal text={pageData.captionName} />
            </p>
            <p className="mt-0.5 font-sans text-[10.5px] font-medium tracking-[0.14em] text-[#E5D7BE]/90">
              {pageData.captionRole}
            </p>
          </div>
        )}

        {/* Discreet On-Page Footer Controls */}
        <div className="absolute inset-x-5 bottom-3 flex items-center justify-between text-[10px] text-[#E5D7BE]/90">
          <span className="font-serif italic">
            {String(pageIndex * 2 + 2).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-1.5">
            {totalPages > 1 && (
              <button
                type="button"
                disabled={pageIndex >= totalPages - 1 || isTurning}
                onClick={onNext}
                className="rounded border border-[#E5D7BE]/35 bg-[#211A16]/65 px-2 py-0.5 font-sans font-medium text-[#F1E8D8] transition hover:bg-[#211A16]/90 disabled:opacity-30"
              >
                Next →
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded bg-[#211A16]/85 px-2.5 py-0.5 font-sans font-medium text-[#F1E8D8] transition hover:bg-[#38271F]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  const renderSpecializedBody = () => {
    if (isTurning) return null;

    if (pageData.type === 'works') return <WorksPage pageData={pageData} />;

    if (pageData.type === 'whiteboardIntro') {
      return <div className="mt-1 flex flex-1 flex-col justify-center text-[#24504D]">
        <p className="font-sans text-[8px] uppercase tracking-[0.2em] text-[#2B6660]">Communication Engineering Journal / 01</p>
        <h2 className="mt-2 font-serif text-[29px] font-semibold leading-[0.92] text-[#193B39]">WHITEBOARD</h2>
        <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.1em] text-[#2B6660]">{pageData.heading}</p>
        <WhiteboardArtifact />
        <p className="mt-3 font-serif text-[13px] leading-relaxed text-[#24504D]">{pageData.body}</p>
        <div className="mt-3 border-l-2 border-[#2B6660] pl-3"><p className="font-sans text-[8px] uppercase tracking-[0.16em] text-[#2B6660]">The problem</p><p className="mt-1 font-serif text-[11px] leading-snug">{pageData.problem}</p></div>
      </div>;
    }
    if (pageData.type === 'whiteboardNetwork') {
      return <div className="mt-1 flex flex-1 flex-col justify-center text-[#24504D]">
        <p className="font-sans text-[8px] uppercase tracking-[0.18em] text-[#2B6660]">TRANSMISSION STUDY / CONNECTION GRAPH</p>
        <KineticHeading text={pageData.heading} size="text-[23px]" />
        <WhiteboardArtifact />
        <p className="mt-3 font-sans text-[10px] leading-relaxed">{pageData.body}</p>
        <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-[8px] uppercase tracking-[0.08em] text-[#2B6660]"><span className="border border-[#2B6660]/30 p-2">INVITE → ROOM</span><span className="border border-[#2B6660]/30 p-2">ROOM → RELAY</span><span className="border border-[#2B6660]/30 p-2">RELAY → CLIENT</span><span className="border border-[#2B6660]/30 p-2">STATE → UI</span></div>
      </div>;
    }
    if (pageData.type === 'whiteboardEngineering') {
      return <div className="mt-1 flex flex-1 flex-col justify-between text-[#24504D]">
        <div><p className="font-sans text-[8px] uppercase tracking-[0.18em] text-[#2B6660]">ENGINEERING NOTES / STACK</p><KineticHeading text={pageData.heading} size="text-[25px]" /><p className="mt-2 font-serif text-[12px] leading-relaxed">{pageData.body}</p><WhiteboardArtifact /></div>
        <div className="mt-3 border-t border-[#2B6660]/25 pt-2"><p className="font-sans text-[8px] uppercase tracking-[0.18em] text-[#2B6660]">Observed system behaviours</p><ProjectList items={pageData.features} /></div>
      </div>;
    }
    if (pageData.type === 'whiteboardSecurity') {
      return <div className="mt-1 flex flex-1 flex-col justify-center text-[#24504D]"><p className="font-sans text-[8px] uppercase tracking-[0.18em] text-[#2B6660]">SECURITY REGISTER / MESSAGE INTEGRITY</p><KineticHeading text={pageData.heading} size="text-[23px]" /><WhiteboardArtifact variant="security" /><p className="mt-3 font-sans text-[10px] leading-relaxed">{pageData.body}</p><div className="mt-3 flex flex-wrap gap-1.5"><span className="border border-[#2B6660]/35 px-2 py-1 font-mono text-[8px]">TURNSTILE</span><span className="border border-[#2B6660]/35 px-2 py-1 font-mono text-[8px]">VALIDATE</span><span className="border border-[#2B6660]/35 px-2 py-1 font-mono text-[8px]">RATE LIMIT</span></div></div>;
    }
    if (pageData.type === 'whiteboardDetails') {
      return <div className="mt-1 flex flex-1 flex-col justify-center text-[#24504D]"><p className="font-sans text-[8px] uppercase tracking-[0.18em] text-[#2B6660]">DETAILS / FINAL FOLIO</p><KineticHeading text={pageData.heading} size="text-[24px]" /><ProjectList items={pageData.features} className="mt-3" /><ProjectContribution text={pageData.contribution} /><p className="mt-3 font-mono text-[8px] leading-relaxed text-[#2B6660]">{pageData.linkNote}</p></div>;
    }
    if (pageData.type === 'whiteboardStack') {
      return <div className="mt-1 flex flex-1 flex-col justify-center text-[#24504D]"><p className="font-sans text-[8px] uppercase tracking-[0.18em] text-[#2B6660]">TECHNOLOGY LEDGER / VERIFIED STACK</p><KineticHeading text={pageData.heading} size="text-[24px]" /><p className="mt-2 font-serif text-[12px] leading-relaxed">{pageData.body}</p><div className="mt-4 grid grid-cols-2 gap-2">{pageData.tech.map((item, idx) => <motion.div key={item} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18 + idx * .08 }} className="border border-[#2B6660]/35 bg-[#E7F0EA] p-2 font-mono text-[9px] text-[#24504D]"><span className="mr-1 text-[#C5A36A]">0{idx + 1}</span>{item}</motion.div>)}</div><p className="mt-4 font-mono text-[8px] leading-relaxed text-[#2B6660]">{pageData.linkNote}</p></div>;
    }

    if (pageData.type === 'blackoutIntro') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#E7D9C7] px-1 text-[#3A2024]"><p className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#7D343A]">CLASSIFIED SECURITY DOSSIER / 02</p><KineticHeading text={pageData.title} size="text-[26px]" /><BlackoutArtifact /><p className="mt-3 font-serif text-[12px] leading-relaxed">{pageData.body}</p><div className="mt-3 border-t border-[#7D343A]/35 pt-2"><p className="font-mono text-[8px] uppercase text-[#7D343A]">CASE OBJECTIVE</p><p className="mt-1 font-serif text-[11px] leading-snug">{pageData.problem}</p></div></div>;
    }
    if (pageData.type === 'blackoutProgression') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#242022] p-2 text-[#E4D5C2]"><p className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#C0716D]">CHALLENGE MAP / FLAG VALIDATION</p><h2 className="mt-2 font-mono text-[21px] uppercase leading-tight text-[#E4D5C2]">{pageData.heading}</h2><p className="mt-2 font-mono text-[9px] leading-relaxed text-[#C9B9A8]">{pageData.body}</p><div className="mt-4 space-y-2">{['STAGE 01 / BRIEF', 'STAGE 02 / BREACH', 'STAGE 03 / VERIFY', 'STAGE 04 / ADVANCE'].map((stage, idx) => <motion.div key={stage} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * .13 }} className="flex items-center gap-2 font-mono text-[9px]"><span className="h-2 w-2 border border-[#C0716D]" /><span className={idx === 3 ? 'text-[#C5A36A]' : 'text-[#C9B9A8]'}>{stage}</span><span className="ml-auto text-[8px] text-[#7D343A]">{idx < 3 ? 'LOCKED' : 'FLAG →'}</span></motion.div>)}</div><motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} className="mt-4 h-1 origin-left bg-[#7D343A]" /></div>;
    }
    if (pageData.type === 'blackoutAuth') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#242022] p-2 text-[#E4D5C2]"><p className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#C0716D]">ACCESS ARCHITECTURE / GATE 01</p><KineticHeading text={pageData.heading} size="text-[24px]" /><BlackoutArtifact variant="auth" /><p className="mt-3 font-mono text-[9px] leading-relaxed text-[#C9B9A8]">{pageData.body}</p><ProjectList items={pageData.tech} className="mt-3" /></div>;
    }
    if (pageData.type === 'blackoutDossier') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#E7D9C7] p-1 text-[#3A2024]"><p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#7D343A]">ADMINISTRATIVE RECORD / EVENT CONTROL</p><KineticHeading text={pageData.heading} size="text-[23px]" /><p className="mt-2 font-serif text-[12px] leading-relaxed">{pageData.body}</p><BlackoutArtifact variant="dossier" /><ProjectList items={pageData.notes} className="mt-3" /></div>;
    }
    if (pageData.type === 'blackoutDetails') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#E7D9C7] p-1 text-[#3A2024]"><p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#7D343A]">DETAILS / EVIDENCE INDEX</p><KineticHeading text={pageData.heading} size="text-[23px]" /><ProjectList items={pageData.features} className="mt-3" /><ProjectContribution text={pageData.contribution} /></div>;
    }
    if (pageData.type === 'blackoutClosing') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#242022] p-3 text-[#E4D5C2]"><span className="font-mono text-[8px] text-[#C0716D]">FINAL REPORT / 02</span><h2 className="mt-3 font-mono text-[21px] leading-tight tracking-[0.12em]">{pageData.heading}</h2><div className="my-5 h-px bg-[#7D343A]" /><p className="font-serif text-[14px] leading-relaxed">{pageData.body}</p><p className="mt-4 font-mono text-[8px] leading-relaxed text-[#C0716D]">{pageData.linkNote}</p></div>;
    }

    if (pageData.type === 'lunarIntro') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#E7E9ED] p-1 text-[#3B4868]"><p className="font-sans text-[8px] uppercase tracking-[0.18em]">SCIENTIFIC RESEARCH JOURNAL / 03</p><h2 className="mt-2 font-serif text-[24px] font-semibold leading-tight">LUNAR MULTI-SENSOR</h2><p className="mt-1 font-sans text-[9px] uppercase tracking-[0.08em]">{pageData.heading}</p><LunarArtifact /><p className="mt-3 font-serif text-[12px] leading-relaxed">{pageData.body}</p><div className="mt-3 border-t border-[#56627D]/35 pt-2"><p className="font-sans text-[8px] uppercase">Research question</p><p className="mt-1 font-serif text-[11px] leading-snug">{pageData.problem}</p></div></div>;
    }
    if (pageData.type === 'lunarObservations') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#E7E9ED] p-1 text-[#3B4868]"><p className="font-sans text-[8px] uppercase tracking-[0.18em]">OBSERVATION PLATE / SENSOR REGISTER</p><KineticHeading text={pageData.heading} size="text-[23px]" /><LunarArtifact /><p className="mt-3 font-sans text-[10px] leading-relaxed">{pageData.body}</p><div className="mt-4 flex justify-between border-y border-[#56627D]/35 py-2 font-mono text-[8px]"><span>OHRC</span><span>TMC-2</span><span>IIRS</span></div></div>;
    }
    if (pageData.type === 'lunarAlignment') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#E7E9ED] p-1 text-[#3B4868]"><p className="font-sans text-[8px] uppercase tracking-[0.18em]">ALIGNMENT NOTES / GRID REF</p><KineticHeading text={pageData.heading} size="text-[24px]" /><LunarArtifact variant="alignment" /><p className="mt-3 font-serif text-[12px] leading-relaxed">{pageData.body}</p><p className="mt-4 font-mono text-[8px] uppercase tracking-[0.12em] text-[#A88955]">Coordinate retrieval → comparison → topology radar</p></div>;
    }
    if (pageData.type === 'lunarTelemetry') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#E7E9ED] p-1 text-[#3B4868]"><p className="font-sans text-[8px] uppercase tracking-[0.18em]">MEASUREMENT LOG / DEEP FEATURE TELEMETRY</p><KineticHeading text={pageData.heading} size="text-[23px]" /><LunarArtifact variant="telemetry" /><p className="mt-3 font-sans text-[10px] leading-relaxed">{pageData.body}</p><ProjectList items={pageData.tech} className="mt-3" /></div>;
    }
    if (pageData.type === 'lunarDetails') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#E7E9ED] p-1 text-[#3B4868]"><p className="font-sans text-[8px] uppercase tracking-[0.18em]">DETAILS / OBSERVATION INDEX</p><KineticHeading text={pageData.heading} size="text-[24px]" /><ProjectList items={pageData.features} className="mt-3" /><ProjectContribution text={pageData.contribution} /></div>;
    }
    if (pageData.type === 'lunarClosing') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#E7E9ED] p-3 text-[#3B4868]"><span className="font-mono text-[8px] text-[#56627D]">RESEARCH LOG / 03</span><h2 className="mt-3 font-serif text-[25px] leading-tight">{pageData.heading}</h2><div className="my-5 h-px bg-[#A88955]" /><p className="font-serif text-[14px] leading-relaxed">{pageData.body}</p><p className="mt-4 font-mono text-[8px] leading-relaxed text-[#56627D]">{pageData.linkNote}</p></div>;
    }

    if (pageData.type === 'cycloneIntro') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#DDE8E6] p-1 text-[#416B73]"><p className="font-sans text-[8px] uppercase tracking-[0.18em]">EMERGENCY INTELLIGENCE ATLAS / 04</p><h2 className="mt-2 font-serif text-[28px] font-semibold leading-[.95]">CYCLONE-OS</h2><p className="mt-1 font-sans text-[9px] uppercase tracking-[0.08em]">{pageData.heading}</p><CycloneArtifact /><p className="mt-3 font-serif text-[12px] leading-relaxed">{pageData.body}</p><div className="mt-3 border-l-2 border-[#B04F46] pl-3"><p className="font-sans text-[8px] uppercase">Operational problem</p><p className="mt-1 font-serif text-[11px] leading-snug">{pageData.problem}</p></div></div>;
    }
    if (pageData.type === 'cycloneTrack') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#DDE8E6] p-1 text-[#416B73]"><p className="font-sans text-[8px] uppercase tracking-[0.18em]">STORM TRACK / LIVE WEATHER PLATE</p><KineticHeading text={pageData.heading} size="text-[24px]" /><CycloneArtifact /><p className="mt-3 font-sans text-[10px] leading-relaxed">{pageData.body}</p><div className="mt-4 flex justify-between font-mono text-[8px] uppercase text-[#B04F46]"><span>TRACK</span><span>ALERT</span><span>MONITOR</span></div></div>;
    }
    if (pageData.type === 'cycloneDispatch') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#DDE8E6] p-1 text-[#416B73]"><p className="font-sans text-[8px] uppercase tracking-[0.18em]">RESPONSE ATLAS / RRAS NETWORK</p><KineticHeading text={pageData.heading} size="text-[25px]" /><CycloneArtifact variant="dispatch" /><p className="mt-3 font-serif text-[12px] leading-relaxed">{pageData.body}</p><p className="mt-4 font-mono text-[8px] uppercase tracking-[0.12em] text-[#B04F46]">Hazard → resource → response</p></div>;
    }
    if (pageData.type === 'cycloneStack') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#DDE8E6] p-1 text-[#416B73]"><p className="font-sans text-[8px] uppercase tracking-[0.18em]">SYSTEM LEDGER / IMPLEMENTATION</p><KineticHeading text={pageData.heading} size="text-[23px]" /><CycloneArtifact variant="stack" /><p className="mt-3 font-sans text-[10px] leading-relaxed">{pageData.body}</p><ProjectList items={pageData.tech} className="mt-3" /></div>;
    }
    if (pageData.type === 'cycloneDetails') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#DDE8E6] p-1 text-[#416B73]"><p className="font-sans text-[8px] uppercase tracking-[0.18em]">DETAILS / OPERATIONAL INDEX</p><KineticHeading text={pageData.heading} size="text-[24px]" /><ProjectList items={pageData.features} className="mt-3" /><ProjectContribution text={pageData.contribution} /></div>;
    }
    if (pageData.type === 'cycloneClosing') {
      return <div className="mt-1 flex flex-1 flex-col justify-center bg-[#DDE8E6] p-3 text-[#416B73]"><span className="font-mono text-[8px] text-[#B04F46]">FIELD ATLAS / 04</span><h2 className="mt-3 font-serif text-[25px] leading-tight">{pageData.heading}</h2><div className="my-5 h-px bg-[#B04F46]" /><p className="font-serif text-[14px] leading-relaxed">{pageData.body}</p><p className="mt-4 font-mono text-[8px] leading-relaxed text-[#416B73]">{pageData.linkNote}</p></div>;
    }

    if (pageData.type === 'project') return <ProjectPage pageData={pageData} />;

    if (pageData.type === 'projectNotes') {
      return (
        <div className="mt-1 flex flex-1 flex-col justify-center">
          <KineticHeading text={pageData.heading} size="text-[24px]" />
          <HighlightedBody body={pageData.body} />
          <ArchiveDiagram label="TRACE / VERIFY / RECORD" />
          <div className="mt-4 space-y-2 border-l border-[#C5A36A] pl-4">
            {pageData.notes.map((note, idx) => (
              <motion.div key={note} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + idx * 0.1 }} className="font-serif text-[14px] text-[#38271F]">
                <span className="mr-2 font-sans text-[9px] text-[#A88955]">0{idx + 1}</span>{note}
              </motion.div>
            ))}
          </div>
        </div>
      );
    }

    // PAGE 01 — THE AUTHOR
    if (pageData.type === 'author') {
      return (
        <div className="flex flex-1 flex-col justify-center py-2">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-px w-6 bg-[#C5A36A]" />
            <span className="font-serif text-[11px] uppercase tracking-[0.2em] text-[#876044]">
              Autobiography
            </span>
          </div>
          <p className="font-serif text-xs uppercase tracking-[0.22em] text-[#493328]">
            <LetterReveal text={pageData.authorName} />
          </p>
          <div className="mt-2">
            <KineticHeading text={pageData.heading} size="text-[30px]" />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35 }}
            className="mt-3 font-serif text-sm italic leading-relaxed text-[#38271F]"
          >
            {pageData.supporting}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-7 border-t border-[#38271F]/15 pt-3 font-serif text-base italic text-[#876044]"
          >
            — {pageData.signature}
          </motion.p>
        </div>
      );
    }

    // PAGE 02 — THE PORTRAIT
    if (pageData.type === 'portrait') {
      return (
        <div className="flex flex-1 flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="relative w-full max-w-[225px] rounded-sm border-2 border-[#C5A36A] bg-[#E9DDC8] p-1.5 shadow-[0_10px_24px_rgba(33,26,22,0.18)]"
          >
            <motion.div
              initial={{ clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.4 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
              className="overflow-hidden border border-[#38271F]/25"
            >
              <img
                src={pageData.imageSrc}
                alt={pageData.captionName}
                className="h-[248px] w-full object-cover object-top"
              />
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.45 }}
            className="mt-3 text-center"
          >
            <p className="font-serif text-base font-semibold text-[#211A16]">
              <LetterReveal text={pageData.captionName} />
            </p>
            <p className="font-sans text-[10px] tracking-[0.12em] text-[#876044]">
              {pageData.captionRole}
            </p>
          </motion.div>
        </div>
      );
    }

    // PAGE 04 — THE FOUNDATION (Academic Chapter)
    if (pageData.type === 'academic') {
      const subjects = [
        { symbol: 'Φ', name: 'Physics' },
        { symbol: 'Δ', name: 'Chemistry' },
        { symbol: '∑', name: 'Mathematics' },
      ];

      return (
        <div className="flex flex-1 flex-col justify-center py-2">
          <KineticHeading text={pageData.institution} size="text-[24px]" />

          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            className="mt-2 font-sans text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#876044]"
          >
            {pageData.period}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.28 }}
            className="mt-3 font-serif text-[15px] font-medium leading-snug text-[#38271F]"
          >
            {pageData.degree}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="mt-4 border-y border-[#38271F]/15 py-3"
          >
            <p className="mb-2.5 font-serif text-[11px] italic text-[#876044]">
              Science Stream — PCM
            </p>
            <div className="grid grid-cols-3 gap-2">
              {subjects.map((subj, idx) => (
                <motion.div
                  key={subj.name}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.42 + idx * 0.08 }}
                  className="rounded border border-[#C5A36A]/45 bg-[#FAF6EE]/70 py-2 text-center"
                >
                  <span className="block font-serif text-base text-[#A88955]">
                    {subj.symbol}
                  </span>
                  <span className="mt-0.5 block font-sans text-[9.5px] font-medium text-[#211A16]">
                    {subj.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.58 }}
            className="mt-4 font-serif text-xs italic leading-relaxed text-[#493328]"
          >
            Where analytical thinking and scientific curiosity first took shape.
          </motion.p>
        </div>
      );
    }

    // PAGE 05 — THE UNIVERSITY CHAPTER
    if (pageData.type === 'university') {
      return (
        <div className="mt-2 flex flex-1 flex-col justify-between py-1">
          <div>
            <KineticHeading text={pageData.institution} size="text-[21px]" />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.24 }}
              className="mt-1.5 font-serif text-[13px] font-semibold text-[#493328]"
            >
              {pageData.degree}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32 }}
              className="mt-2 flex items-center justify-between border-y border-[#38271F]/15 py-1.5 font-sans text-[10.5px] text-[#876044]"
            >
              <span>{pageData.period}</span>
              <span>{pageData.location}</span>
            </motion.div>
            <HighlightedBody body={pageData.body} />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="flex items-center gap-3 pt-2 text-[#876044]"
          >
            <svg width="42" height="32" viewBox="0 0 42 32" fill="none">
              <circle cx="7" cy="16" r="3" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="21" cy="7" r="3" stroke="#C5A36A" strokeWidth="1.2" />
              <circle cx="21" cy="25" r="3" stroke="#C5A36A" strokeWidth="1.2" />
              <circle cx="35" cy="16" r="3" stroke="currentColor" strokeWidth="1.2" />
              <path d="M10 15L18 8M10 17L18 24M24 8L32 15M24 24L32 17" stroke="currentColor" strokeWidth="1" />
            </svg>
            <span className="font-serif text-[11px] italic text-[#493328]">
              Foundations of Software Engineering
            </span>
          </motion.div>
        </div>
      );
    }

    // PAGE 06 — ENGINEERING PRINCIPLES
    if (pageData.type === 'principles') {
      return (
        <div className="mt-1 flex-1">
          <KineticHeading text={pageData.heading} size="text-[21px]" />
          <div className="mt-3 space-y-2.5">
            {pageData.principles.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.32, delay: 0.18 + idx * 0.1 }}
                className="rounded border-l-2 border-[#C5A36A] bg-[#FAF6EE]/65 px-3 py-2"
              >
                <p className="font-serif text-[13.5px] font-semibold text-[#211A16]">
                  {item.title}
                </p>
                <p className="mt-0.5 font-sans text-[10px] leading-snug text-[#493328]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      );
    }

    // PAGE 07 — FROM IDEAS TO SYSTEMS
    if (pageData.type === 'systems') {
      return (
        <div className="mt-1 flex-1">
          <KineticHeading text={pageData.heading} size="text-[21px]" />
          <HighlightedBody body={pageData.body} />
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            {pageData.systemNodes.map((node, idx) => (
              <motion.div
                key={node}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, delay: 0.25 + idx * 0.06 }}
                className="rounded border border-[#C5A36A]/55 bg-[#FAF6EE]/80 px-2 py-1.5 font-sans text-[10px] font-medium text-[#211A16]"
              >
                {node}
              </motion.div>
            ))}
          </div>
        </div>
      );
    }

    // PAGE 08 — MILESTONES & RECOGNITION
    if (pageData.type === 'milestones') {
      return (
        <div className="mt-1 flex-1">
          <KineticHeading text={pageData.heading} size="text-[21px]" />
          <div className="relative mt-4 space-y-4 border-l border-[#C5A36A] pl-4">
            {pageData.awards.map((award, idx) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.22 + idx * 0.14 }}
                className="relative"
              >
                <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-[#C5A36A]" />
                <p className="font-sans text-[10px] uppercase tracking-[0.12em] text-[#876044]">
                  {award.date}
                </p>
                <p className="font-serif text-base font-semibold text-[#211A16]">
                  {award.title}
                </p>
                <p className="font-sans text-[11px] font-medium text-[#493328]">
                  {award.status}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      );
    }

    // PAGE 09 — THE PURSUIT
    if (pageData.type === 'pursuit') {
      return (
        <div className="mt-1 flex-1">
          <KineticHeading text={pageData.heading} size="text-[21px]" />
          <HighlightedBody body={pageData.body} highlight={pageData.highlight} />
          <div className="mt-4 flex flex-wrap gap-1.5">
            {pageData.pillars.map((pillar, idx) => (
              <motion.span
                key={pillar}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + idx * 0.08 }}
                className="rounded border border-[#38271F]/25 bg-[#E9DDC8] px-2.5 py-1 font-serif text-xs italic text-[#211A16]"
              >
                {pillar}
              </motion.span>
            ))}
          </div>
        </div>
      );
    }

    // PAGE 10 — THE NEXT CHAPTER
    if (pageData.type === 'closing') {
      return (
        <div className="flex flex-1 flex-col justify-center py-2">
          <KineticHeading text={pageData.heading} size="text-[26px]" />
          <HighlightedBody body={pageData.body} />
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            onClick={onClose}
            className="mt-5 w-max rounded-md bg-[#211A16] px-4 py-2 font-sans text-[11px] font-medium tracking-[0.08em] text-[#F1E8D8] transition hover:bg-[#493328]"
          >
            Return to the Archive
          </motion.button>
        </div>
      );
    }

    // DEFAULT / PROJECTS / SKILLS / CONTACT
    return (
      <div>
        {pageData.heading && <KineticHeading text={pageData.heading} />}
        <HighlightedBody body={pageData.body} highlight={pageData.highlight} />

        {pageData.previewLabel && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-3 flex h-24 items-center justify-center rounded border border-[#38271F]/25 bg-[#E5D7BE]/65 px-3 text-center"
          >
            <span className="font-serif text-xs italic text-[#38271F]/80">
              {pageData.previewLabel}
            </span>
          </motion.div>
        )}

        {pageData.tech && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {pageData.tech.map((item, idx) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: 0.35 + idx * 0.06 }}
                className="rounded border border-[#38271F]/25 bg-[#E5D7BE] px-2 py-0.5 font-sans text-[10px] font-medium text-[#2A1C16]"
              >
                {item}
              </motion.span>
            ))}
          </div>
        )}

        {pageData.skillGroups && (
          <div className="mt-3 space-y-3">
            {pageData.skillGroups.map((group) => (
              <div key={group.category}>
                <p className="font-serif text-xs font-semibold italic text-[#38271F]">
                  {group.category}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const delay = 0.14 + skillDelayCounter * 0.08;
                    skillDelayCounter++;
                    return (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.45, y: 14 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        whileHover={{ scale: 1.09, y: -2 }}
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 13,
                          delay,
                        }}
                        className="cursor-default rounded-md border border-[#A88955]/70 bg-[#FAF6EE] px-3 py-1.5 font-sans text-[11px] font-medium text-[#2A1C16] shadow-xs"
                      >
                        {skill}
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {pageData.links && (
          <div className="mt-4 flex flex-wrap gap-2">
            {Object.entries(pageData.links).map(([label, href], idx) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.25, delay: 0.35 + idx * 0.08 }}
                className="rounded border border-[#38271F]/40 bg-[#E5D7BE] px-3 py-1 font-sans text-[10.5px] font-semibold text-[#2A1C16] transition-colors hover:border-[#A88955] hover:bg-[#FAF6EE]"
              >
                {label}
              </motion.a>
            ))}
          </div>
        )}

        {pageData.note && (
          <p className="mt-4 font-serif text-[11px] italic text-[#8f7242]">{pageData.note}</p>
        )}
      </div>
    );
  };

  return (
    <div
      key={`${side}-${pageIndex}`}
      className={`flex h-[440px] w-[310px] flex-col bg-[#F1E8D8] px-5 pb-3 pt-5 text-[#2A1C16] select-none ${
        side === 'left'
          ? 'border-r border-[#38271F]/15 shadow-[inset_-14px_0_24px_rgba(42,28,22,0.08)]'
          : 'border-l border-[#38271F]/15 shadow-[inset_14px_0_24px_rgba(42,28,22,0.08)]'
      }`}
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-visible">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 font-serif text-[10px] italic tracking-[0.1em] leading-tight text-[#8f7242]"
        >
          {pageData.chapter}
        </motion.p>

        <div className="page-body min-h-0 flex-1 overflow-visible">
          {renderSpecializedBody()}
        </div>
      </div>

      {/* On-Page Footer Navigation */}
      <div className="mt-2 flex min-h-[23px] shrink-0 items-center justify-between border-t border-[#38271F]/15 pt-2 text-[10px]">
        {side === 'left' ? (
          <>
            <button
              type="button"
              disabled={pageIndex === 0 || isTurning}
              onClick={onPrev}
              className="rounded border border-[#38271F]/25 px-2 py-0.5 font-sans font-medium text-[#2A1C16] transition hover:bg-[#E5D7BE] disabled:opacity-30"
            >
              ← Prev
            </button>
            <span className="font-serif italic text-[#8f7242]">
              {String(pageIndex * 2 + 1).padStart(2, '0')}
            </span>
          </>
        ) : (
          <>
            <span className="font-serif italic text-[#8f7242]">
              {String(pageIndex * 2 + 2).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1.5">
              {totalPages > 1 && (
                <button
                  type="button"
                  disabled={pageIndex >= totalPages - 1 || isTurning}
                  onClick={onNext}
                  className="rounded border border-[#38271F]/25 px-2 py-0.5 font-sans font-medium text-[#2A1C16] transition hover:bg-[#E5D7BE] disabled:opacity-30"
                >
                  Next →
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded bg-[#2A1C16] px-2.5 py-0.5 font-sans font-medium text-[#F1E8D8] transition hover:bg-[#38271F]"
              >
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
