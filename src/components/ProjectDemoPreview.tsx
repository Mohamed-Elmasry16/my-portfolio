import React, { useEffect, useId, useRef, useState } from 'react';
import { Images, Pause, Play } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { hasProjectVideo } from '../utils/portfolioLogic';

interface ProjectDemoPreviewProps {
  project: ProjectItem;
  isActive: boolean;
  showBadge?: boolean;
  progressOverride?: number;
  onTogglePlay?: () => void;
}

/**
 * Clean 16:9 preview frame that keeps the domain graphic or verified BI
 * dashboard screenshot as the cover. Video projects show a small play icon and
 * smoothly fade in the muted demo video on hover, focus, or touch tap.
 * Gallery projects without videos hide the play icon completely.
 */
export const ProjectDemoPreview: React.FC<ProjectDemoPreviewProps> = ({
  project,
  isActive,
  showBadge = true,
  progressOverride,
  onTogglePlay,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoAvailable, setVideoAvailable] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [coverImageFailed, setCoverImageFailed] = useState(false);

  const hasVideo = hasProjectVideo(project.demoVideoUrl) && videoAvailable;
  const isPlayingVideo = isActive && hasVideo;
  const galleryCover =
    project.mediaType === 'gallery' &&
    project.galleryImages &&
    project.galleryImages.length > 0 &&
    !coverImageFailed
      ? project.galleryImages[0]
      : null;

  useEffect(() => {
    setVideoAvailable(true);
    setVideoReady(false);
    setCoverImageFailed(false);
  }, [project.demoVideoUrl, project.slug]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !hasVideo) return;
    if (isActive) {
      if (vid.readyState >= 2) {
        setVideoReady(true);
      }
      vid.play().catch(() => {
        // Fallback graphic cover remains visible if playback is blocked
      });
    } else {
      vid.pause();
      try {
        if (vid.readyState > 0) {
          vid.currentTime = 0;
        }
      } catch {
        // Ignore seek errors before metadata is loaded
      }
    }
  }, [isActive, hasVideo]);

  return (
    <div
      data-playing={isPlayingVideo ? 'true' : 'false'}
      data-has-video={hasVideo ? 'true' : 'false'}
      className={`relative aspect-video w-full overflow-hidden rounded-xl border bg-[#0A0F1A] transition-colors duration-300 ${
        isActive ? 'border-[#22D3EE]/45' : 'border-white/[0.08]'
      }`}
    >
      {/* Real muted looping MP4 demo video — loads on demand (preload="none") and fades in smoothly */}
      {hasVideo && (
        <video
          ref={videoRef}
          src={project.demoVideoUrl}
          muted
          loop
          playsInline
          preload="none"
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => setVideoAvailable(false)}
          className={`absolute inset-0 z-10 h-full w-full object-cover transition-opacity duration-300 ${
            isPlayingVideo && videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Cover layer: Real verified BI dashboard screenshot if gallery project has images, otherwise minimalist domain graphic */}
      <div
        className={`absolute inset-0 z-0 transition-transform duration-500 ease-out ${
          isActive ? 'scale-[1.03]' : 'scale-100 group-hover:scale-[1.03]'
        }`}
      >
        {galleryCover ? (
          <img
            src={galleryCover.url}
            alt={`${project.title} — ${galleryCover.label}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setCoverImageFailed(true)}
            className="h-full w-full bg-[#070B12] object-cover object-top"
          />
        ) : (
          <MinimalProjectVisual theme={project.visualTheme} isActive={isActive} />
        )}
      </div>

      {/* Top-right single clean metric pill (+ subtle Demo Preview badge when video is active) */}
      {showBadge && (
        <div className="pointer-events-none absolute top-3 right-3 z-20 flex items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium tracking-tight tabular-nums transition-colors duration-200 ${
              isActive
                ? 'border-[#22D3EE]/40 bg-[#0A1322]/92 text-[#CFFAFE] backdrop-blur-sm'
                : 'border-white/[0.12] bg-[#101521]/92 text-slate-200'
            }`}
          >
            {project.cardBadge}
          </span>
          {isPlayingVideo && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/45 bg-[#0A1322]/92 px-2.5 py-1 text-[11px] font-medium text-[#22D3EE] backdrop-blur-sm">
              <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
              <span>Demo Preview</span>
            </span>
          )}
        </div>
      )}

      {/* Small Play / Pause icon on cover (hidden completely if project has no video) */}
      {showBadge && hasVideo && (
        onTogglePlay ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePlay();
            }}
            aria-label={
              isPlayingVideo
                ? `Pause ${project.title} demo video`
                : `Play ${project.title} demo video`
            }
            aria-pressed={isPlayingVideo}
            className={`absolute right-3 bottom-3 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
              isPlayingVideo
                ? 'border-[#22D3EE] bg-[#22D3EE] text-[#071019] shadow-[0_0_16px_rgba(34,211,238,0.45)]'
                : 'border-white/[0.18] bg-[#0A1322]/88 text-[#22D3EE] hover:scale-105 hover:border-[#22D3EE]/70 hover:bg-[#0D192B]'
            }`}
          >
            {isPlayingVideo ? (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
          </button>
        ) : (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute right-3 bottom-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-200 ${
              isPlayingVideo
                ? 'border-[#22D3EE]/70 bg-[#0A1322]/90 text-[#22D3EE] opacity-0'
                : 'border-white/[0.16] bg-[#0A1322]/85 text-[#22D3EE]'
            }`}
          >
            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
          </span>
        )
      )}

      {/* Subtle Gallery Views badge on BI cards with dashboard screenshots (never shows a play icon) */}
      {showBadge && !hasVideo && project.galleryImages && project.galleryImages.length > 0 && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] bg-[#0A1322]/90 px-2.5 py-1 text-[11px] font-medium text-[#22D3EE] backdrop-blur-sm"
        >
          <Images className="h-3 w-3" />
          <span>
            {project.galleryImages.length === 1
              ? 'Dashboard'
              : `${project.galleryImages.length} Views`}
          </span>
        </span>
      )}

      {/* Live playback progress scrubber along bottom edge when active */}
      {typeof progressOverride === 'number' ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[3px] bg-white/[0.08]"
        >
          <div
            className="h-full bg-[#22D3EE] transition-[width] duration-150 ease-linear"
            style={{ width: `${Math.min(100, Math.max(0, progressOverride))}%` }}
          />
        </div>
      ) : (
        isPlayingVideo && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2.5px] bg-white/[0.08]"
          >
            <div className="animate-demo-scrub h-full w-full bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#67E8F9]" />
          </div>
        )
      )}
    </div>
  );
};

