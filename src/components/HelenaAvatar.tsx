import type { AvatarMood } from '../game/types';

interface HelenaAvatarProps {
  mood: AvatarMood;
  speaking?: boolean;
  reacting?: boolean;
  size?: 'sm' | 'md' | 'lg';
  caption?: string;
}

const MOOD_LABELS: Record<AvatarMood, { label: string; color: string }> = {
  neutral: { label: 'FOCADA', color: '#7cf4ff' },
  happy: { label: 'ALIVIADA', color: '#64f090' },
  worried: { label: 'APREENSIVA', color: '#ffd966' },
  determined: { label: 'DETERMINADA', color: '#44e5ff' },
  critical: { label: 'EM ALERTA', color: '#ff6b6b' },
};

const BG_GRADIENTS: Record<AvatarMood, [string, string]> = {
  neutral: ['#0e2554', '#060c1f'],
  happy: ['#0e3d3a', '#06131c'],
  worried: ['#3b2a10', '#120d16'],
  determined: ['#0b3659', '#050c20'],
  critical: ['#4a1019', '#12050a'],
};

export function HelenaAvatar({
  mood,
  speaking = false,
  reacting = false,
  size = 'md',
  caption,
}: HelenaAvatarProps) {
  const moodMeta = MOOD_LABELS[mood];
  const [bgTop, bgBot] = BG_GRADIENTS[mood];

  return (
    <div
      className={`rb-avatar-card rb-avatar-${size} rb-avatar-mood-${mood} ${
        reacting ? 'rb-avatar-reacting' : ''
      }`}
    >
      <div className="rb-avatar-frame" aria-label={`Avatar de Helena (${moodMeta.label})`}>
        <svg
          viewBox="0 0 64 64"
          className="rb-avatar-svg"
          shapeRendering="crispEdges"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`helena-bg-${mood}-${size}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={bgTop} />
              <stop offset="100%" stopColor={bgBot} />
            </linearGradient>
          </defs>

          {/* Retro RPG portrait backdrop */}
          <rect x="0" y="0" width="64" height="64" fill={`url(#helena-bg-${mood}-${size})`} />

          {/* Subtle background grid lines */}
          <g opacity="0.18" fill={moodMeta.color}>
            <rect x="0" y="12" width="64" height="1" />
            <rect x="0" y="24" width="64" height="1" />
            <rect x="0" y="36" width="64" height="1" />
            <rect x="0" y="48" width="64" height="1" />
            <rect x="16" y="0" width="1" height="64" />
            <rect x="32" y="0" width="1" height="64" />
            <rect x="48" y="0" width="1" height="64" />
          </g>

          {/* Mood aura effects behind character */}
          {mood === 'determined' && (
            <g className="rb-anim-pulse" fill="#44e5ff" opacity="0.35">
              <rect x="6" y="8" width="2" height="48" />
              <rect x="56" y="8" width="2" height="48" />
              <rect x="10" y="6" width="44" height="2" />
            </g>
          )}

          {mood === 'critical' && (
            <g className="rb-anim-blink-fast" fill="#ff4d5a" opacity="0.35">
              <rect x="2" y="2" width="60" height="3" />
              <rect x="2" y="59" width="60" height="3" />
            </g>
          )}

          {/* Animated Character Body + Head (breathing) */}
          <g className="rb-avatar-breathe">
            {/* Back hair */}
            <rect x="17" y="16" width="30" height="24" fill="#231614" />
            <rect x="15" y="22" width="34" height="20" fill="#1c1110" />
            <rect x="16" y="38" width="8" height="8" fill="#231614" />
            <rect x="40" y="38" width="8" height="8" fill="#231614" />

            {/* Shoulders & 90s retro tech jacket */}
            <rect x="12" y="46" width="40" height="18" fill="#1e3f5a" />
            <rect x="14" y="44" width="36" height="4" fill="#295477" />
            {/* Jacket collar */}
            <rect x="20" y="42" width="6" height="8" fill="#356b94" />
            <rect x="38" y="42" width="6" height="8" fill="#356b94" />
            {/* Inner turtleneck / shirt */}
            <rect x="25" y="43" width="14" height="21" fill="#d9e4f5" />
            <rect x="27" y="45" width="10" height="19" fill="#b7c8e0" />
            {/* Jacket zipper & details */}
            <rect x="24" y="48" width="2" height="16" fill="#0f2336" />
            <rect x="38" y="48" width="2" height="16" fill="#0f2336" />
            {/* Cronos-97 glowing lapel pin */}
            <rect x="41" y="51" width="4" height="4" fill="#0c1b2a" />
            <rect
              x="42"
              y="52"
              width="2"
              height="2"
              fill={mood === 'critical' ? '#ff5c6c' : '#5ef2ff'}
              className="rb-anim-pulse"
            />

            {/* Neck */}
            <rect x="27" y="37" width="10" height="7" fill="#d99d79" />
            <rect x="27" y="37" width="10" height="2" fill="#bd805e" />

            {/* Face */}
            <rect x="21" y="17" width="22" height="21" fill="#f0b793" />
            <rect x="23" y="37" width="18" height="2" fill="#f0b793" />
            <rect x="25" y="39" width="14" height="1" fill="#e0a27e" />
            {/* Subtle cheek shading */}
            <rect x="21" y="29" width="2" height="4" fill="#e39f7e" />
            <rect x="41" y="29" width="2" height="4" fill="#e39f7e" />
            {mood === 'happy' && (
              <>
                <rect x="22" y="30" width="3" height="2" fill="#f28d8d" opacity="0.55" />
                <rect x="39" y="30" width="3" height="2" fill="#f28d8d" opacity="0.55" />
              </>
            )}

            {/* Ears */}
            <rect x="19" y="26" width="2" height="5" fill="#e3a480" />
            <rect x="43" y="26" width="2" height="5" fill="#e3a480" />

            {/* Top hair & bangs */}
            <rect x="19" y="11" width="26" height="7" fill="#32201d" />
            <rect x="22" y="9" width="20" height="3" fill="#3c2723" />
            {/* Hair highlights */}
            <rect x="24" y="12" width="7" height="2" fill="#593c36" />
            <rect x="35" y="13" width="5" height="1" fill="#593c36" />
            {/* Side framing bangs */}
            <rect x="19" y="17" width="4" height="11" fill="#32201d" />
            <rect x="41" y="17" width="4" height="11" fill="#32201d" />
            <rect x="23" y="16" width="4" height="4" fill="#32201d" />
            <rect x="36" y="16" width="5" height="3" fill="#32201d" />
            {/* Retro cyan hairclip */}
            <rect x="38" y="16" width="4" height="2" fill="#58ecff" />

            {/* Eyebrows (mood-driven) */}
            {mood === 'neutral' && (
              <>
                <rect x="24" y="22" width="5" height="1" fill="#2b1a17" />
                <rect x="35" y="22" width="5" height="1" fill="#2b1a17" />
              </>
            )}
            {mood === 'happy' && (
              <>
                <rect x="24" y="21" width="5" height="1" fill="#2b1a17" />
                <rect x="35" y="21" width="5" height="1" fill="#2b1a17" />
              </>
            )}
            {mood === 'worried' && (
              <>
                <rect x="24" y="22" width="3" height="1" fill="#2b1a17" />
                <rect x="27" y="21" width="2" height="1" fill="#2b1a17" />
                <rect x="35" y="21" width="2" height="1" fill="#2b1a17" />
                <rect x="37" y="22" width="3" height="1" fill="#2b1a17" />
              </>
            )}
            {(mood === 'determined' || mood === 'critical') && (
              <>
                <rect x="24" y="21" width="3" height="1" fill="#2b1a17" />
                <rect x="27" y="22" width="3" height="1" fill="#2b1a17" />
                <rect x="34" y="22" width="3" height="1" fill="#2b1a17" />
                <rect x="37" y="21" width="3" height="1" fill="#2b1a17" />
              </>
            )}

            {/* Eyes (with periodic blink animation) */}
            <g className="rb-avatar-eyes">
              {/* Left eye */}
              <rect x="25" y="24" width="4" height="4" fill="#ffffff" />
              <rect x="26" y="25" width="3" height="3" fill="#1b263b" />
              <rect x="26" y="25" width="1" height="1" fill="#8df5ff" />
              {/* Right eye */}
              <rect x="35" y="24" width="4" height="4" fill="#ffffff" />
              <rect x="36" y="25" width="3" height="3" fill="#1b263b" />
              <rect x="36" y="25" width="1" height="1" fill="#8df5ff" />
            </g>

            {/* Nose */}
            <rect x="31" y="29" width="2" height="2" fill="#d99a77" />

            {/* Mouth (mood + speaking animation) */}
            {speaking ? (
              <g className="rb-avatar-talk">
                <rect x="29" y="33" width="6" height="3" fill="#7a2c2c" />
                <rect x="30" y="33" width="4" height="1" fill="#f7d6cc" />
              </g>
            ) : mood === 'happy' ? (
              <>
                <rect x="28" y="33" width="1" height="1" fill="#7d3b32" />
                <rect x="29" y="34" width="6" height="1" fill="#7d3b32" />
                <rect x="35" y="33" width="1" height="1" fill="#7d3b32" />
              </>
            ) : mood === 'worried' || mood === 'critical' ? (
              <>
                <rect x="28" y="34" width="1" height="1" fill="#7d3b32" />
                <rect x="29" y="33" width="6" height="1" fill="#7d3b32" />
                <rect x="35" y="34" width="1" height="1" fill="#7d3b32" />
              </>
            ) : (
              <rect x="29" y="33" width="6" height="1" fill="#7d3b32" />
            )}

            {/* Worried sweat drop */}
            {(mood === 'worried' || mood === 'critical') && (
              <g className="rb-anim-sweat">
                <rect x="44" y="18" width="2" height="4" fill="#6ee7ff" />
                <rect x="43" y="20" width="4" height="3" fill="#6ee7ff" />
                <rect x="44" y="20" width="1" height="1" fill="#ffffff" />
              </g>
            )}
          </g>

          {/* Happy floating sparkles */}
          {mood === 'happy' && (
            <g className="rb-anim-sparkle" fill="#7cf4ff">
              <rect x="8" y="12" width="2" height="6" />
              <rect x="6" y="14" width="6" height="2" />
              <rect x="53" y="16" width="2" height="4" fill="#ffd966" />
              <rect x="52" y="17" width="4" height="2" fill="#ffd966" />
            </g>
          )}
        </svg>
        <div className="rb-crt-scanlines" aria-hidden="true" />
      </div>

      <div className="rb-avatar-meta">
        <div className="rb-avatar-name">HELENA</div>
        <div className="rb-avatar-status" style={{ color: moodMeta.color }}>
          {caption ?? moodMeta.label}
        </div>
      </div>
    </div>
  );
}
