import type { PartyMember } from './types';

interface PartyPortraitProps {
  id: PartyMember['id'];
}

/**
 * 1997 JRPG-style pixel-art SVG portraits (24x26 grid scaled cleanly to 94x104).
 */
export function PartyPortrait({ id }: PartyPortraitProps) {
  switch (id) {
    case 'helena':
      return (
        <svg
          viewBox="0 0 24 26"
          width="94"
          height="104"
          shapeRendering="crispEdges"
          role="img"
          aria-label="Avatar de Helena"
          style={{ display: 'block', width: '100%', height: '100%' }}
        >
          {/* Background: CRT blue-cyan glow */}
          <rect width="24" height="26" fill="#0b1a36" />
          <rect x="0" y="0" width="24" height="8" fill="#10274d" />
          <rect x="1" y="2" width="4" height="1" fill="#235c8a" />
          <rect x="18" y="4" width="5" height="1" fill="#235c8a" />
          <rect x="2" y="18" width="3" height="1" fill="#193b68" />

          {/* Back hair (dark bob) */}
          <rect x="6" y="4" width="12" height="12" fill="#181b2c" />
          <rect x="5" y="6" width="14" height="9" fill="#181b2c" />
          <rect x="7" y="3" width="10" height="2" fill="#272c46" />

          {/* Shoulders / dark tech jacket */}
          <rect x="3" y="20" width="18" height="6" fill="#1d2842" />
          <rect x="4" y="19" width="16" height="2" fill="#28385c" />
          {/* Cyan inner turtleneck / collar */}
          <rect x="9" y="18" width="6" height="8" fill="#165a72" />
          <rect x="10" y="18" width="4" height="3" fill="#38c8e8" />
          {/* Jacket lapels */}
          <rect x="7" y="20" width="2" height="6" fill="#354b78" />
          <rect x="15" y="20" width="2" height="6" fill="#354b78" />

          {/* Neck */}
          <rect x="10" y="16" width="4" height="3" fill="#cfa082" />
          <rect x="10" y="16" width="4" height="1" fill="#b38266" />

          {/* Face */}
          <rect x="7" y="7" width="10" height="9" fill="#e6b89c" />
          <rect x="8" y="15" width="8" height="2" fill="#e6b89c" />
          <rect x="7" y="13" width="1" height="2" fill="#cfa082" />
          <rect x="16" y="13" width="1" height="2" fill="#cfa082" />

          {/* Bangs */}
          <rect x="7" y="5" width="10" height="3" fill="#181b2c" />
          <rect x="8" y="5" width="5" height="1" fill="#363e63" />
          <rect x="6" y="7" width="2" height="4" fill="#181b2c" />
          <rect x="16" y="7" width="2" height="4" fill="#181b2c" />

          {/* Glasses with cyan CRT glare */}
          <rect x="7" y="10" width="4" height="3" fill="#0d1b2a" />
          <rect x="13" y="10" width="4" height="3" fill="#0d1b2a" />
          <rect x="11" y="11" width="2" height="1" fill="#5b6f8c" />
          <rect x="8" y="11" width="2" height="1" fill="#7cf4ff" />
          <rect x="14" y="11" width="2" height="1" fill="#7cf4ff" />
          <rect x="9" y="11" width="1" height="1" fill="#101828" />
          <rect x="15" y="11" width="1" height="1" fill="#101828" />

          {/* Mouth */}
          <rect x="10" y="14" width="4" height="1" fill="#a86d58" />
        </svg>
      );

    case 'caio':
      return (
        <svg
          viewBox="0 0 24 26"
          width="94"
          height="104"
          shapeRendering="crispEdges"
          role="img"
          aria-label="Avatar de Dr. Caio"
          style={{ display: 'block', width: '100%', height: '100%' }}
        >
          {/* Background: hospital clinical teal */}
          <rect width="24" height="26" fill="#0b2426" />
          <rect x="0" y="0" width="24" height="9" fill="#103438" />
          {/* Subtle medical cross */}
          <rect x="2" y="3" width="3" height="1" fill="#236468" />
          <rect x="3" y="2" width="1" height="3" fill="#236468" />

          {/* Hair (short dark with graying temples) */}
          <rect x="7" y="4" width="10" height="4" fill="#22252e" />
          <rect x="6" y="6" width="12" height="4" fill="#22252e" />
          <rect x="6" y="8" width="1" height="3" fill="#7b8294" />
          <rect x="17" y="8" width="1" height="3" fill="#7b8294" />
          <rect x="8" y="4" width="6" height="1" fill="#3a404f" />

          {/* White lab coat & blue scrubs */}
          <rect x="3" y="20" width="18" height="6" fill="#d8e0ec" />
          <rect x="4" y="19" width="16" height="2" fill="#edf2f7" />
          <rect x="9" y="19" width="6" height="7" fill="#24648c" />
          <rect x="10" y="19" width="4" height="2" fill="#3482b0" />
          {/* Stethoscope */}
          <rect x="8" y="19" width="1" height="5" fill="#1e222b" />
          <rect x="15" y="19" width="1" height="5" fill="#1e222b" />
          <rect x="14" y="24" width="3" height="2" fill="#8b96a8" />

          {/* Neck */}
          <rect x="10" y="16" width="4" height="3" fill="#c2906c" />

          {/* Face */}
          <rect x="7" y="7" width="10" height="9" fill="#d9a682" />
          <rect x="8" y="15" width="8" height="2" fill="#d9a682" />
          {/* Light stubble / tired shadows */}
          <rect x="8" y="14" width="8" height="3" fill="#c2906c" />
          <rect x="8" y="12" width="3" height="1" fill="#ba8968" />
          <rect x="13" y="12" width="3" height="1" fill="#ba8968" />

          {/* Brows & eyes */}
          <rect x="8" y="9" width="3" height="1" fill="#22252e" />
          <rect x="13" y="9" width="3" height="1" fill="#22252e" />
          <rect x="9" y="11" width="2" height="1" fill="#151820" />
          <rect x="14" y="11" width="2" height="1" fill="#151820" />
          <rect x="9" y="10" width="1" height="1" fill="#f0f4f8" />
          <rect x="14" y="10" width="1" height="1" fill="#f0f4f8" />

          {/* Mouth */}
          <rect x="10" y="15" width="4" height="1" fill="#7d533c" />
        </svg>
      );

    case 'vitor':
      return (
        <svg
          viewBox="0 0 24 26"
          width="94"
          height="104"
          shapeRendering="crispEdges"
          role="img"
          aria-label="Avatar de Vitor"
          style={{ display: 'block', width: '100%', height: '100%' }}
        >
          {/* Background: warm 90s amber / nostalgic sunset */}
          <rect width="24" height="26" fill="#2a160c" />
          <rect x="0" y="0" width="24" height="9" fill="#422210" />
          <rect x="1" y="3" width="22" height="1" fill="#592e14" />
          <rect x="1" y="6" width="22" height="1" fill="#4f2912" />

          {/* Messy 90s hair */}
          <rect x="6" y="3" width="12" height="6" fill="#3b2316" />
          <rect x="5" y="5" width="14" height="6" fill="#3b2316" />
          <rect x="7" y="2" width="4" height="2" fill="#573522" />
          <rect x="13" y="3" width="4" height="1" fill="#573522" />

          {/* 90s flannel / denim jacket */}
          <rect x="3" y="20" width="18" height="6" fill="#7a2420" />
          <rect x="4" y="19" width="16" height="2" fill="#96302a" />
          <rect x="6" y="21" width="2" height="5" fill="#4d1412" />
          <rect x="16" y="21" width="2" height="5" fill="#4d1412" />
          <rect x="9" y="19" width="6" height="7" fill="#23232b" />
          {/* Retro Walkman/Discman headphones around neck */}
          <rect x="7" y="19" width="2" height="3" fill="#c99c32" />
          <rect x="15" y="19" width="2" height="3" fill="#c99c32" />
          <rect x="8" y="21" width="8" height="1" fill="#707480" />

          {/* Neck */}
          <rect x="10" y="16" width="4" height="3" fill="#c99372" />

          {/* Face */}
          <rect x="7" y="7" width="10" height="9" fill="#e0ab89" />
          <rect x="8" y="15" width="8" height="2" fill="#e0ab89" />

          {/* Forehead hair strands */}
          <rect x="7" y="6" width="10" height="2" fill="#3b2316" />
          <rect x="11" y="7" width="2" height="2" fill="#3b2316" />

          {/* Intense brows & eyes */}
          <rect x="8" y="9" width="3" height="1" fill="#2b190f" />
          <rect x="13" y="9" width="3" height="1" fill="#2b190f" />
          <rect x="8" y="11" width="2" height="1" fill="#1a120d" />
          <rect x="14" y="11" width="2" height="1" fill="#1a120d" />
          <rect x="10" y="11" width="1" height="1" fill="#f7f2ec" />
          <rect x="13" y="11" width="1" height="1" fill="#f7f2ec" />

          {/* Goatee / smirk */}
          <rect x="10" y="14" width="4" height="1" fill="#8f5b42" />
          <rect x="10" y="16" width="4" height="1" fill="#3b2316" />
        </svg>
      );

    case 'mariana':
      return (
        <svg
          viewBox="0 0 24 26"
          width="94"
          height="104"
          shapeRendering="crispEdges"
          role="img"
          aria-label="Avatar de Mariana"
          style={{ display: 'block', width: '100%', height: '100%' }}
        >
          {/* Background: hardware circuit purple-indigo */}
          <rect width="24" height="26" fill="#1c1130" />
          <rect x="0" y="0" width="24" height="8" fill="#2b1a4a" />
          <rect x="2" y="3" width="3" height="1" fill="#5ce46c" />
          <rect x="19" y="5" width="3" height="1" fill="#5ce46c" />
          <rect x="2" y="4" width="1" height="4" fill="#3e286b" />

          {/* Ponytail + hair */}
          <rect x="16" y="4" width="4" height="7" fill="#1f1421" />
          <rect x="18" y="7" width="3" height="5" fill="#2f1e33" />
          <rect x="6" y="4" width="12" height="8" fill="#1f1421" />
          <rect x="7" y="3" width="10" height="2" fill="#332038" />

          {/* Hardware utility vest & dark hoodie */}
          <rect x="3" y="20" width="18" height="6" fill="#2d4f3c" />
          <rect x="4" y="19" width="16" height="2" fill="#3d6b52" />
          <rect x="9" y="19" width="6" height="7" fill="#242230" />
          <rect x="6" y="22" width="2" height="2" fill="#f0e442" />
          <rect x="16" y="22" width="2" height="2" fill="#f0e442" />

          {/* Neck */}
          <rect x="10" y="16" width="4" height="3" fill="#ad7753" />

          {/* Face */}
          <rect x="7" y="8" width="10" height="8" fill="#c78d67" />
          <rect x="8" y="15" width="8" height="2" fill="#c78d67" />

          {/* Workshop goggles resting on forehead */}
          <rect x="6" y="6" width="12" height="3" fill="#4b5263" />
          <rect x="7" y="6" width="4" height="3" fill="#20cc7c" />
          <rect x="13" y="6" width="4" height="3" fill="#20cc7c" />
          <rect x="8" y="7" width="2" height="1" fill="#b8fcf4" />
          <rect x="14" y="7" width="2" height="1" fill="#b8fcf4" />

          {/* Eyes */}
          <rect x="8" y="11" width="2" height="2" fill="#15121a" />
          <rect x="14" y="11" width="2" height="2" fill="#15121a" />
          <rect x="8" y="11" width="1" height="1" fill="#ffffff" />
          <rect x="14" y="11" width="1" height="1" fill="#ffffff" />

          {/* Confident smile */}
          <rect x="10" y="14" width="4" height="1" fill="#7d4a30" />
          <rect x="14" y="13" width="1" height="1" fill="#7d4a30" />
        </svg>
      );
  }
}