const MinimalProjectVisual: React.FC<{
  theme: ProjectItem['visualTheme'];
  isActive: boolean;
}> = ({ theme, isActive }) => {
  const uid = useId().replace(/:/g, '');

  if (theme === 'geospatial') {
    const glowId = `${uid}-geoNodeGlow`;
    return (
      <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isActive ? '#22D3EE' : '#3B82F6'} stopOpacity={isActive ? '0.52' : '0.42'} />
            <stop offset="100%" stopColor="#0A0F1A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="#0A0F1A" />

        {/* Subtle organic map network lines */}
        <g fill="none" stroke="#1E293B" strokeWidth="1.2" opacity="0.65">
          <path d="M52 252 L222 184 L388 228 L552 142" />
          <path d="M96 106 L222 184 L298 318" />
          <path d="M222 184 L486 88" strokeDasharray="3 5" opacity="0.55" />
          <path d="M388 228 L538 308" opacity="0.5" />
          <path d="M120 350 L222 184 L356 84" opacity="0.4" />
        </g>

        {/* Soft ambient node glows */}
        <circle cx="222" cy="184" r={isActive ? 74 : 54} fill={`url(#${glowId})`} className="transition-all duration-500" />
        <circle cx="388" cy="228" r={isActive ? 58 : 42} fill={`url(#${glowId})`} className="transition-all duration-500" />
        <circle cx="148" cy="242" r={isActive ? 48 : 36} fill={`url(#${glowId})`} className="transition-all duration-500" />

        {/* Base connecting spatial route */}
        <path
          d="M148 242 L222 184 L388 228 L496 168"
          fill="none"
          stroke={isActive ? '#22D3EE' : '#2563EB'}
          strokeWidth="2"
          strokeOpacity={isActive ? '0.45' : '0.65'}
        />

        {/* Animated glowing spatial data stream when playing */}
        {isActive && (
          <>
            <path
              d="M148 242 L222 184 L388 228 L496 168"
              fill="none"
              stroke="#67E8F9"
              strokeWidth="3"
              strokeLinecap="round"
              className="animate-demo-flow"
            />
            <circle cx="222" cy="184" r="14" fill="none" stroke="#22D3EE" strokeWidth="2" className="animate-demo-pulse" />
            <circle
              cx="388"
              cy="228"
              r="12"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="1.8"
              className="animate-demo-pulse"
              style={{ animationDelay: '0.65s' }}
            />
            <circle
              cx="148"
              cy="242"
              r="11"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="1.6"
              className="animate-demo-pulse"
              style={{ animationDelay: '1.2s' }}
            />
          </>
        )}

        {/* Crisp map nodes */}
        <circle cx="148" cy="242" r="7" fill={isActive ? '#22D3EE' : '#2563EB'} stroke="#93C5FD" strokeWidth="2" />
        <circle cx="222" cy="184" r="9" fill={isActive ? '#22D3EE' : '#2563EB'} stroke="#CFFAFE" strokeWidth="2.5" />
        <circle cx="388" cy="228" r="7" fill={isActive ? '#22D3EE' : '#2563EB'} stroke="#93C5FD" strokeWidth="2" />
        <circle cx="496" cy="168" r="4.5" fill="#3B82F6" opacity="0.8" />
        <circle cx="96" cy="106" r="4" fill="#334155" />
        <circle cx="538" cy="308" r="4" fill="#334155" />

        {/* 3 clean minimal location pills only */}
        <g fontFamily="Inter, sans-serif" fontSize="14" fontWeight="500" fill="#E2E8F0">
          <rect
            x="172"
            y="132"
            width="100"
            height="32"
            rx="16"
            fill="#131926"
            stroke={isActive ? '#22D3EE' : '#FFFFFF'}
            strokeOpacity={isActive ? '0.45' : '0.12'}
          />
          <text x="222" y="153" textAnchor="middle">Zamalek</text>

          <rect
            x="334"
            y="248"
            width="112"
            height="32"
            rx="16"
            fill="#131926"
            stroke={isActive ? '#22D3EE' : '#FFFFFF'}
            strokeOpacity={isActive ? '0.45' : '0.12'}
          />
          <text x="390" y="269" textAnchor="middle">New Cairo</text>

          <rect
            x="74"
            y="266"
            width="138"
            height="32"
            rx="16"
            fill="#131926"
            stroke={isActive ? '#22D3EE' : '#FFFFFF'}
            strokeOpacity={isActive ? '0.45' : '0.12'}
          />
          <text x="143" y="287" textAnchor="middle">6th of October</text>
        </g>
      </svg>
    );
  }

  if (theme === 'sql-copilot') {
    const hubGlowId = `${uid}-flowHubGlow`;
    return (
      <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id={hubGlowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isActive ? '#22D3EE' : '#2563EB'} stopOpacity={isActive ? '0.48' : '0.26'} />
            <stop offset="100%" stopColor="#0A0F1A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="#0A0F1A" />

        {/* Center glow behind orchestrator hub */}
        <circle cx="320" cy="212" r={isActive ? 132 : 112} fill={`url(#${hubGlowId})`} className="transition-all duration-500" />

        {/* Base multi-agent Bezier flow paths */}
        <g fill="none" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" opacity={isActive ? '0.55' : '0.72'}>
          <path d="M188 144 C248 144, 256 212, 306 212" />
          <path d="M188 282 C248 282, 256 212, 306 212" />
          <path d="M334 212 C384 212, 392 282, 452 282" />
          <path d="M334 212 C384 212, 392 144, 452 144" opacity="0.45" />
        </g>

        {/* Animated live multi-agent query packets flowing through hub on hover */}
        {isActive && (
          <g fill="none" stroke="#22D3EE" strokeWidth="3.2" strokeLinecap="round">
            <path d="M188 144 C248 144, 256 212, 306 212" className="animate-demo-flow" />
            <path
              d="M188 282 C248 282, 256 212, 306 212"
              className="animate-demo-flow"
              style={{ animationDelay: '0.45s' }}
            />
            <path
              d="M334 212 C384 212, 392 282, 452 282"
              className="animate-demo-flow"
              style={{ animationDelay: '0.25s' }}
            />
            <path
              d="M334 212 C384 212, 392 144, 452 144"
              className="animate-demo-flow"
              style={{ animationDelay: '0.75s' }}
            />
            <circle cx="320" cy="212" r="24" fill="none" stroke="#22D3EE" strokeWidth="1.8" className="animate-demo-pulse" />
          </g>
        )}

        {/* Left input agent pills */}
        <rect x="172" y="102" width="16" height="84" rx="8" fill={isActive ? '#22D3EE' : '#1D4ED8'} fillOpacity={isActive ? '0.82' : '0.72'} />
        <rect x="172" y="242" width="16" height="80" rx="8" fill={isActive ? '#38BDF8' : '#1E3A8A'} fillOpacity={isActive ? '0.78' : '0.65'} />

        {/* Central glowing AI orchestrator hub */}
        <rect x="311" y="168" width="18" height="88" rx="9" fill={isActive ? '#22D3EE' : '#3B82F6'} />

        {/* Right output verification pills */}
        <rect x="452" y="114" width="16" height="60" rx="8" fill={isActive ? '#38BDF8' : '#1E3A8A'} fillOpacity={isActive ? '0.68' : '0.42'} />
        <rect x="452" y="244" width="16" height="76" rx="8" fill={isActive ? '#22D3EE' : '#1D4ED8'} fillOpacity={isActive ? '0.85' : '0.68'} />
      </svg>
    );
  }

  if (theme === 'vision-osr') {
    const areaId = `${uid}-rocAreaGrad`;
    const lineId = `${uid}-rocLineGrad`;
    const sweepId = `${uid}-rocSweepBeam`;
    return (
      <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={areaId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isActive ? '#22D3EE' : '#2563EB'} stopOpacity={isActive ? '0.36' : '0.22'} />
            <stop offset="100%" stopColor="#0A0F1A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={lineId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="55%" stopColor={isActive ? '#22D3EE' : '#3B82F6'} />
            <stop offset="100%" stopColor={isActive ? '#A5F3FC' : '#60A5FA'} />
          </linearGradient>
          <linearGradient id={sweepId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="#0A0F1A" />

        {/* Ultra-minimal baseline */}
        <line x1="0" y1="322" x2="640" y2="322" stroke="#1E293B" strokeWidth="1" opacity="0.45" />

        {/* Soft translucent gradient under ROC curve */}
        <path
          d="M0 318 C210 330, 415 292, 616 0 L640 0 L640 400 L0 400 Z"
          fill={`url(#${areaId})`}
        />

        {/* Animated sweeping scanner beam on hover */}
        {isActive && (
          <rect
            x="0"
            y="0"
            width="110"
            height="400"
            fill={`url(#${sweepId})`}
            className="animate-demo-sweep"
          />
        )}

        {/* Bold sweeping ROC curve */}
        <path
          d="M0 318 C210 330, 415 292, 616 0"
          fill="none"
          stroke={`url(#${lineId})`}
          strokeWidth={isActive ? '4.5' : '3.6'}
          strokeLinecap="round"
        />

        {/* Live traveling energy pulse along the ROC curve on hover */}
        {isActive && (
          <path
            d="M0 318 C210 330, 415 292, 616 0"
            fill="none"
            stroke="#CFFAFE"
            strokeWidth="4.8"
            strokeLinecap="round"
            className="animate-demo-flow"
          />
        )}
      </svg>
    );
  }

  if (theme === 'gpt2-scratch') {
    return (
      <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
        <rect width="640" height="400" fill="#0A0F1A" />
        {[0, 1, 2, 3, 4, 5].map((row) => (
          <g
            key={row}
            style={
              isActive
                ? { animation: `demoLayerGlow 1.8s ease-in-out ${row * 0.16}s infinite` }
                : { opacity: 0.38 + row * 0.11 }
            }
          >
            <rect
              x={140 + (row % 2) * 18}
              y={88 + row * 40}
              width={360 - (row % 2) * 36}
              height="20"
              rx="10"
              fill={row === 5 ? (isActive ? '#22D3EE' : '#2563EB') : '#162033'}
              stroke={row >= 4 ? (isActive ? '#22D3EE' : '#3B82F6') : '#1E293B'}
              strokeWidth="1.2"
            />
          </g>
        ))}
      </svg>
    );
  }

  if (theme === 'sse-agent') {
    return (
      <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
        <rect width="640" height="400" fill="#0A0F1A" />
        <path
          d="M40 220 C140 140, 220 290, 320 205 C420 120, 500 260, 600 175"
          fill="none"
          stroke="#2563EB"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {isActive && (
          <path
            d="M40 220 C140 140, 220 290, 320 205 C420 120, 500 260, 600 175"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="4"
            strokeLinecap="round"
            className="animate-demo-flow"
          />
        )}
        <path
          d="M40 250 C150 185, 240 305, 340 235 C440 165, 515 275, 600 205"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="1.8"
          strokeOpacity="0.4"
          strokeLinecap="round"
        />
        <circle cx="320" cy="205" r="7" fill={isActive ? '#22D3EE' : '#60A5FA'} />
        <circle cx="600" cy="175" r="5" fill="#2563EB" />
      </svg>
    );
  }

  if (theme === 'rag-pipeline') {
    return (
      <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
        <rect width="640" height="400" fill="#0A0F1A" />
        <g stroke="#2563EB" strokeWidth="2" strokeOpacity="0.55" fill="none">
          <path d="M168 150 L320 205 L478 148" />
          <path d="M168 260 L320 205 L478 262" />
        </g>
        {isActive && (
          <g stroke="#22D3EE" strokeWidth="2.8" fill="none">
            <path d="M168 150 L320 205 L478 148" className="animate-demo-flow" />
            <path d="M168 260 L320 205 L478 262" className="animate-demo-flow" style={{ animationDelay: '0.5s' }} />
          </g>
        )}
        <rect x="118" y="128" width="54" height="44" rx="10" fill="#131B2E" stroke="#334155" />
        <rect x="118" y="238" width="54" height="44" rx="10" fill="#131B2E" stroke="#334155" />
        <circle cx="320" cy="205" r="34" fill="#172554" stroke={isActive ? '#22D3EE' : '#3B82F6'} strokeWidth="2.5" />
        <circle cx="320" cy="205" r="10" fill={isActive ? '#22D3EE' : '#60A5FA'} />
        <rect x="474" y="128" width="54" height="44" rx="10" fill="#1D4ED8" fillOpacity="0.35" stroke={isActive ? '#22D3EE' : '#3B82F6'} />
        <rect x="474" y="240" width="54" height="44" rx="10" fill="#131B2E" stroke="#334155" />
      </svg>
    );
  }

  if (theme === 'churn-local') {
    return (
      <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
        <rect width="640" height="400" fill="#0A0F1A" />
        <circle cx="320" cy="205" r="108" fill="none" stroke="#1E293B" strokeWidth="1.5" />
        <circle cx="320" cy="205" r="74" fill="none" stroke={isActive ? '#22D3EE' : '#2563EB'} strokeWidth="2" strokeOpacity="0.6" />
        {isActive && (
          <circle cx="320" cy="205" r="46" fill="none" stroke="#22D3EE" strokeWidth="2" className="animate-demo-pulse" />
        )}
        <circle cx="320" cy="205" r="38" fill="#172554" stroke={isActive ? '#22D3EE' : '#60A5FA'} strokeWidth="2.5" />
        <circle cx="320" cy="205" r="10" fill={isActive ? '#22D3EE' : '#60A5FA'} />
      </svg>
    );
  }

  if (theme === 'bi-channel-eval') {
    return (
      <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
        <rect width="640" height="360" fill="#0A0F1A" />
        {/* Subtle horizontal reference grid */}
        <g stroke="#1E293B" strokeWidth="1" opacity="0.55">
          <line x1="56" y1="90" x2="584" y2="90" strokeDasharray="3 5" />
          <line x1="56" y1="168" x2="584" y2="168" strokeDasharray="3 5" />
          <line x1="56" y1="246" x2="584" y2="246" strokeDasharray="3 5" />
        </g>

        {/* Left-aligned Header (leaves top-right clear for card badge) */}
        <g fontFamily="Inter, sans-serif">
          <text x="56" y="48" fill="#22D3EE" fontSize="12" fontWeight="700">
            SALES CHANNEL COMPARISON
          </text>
          <text x="56" y="68" fill="#94A3B8" fontSize="12" fontWeight="500">
            15,000 orders · $1.31M revenue · 50 US states
          </text>
        </g>

        {/* Channel 1: Email (7,466 orders) */}
        <g fontFamily="Inter, sans-serif">
          <text x="56" y="114" fill="#E2E8F0" fontSize="15" fontWeight="600">
            Email
          </text>
          <text x="584" y="114" textAnchor="end" fill="#22D3EE" fontSize="15" fontWeight="700">
            7,466 orders
          </text>
          <rect x="56" y="124" width="528" height="22" rx="11" fill="#121A2B" />
          <rect x="56" y="124" width="460" height="22" rx="11" fill="#22D3EE" fillOpacity="0.88" />
        </g>

        {/* Channel 2: Call (4,962 orders) */}
        <g fontFamily="Inter, sans-serif">
          <text x="56" y="192" fill="#E2E8F0" fontSize="15" fontWeight="600">
            Call
          </text>
          <text x="584" y="192" textAnchor="end" fill="#94A3B8" fontSize="15" fontWeight="600">
            4,962 orders
          </text>
          <rect x="56" y="202" width="528" height="22" rx="11" fill="#121A2B" />
          <rect x="56" y="202" width="306" height="22" rx="11" fill="#38BDF8" fillOpacity="0.58" />
        </g>

        {/* Channel 3: Email + Call (2,572 orders) */}
        <g fontFamily="Inter, sans-serif">
          <text x="56" y="270" fill="#E2E8F0" fontSize="15" fontWeight="600">
            Email + Call
          </text>
          <text x="584" y="270" textAnchor="end" fill="#67E8F9" fontSize="15" fontWeight="700">
            2,572 orders · Highest ROI/Order
          </text>
          <rect x="56" y="280" width="528" height="22" rx="11" fill="#121A2B" />
          <rect x="56" y="280" width="180" height="22" rx="11" fill="#22D3EE" fillOpacity="0.45" stroke="#22D3EE" strokeWidth="1.5" />
        </g>

        {/* Footer note */}
        <text x="56" y="334" fontFamily="Inter, sans-serif" fill="#64748B" fontSize="12">
          1,074 missing revenue values imputed · 6-week rollout · Python &amp; Seaborn
        </text>
      </svg>
    );
  }

  if (theme === 'bi-excel-churn') {
    return (
      <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
        <rect width="640" height="360" fill="#0A0F1A" />
        {/* Left-aligned Header (leaves top-right clear for card badge) */}
        <g fontFamily="Inter, sans-serif">
          <text x="54" y="48" fill="#22D3EE" fontSize="12" fontWeight="700">
            CUSTOMER CHURN DRIVERS
          </text>
          <text x="54" y="68" fill="#94A3B8" fontSize="12" fontWeight="500">
            Excel Executive BI · Pivot Tables &amp; Interactive Slicers
          </text>
        </g>

        {/* Left: Minimal Risk Ring */}
        <circle cx="164" cy="198" r="74" fill="none" stroke="#162033" strokeWidth="18" />
        <circle
          cx="164"
          cy="198"
          r="74"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="18"
          strokeDasharray="308 465"
          strokeLinecap="round"
          transform="rotate(-90 164 198)"
        />
        <g fontFamily="Inter, sans-serif" textAnchor="middle">
          <text x="164" y="193" fill="#FFFFFF" fontSize="18" fontWeight="700">
            #1 Driver
          </text>
          <text x="164" y="215" fill="#22D3EE" fontSize="13" fontWeight="600">
            Competitors
          </text>
        </g>

        {/* Right: 3 Clean Churn Signal Rows */}
        <g fontFamily="Inter, sans-serif">
          <rect x="292" y="98" width="294" height="58" rx="12" fill="#121826" stroke="#22D3EE" strokeOpacity="0.35" />
          <text x="312" y="123" fill="#22D3EE" fontSize="12" fontWeight="700">
            CONTRACT RISK
          </text>
          <text x="312" y="144" fill="#E2E8F0" fontSize="14" fontWeight="600">
            Month-to-Month Plans
          </text>

          <rect x="292" y="170" width="294" height="58" rx="12" fill="#121826" stroke="#FFFFFF" strokeOpacity="0.1" />
          <text x="312" y="195" fill="#94A3B8" fontSize="12" fontWeight="700">
            USAGE SEGMENT
          </text>
          <text x="312" y="216" fill="#E2E8F0" fontSize="14" fontWeight="600">
            &lt;5GB on Unlimited Plans
          </text>

          <rect x="292" y="242" width="294" height="58" rx="12" fill="#121826" stroke="#FFFFFF" strokeOpacity="0.1" />
          <text x="312" y="267" fill="#94A3B8" fontSize="12" fontWeight="700">
            TOP GEOGRAPHIC HOTSPOT
          </text>
          <text x="312" y="288" fill="#E2E8F0" fontSize="14" fontWeight="600">
            California · Early Tenure
          </text>
        </g>

        <text x="54" y="334" fontFamily="Inter, sans-serif" fill="#64748B" fontSize="12">
          Segmented by Tenure · Age · Geography · Contract &amp; Unlimited Data
        </text>
      </svg>
    );
  }

  if (theme === 'bi-flight' || theme === 'bi-sales') {
    return (
      <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
        <rect width="640" height="360" fill="#0A0F1A" />
        <g fill="none" stroke="#1E293B" strokeWidth="1.2">
          <line x1="60" y1="280" x2="580" y2="280" />
          <line x1="60" y1="210" x2="580" y2="210" strokeDasharray="3 5" />
          <line x1="60" y1="140" x2="580" y2="140" strokeDasharray="3 5" />
        </g>
        <g fill="#22D3EE">
          <rect x="96" y="190" width="48" height="90" rx="8" fillOpacity="0.4" />
          <rect x="184" y="145" width="48" height="135" rx="8" fillOpacity="0.6" />
          <rect x="272" y="108" width="48" height="172" rx="8" fillOpacity="0.88" />
          <rect x="360" y="162" width="48" height="118" rx="8" fillOpacity="0.55" />
          <rect x="448" y="92" width="48" height="188" rx="8" fillOpacity="0.95" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="400" fill="#0A0F1A" />
      <g fill="none" stroke="#1E293B" strokeWidth="1.4">
        <ellipse cx="350" cy="215" rx="220" ry="125" />
        <ellipse cx="350" cy="215" rx="155" ry="86" stroke="#1E3A8A" />
        <ellipse cx="350" cy="215" rx="92" ry="50" stroke={isActive ? '#22D3EE' : '#2563EB'} strokeOpacity="0.7" />
        <ellipse cx="350" cy="215" rx="40" ry="22" stroke={isActive ? '#67E8F9' : '#60A5FA'} />
      </g>
      <path d="M118 118 L212 152 L284 184 L334 206 L350 215" fill="none" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
      {isActive && (
        <path d="M118 118 L212 152 L284 184 L334 206 L350 215" fill="none" stroke="#22D3EE" strokeWidth="3.2" strokeLinecap="round" className="animate-demo-flow" />
      )}
      <circle cx="350" cy="215" r="6" fill={isActive ? '#22D3EE' : '#60A5FA'} />
    </svg>
  );
};
