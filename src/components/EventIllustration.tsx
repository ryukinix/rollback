interface EventIllustrationProps {
  sceneId: string;
  tone?: 'default' | 'positive' | 'negative' | 'warning';
  stamp?: string;
}

export function EventIllustration({ sceneId, tone = 'default', stamp }: EventIllustrationProps) {
  return (
    <div className={`rb-stage-frame rb-stage-tone-${tone}`}>
      <svg
        viewBox="0 0 320 148"
        className="rb-stage-svg"
        shapeRendering="crispEdges"
        role="img"
        aria-label={`Ilustração da cena ${sceneId}`}
      >
        {renderSceneArt(sceneId)}
      </svg>
      <div className="rb-crt-scanlines" aria-hidden="true" />
      {stamp && <div className="rb-stage-stamp">{stamp}</div>}
    </div>
  );
}

function renderSceneArt(sceneId: string) {
  switch (sceneId) {
    case 'title_cronos':
      return <TitleCronosArt />;
    case 'ato1_despertar':
      return <DespertarArt />;
    case 'ato1_banco':
      return <BancoArt />;
    case 'ato1_chuva_uber':
      return <ChuvaUberArt />;
    case 'ato1_entregadores_bipe':
      return <EntregadoresBipeArt />;
    case 'ato1_locadora_vhs':
      return <LocadoraVhsArt />;
    case 'ato2_modem_56k':
      return <Modem56kArt />;
    case 'ato2_posto_telefonico':
      return <PostoTelefonicoArt />;
    case 'ato2_hospital_vacinas':
      return <HospitalArt />;
    case 'ato2_fliperama_radical':
      return <FliperamaRadicalArt />;
    case 'ato2_confronto_vitor':
      return <ConfrontoVitorArt />;
    case 'ato3_falha_capacitor':
      return <FalhaCapacitorArt />;
    case 'ato3_noite_decisao':
      return <NoiteDecisaoArt />;
    case 'commit_seletivo':
      return <EndingCommitSeletivoArt />;
    case 'rollforward_total':
      return <EndingRollforwardArt />;
    case 'pacto_silencio':
      return <EndingPactoSilencioArt />;
    case 'anos_90_sempre':
      return <EndingAnos90Art />;
    case 'colapso_temporal':
      return <EndingColapsoArt />;
    default:
      return <TitleCronosArt />;
  }
}

/* ==================== TITLE: 1997 ⇄ 2026 CRONOS-97 ==================== */
function TitleCronosArt() {
  return (
    <g>
      <rect x="0" y="0" width="320" height="148" fill="#060c1f" />
      {/* Left half: warm 1997 analog glow */}
      <rect x="0" y="0" width="160" height="148" fill="#181224" />
      <rect x="0" y="96" width="160" height="52" fill="#0e0a18" />
      {/* 1997 CRT + Payphone silhouette */}
      <rect x="26" y="64" width="46" height="36" fill="#2e2b38" />
      <rect x="31" y="69" width="36" height="24" fill="#103828" />
      <rect x="35" y="75" width="22" height="3" fill="#4af096" className="rb-anim-blink-slow" />
      <rect x="35" y="81" width="14" height="3" fill="#4af096" />
      <rect x="42" y="100" width="14" height="6" fill="#252230" />
      <text x="26" y="42" fill="#ffd966" fontSize="14" fontFamily="monospace" fontWeight="bold">
        1997
      </text>

      {/* Right half: cold 2026 cyber skyline */}
      <rect x="160" y="0" width="160" height="148" fill="#081b33" />
      <rect x="220" y="44" width="22" height="66" fill="#123055" />
      <rect x="248" y="28" width="26" height="82" fill="#173e6c" />
      <rect x="280" y="54" width="24" height="56" fill="#0f2847" />
      {/* Skyline lit pixels */}
      <g fill="#5ef2ff" opacity="0.75">
        <rect x="225" y="52" width="4" height="3" />
        <rect x="233" y="60" width="4" height="3" />
        <rect x="254" y="38" width="5" height="3" />
        <rect x="263" y="48" width="5" height="3" />
        <rect x="254" y="62" width="5" height="3" />
        <rect x="286" y="66" width="4" height="3" />
      </g>
      <text x="244" y="22" fill="#7cf4ff" fontSize="14" fontFamily="monospace" fontWeight="bold">
        2026
      </text>

      {/* Center Cronos-97 Temporal Core */}
      <g className="rb-anim-pulse">
        <circle cx="160" cy="74" r="34" fill="none" stroke="#38d9f5" strokeWidth="2" opacity="0.45" />
        <circle cx="160" cy="74" r="24" fill="none" stroke="#ffd966" strokeWidth="2" opacity="0.7" />
        <circle cx="160" cy="74" r="14" fill="#103d5e" stroke="#7cf4ff" strokeWidth="2" />
        <circle cx="160" cy="74" r="6" fill="#7cf4ff" />
      </g>
      {/* Horizontal time seam */}
      <rect x="159" y="0" width="2" height="148" fill="#7cf4ff" opacity="0.45" />
    </g>
  );
}

/* ==================== ACT I - 1: A PRIMEIRA MANHÃ SEM ALGORITMOS ==================== */
function DespertarArt() {
  return (
    <g>
      {/* Bedroom wall */}
      <rect x="0" y="0" width="320" height="148" fill="#19213a" />
      {/* Window looking out to sunny morning Vila Mariana */}
      <rect x="18" y="14" width="128" height="78" fill="#3a6ea5" />
      <rect x="18" y="54" width="128" height="38" fill="#f2a663" opacity="0.65" />
      {/* Morning sun */}
      <circle cx="118" cy="36" r="11" fill="#ffe07d" />
      {/* Neighborhood rooftops & two neighbors chatting */}
      <rect x="18" y="68" width="34" height="24" fill="#2c3e5e" />
      <rect x="58" y="60" width="40" height="32" fill="#24334f" />
      <rect x="104" y="72" width="42" height="20" fill="#1e2b42" />
      {/* Window panes */}
      <rect x="16" y="12" width="132" height="4" fill="#4d3d33" />
      <rect x="16" y="90" width="132" height="5" fill="#4d3d33" />
      <rect x="16" y="12" width="4" height="82" fill="#4d3d33" />
      <rect x="144" y="12" width="4" height="82" fill="#4d3d33" />
      <rect x="80" y="12" width="3" height="80" fill="#4d3d33" />

      {/* Bedside table */}
      <rect x="164" y="88" width="142" height="60" fill="#3a2921" />
      <rect x="160" y="84" width="150" height="8" fill="#523b2f" />

      {/* 1997 Red LED Radio-Clock */}
      <rect x="174" y="54" width="66" height="30" fill="#202229" />
      <rect x="178" y="58" width="58" height="22" fill="#0d0d10" />
      <text
        x="184"
        y="74"
        fill="#ff3b47"
        fontSize="15"
        fontFamily="monospace"
        fontWeight="bold"
        className="rb-anim-pulse"
      >
        07:14
      </text>

      {/* Corded Landline Phone Ringing */}
      <g className="rb-anim-shake-subtle">
        <rect x="254" y="62" width="40" height="22" fill="#c9bfa9" />
        <rect x="250" y="54" width="48" height="10" fill="#ded5c0" />
        <rect x="262" y="68" width="24" height="10" fill="#444854" />
      </g>
      {/* Ringing sound waves */}
      <g className="rb-anim-blink-fast" fill="none" stroke="#ffd966" strokeWidth="2">
        <path d="M244 48 Q240 42 246 36" />
        <path d="M302 48 Q306 42 300 36" />
        <path d="M238 44 Q232 38 240 30" opacity="0.65" />
        <path d="M308 44 Q314 38 306 30" opacity="0.65" />
      </g>
    </g>
  );
}

/* ==================== ACT I - 2: SEXTA-FEIRA SEM PIX ==================== */
function BancoArt() {
  return (
    <g>
      {/* Bank lobby interior */}
      <rect x="0" y="0" width="320" height="148" fill="#162334" />
      <rect x="0" y="106" width="320" height="42" fill="#232c3d" />

      {/* Overhead LED board */}
      <rect x="24" y="12" width="184" height="26" fill="#0c1118" stroke="#4b6482" strokeWidth="2" />
      <text
        x="34"
        y="30"
        fill="#ff6b6b"
        fontSize="12"
        fontFamily="monospace"
        fontWeight="bold"
        className="rb-anim-blink-slow"
      >
        SEM PIX · CHEQUE 48H
      </text>

      {/* Analog wall clock */}
      <circle cx="272" cy="28" r="14" fill="#e6ecf5" stroke="#3b4d66" strokeWidth="3" />
      <rect x="271" y="19" width="2" height="9" fill="#111" />
      <rect x="272" y="27" width="7" height="2" fill="#111" />

      {/* Teller glass booths */}
      <rect x="18" y="50" width="284" height="56" fill="#2c3e55" />
      <rect x="28" y="56" width="74" height="32" fill="#19384a" />
      <rect x="118" y="56" width="74" height="32" fill="#19384a" />
      <rect x="208" y="56" width="84" height="32" fill="#19384a" />
      {/* Green CRT terminals behind glass */}
      <rect x="44" y="68" width="20" height="14" fill="#1c5c40" />
      <rect x="136" y="68" width="20" height="14" fill="#1c5c40" />
      <rect x="230" y="68" width="20" height="14" fill="#1c5c40" />
      {/* Counter top */}
      <rect x="14" y="88" width="292" height="8" fill="#5e4b3c" />

      {/* Long queue silhouettes waiting */}
      {[42, 74, 108, 144, 178, 212, 248].map((x, idx) => (
        <g key={x} className={idx % 2 === 0 ? 'rb-anim-bob-slow' : ''}>
          <rect x={x} y={96} width="12" height="12" fill="#d4a382" />
          <rect x={x - 3} y={108} width="18" height="32" fill={idx === 4 ? '#dfe9f5' : '#263a5c'} />
        </g>
      ))}
      {/* Paper check in hand */}
      <rect x="158" y="114" width="12" height="6" fill="#fff6d6" />
    </g>
  );
}

/* ==================== ACT I - 3: SEM UBER, SEM MAPA, SEM SINAL ==================== */
function ChuvaUberArt() {
  return (
    <g>
      {/* Stormy night sky */}
      <rect x="0" y="0" width="320" height="148" fill="#0b1326" />
      <rect x="0" y="108" width="320" height="40" fill="#161b26" />
      {/* Wet asphalt reflections */}
      <rect x="20" y="124" width="60" height="3" fill="#38b6ff" opacity="0.35" />
      <rect x="180" y="128" width="90" height="3" fill="#ffd966" opacity="0.35" />

      {/* VHS Rental shop storefront */}
      <rect x="16" y="42" width="118" height="66" fill="#1b233b" />
      <rect x="22" y="48" width="106" height="18" fill="#0d1120" stroke="#ff5ca8" strokeWidth="2" />
      <text
        x="34"
        y="61"
        fill="#ff7ac3"
        fontSize="12"
        fontFamily="monospace"
        fontWeight="bold"
        className="rb-anim-pulse"
      >
        VIDEO VHS 97
      </text>
      <rect x="26" y="72" width="98" height="30" fill="#253659" />

      {/* Classic Brazilian Blue Telesp Orelhão (Payphone) */}
      <rect x="174" y="48" width="6" height="60" fill="#5e6b7a" />
      <path d="M158 56 Q177 32 196 56 L196 76 L158 76 Z" fill="#1f75d8" />
      <rect x="168" y="60" width="18" height="14" fill="#0c264a" />
      <rect x="172" y="64" width="10" height="4" fill="#64f090" className="rb-anim-blink-slow" />

      {/* Passing taxi in distance */}
      <g className="rb-anim-drive">
        <rect x="226" y="92" width="56" height="18" fill="#e5b82e" />
        <rect x="236" y="84" width="32" height="10" fill="#f5cc4c" />
        <rect x="247" y="80" width="10" height="4" fill="#ffffff" />
        <rect x="234" y="108" width="10" height="6" fill="#111" />
        <rect x="264" y="108" width="10" height="6" fill="#111" />
        <rect x="220" y="96" width="6" height="6" fill="#fff7b0" />
      </g>

      {/* Animated falling rain streaks */}
      <g className="rb-anim-rain" stroke="#7ec8ff" strokeWidth="1.5" opacity="0.65">
        {[24, 52, 84, 114, 146, 178, 210, 242, 274, 302].map((x, idx) => (
          <line key={x} x1={x} y1={(idx * 17) % 40} x2={x - 10} y2={((idx * 17) % 40) + 28} />
        ))}
        {[38, 70, 102, 132, 164, 196, 228, 260, 290].map((x, idx) => (
          <line key={x} x1={x} y1={52 + ((idx * 13) % 40)} x2={x - 10} y2={80 + ((idx * 13) % 40)} />
        ))}
      </g>
    </g>
  );
}

/* ==================== ACT I - 4: SEM IFOOD, COM RÁDIO PX E BIPE ==================== */
function EntregadoresBipeArt() {
  return (
    <g>
      {/* Evening Bela Vista street */}
      <rect x="0" y="0" width="320" height="148" fill="#131c31" />
      <rect x="0" y="106" width="320" height="42" fill="#1e222b" />
      {/* Street dashed lines */}
      <rect x="18" y="126" width="28" height="3" fill="#ffd966" opacity="0.45" />
      <rect x="82" y="126" width="28" height="3" fill="#ffd966" opacity="0.45" />
      <rect x="146" y="126" width="28" height="3" fill="#ffd966" opacity="0.45" />

      {/* Pizzeria storefront with landline number */}
      <rect x="14" y="22" width="144" height="84" fill="#291d24" />
      <rect x="20" y="28" width="132" height="22" fill="#4f181f" stroke="#ffd966" strokeWidth="1.5" />
      <text x="28" y="43" fill="#ffd966" fontSize="11" fontFamily="monospace" fontWeight="bold">
        PIZZA DISK 287-1997
      </text>
      <rect x="24" y="58" width="54" height="42" fill="#3b2c33" />
      <rect x="86" y="58" width="60" height="32" fill="#f0b76e" opacity="0.32" />

      {/* Delivery Motorcycle with white fiber box */}
      <g>
        {/* Wheels */}
        <circle cx="52" cy="108" r="11" fill="#101318" stroke="#6d7a8c" strokeWidth="3" />
        <circle cx="116" cy="108" r="11" fill="#101318" stroke="#6d7a8c" strokeWidth="3" />
        {/* Frame */}
        <rect x="52" y="96" width="64" height="8" fill="#c93b47" />
        <rect x="96" y="80" width="14" height="20" fill="#2d3a4f" />
        {/* White 90s fiber delivery box */}
        <rect x="34" y="70" width="36" height="26" fill="#e8eef5" stroke="#4d5c73" strokeWidth="2" />
        <rect x="40" y="78" width="24" height="4" fill="#c93b47" />
        <rect x="40" y="85" width="18" height="3" fill="#1b3c6e" />
        {/* Headlight */}
        <rect x="112" y="84" width="6" height="6" fill="#fff3a1" className="rb-anim-pulse" />
      </g>

      {/* Close-up Motorola Advisor Pager (Bipe) + Radio PX waves */}
      <rect x="184" y="26" width="118" height="74" rx="5" fill="#1f2530" stroke="#5a6c82" strokeWidth="2" />
      <rect x="194" y="36" width="98" height="36" fill="#183823" stroke="#396e4b" strokeWidth="1.5" />
      <text x="200" y="51" fill="#64f090" fontSize="9" fontFamily="monospace" fontWeight="bold">
        BIPE CANAL 04
      </text>
      <text
        x="200"
        y="64"
        fill="#a3ffc0"
        fontSize="8"
        fontFamily="monospace"
        className="rb-anim-blink-slow"
      >
        ROTA: BELA VISTA
      </text>
      {/* Pager buttons */}
      <rect x="202" y="80" width="16" height="10" fill="#3a4559" />
      <rect x="226" y="80" width="16" height="10" fill="#3a4559" />
      <rect x="256" y="80" width="28" height="10" fill="#2d6e4c" />

      {/* Radio PX antenna waves */}
      <g className="rb-anim-pulse" fill="none" stroke="#5ef2ff" strokeWidth="2">
        <path d="M294 24 Q304 16 294 8" />
        <path d="M302 28 Q314 16 302 4" opacity="0.6" />
      </g>
    </g>
  );
}

/* ==================== ACT I - 5: DOMINGO SEM STREAMING (LOCADORA VHS + K7) ==================== */
function LocadoraVhsArt() {
  return (
    <g>
      {/* Cozy VHS rental interior */}
      <rect x="0" y="0" width="320" height="148" fill="#1c162b" />
      <rect x="0" y="108" width="320" height="40" fill="#2b2038" />

      {/* Colorful VHS shelf wall */}
      <rect x="14" y="14" width="154" height="86" fill="#141021" stroke="#473c66" strokeWidth="2" />
      {/* Shelf 1 */}
      {[20, 34, 48, 62, 76, 90, 104, 118, 132, 146].map((x, idx) => (
        <rect
          key={`s1-${x}`}
          x={x}
          y="22"
          width="10"
          height="28"
          fill={['#e85d75', '#ffd966', '#4cc9f0', '#64f090', '#f78c6b'][idx % 5]}
        />
      ))}
      <rect x="16" y="51" width="150" height="4" fill="#473c66" />
      {/* Shelf 2 */}
      {[20, 34, 48, 62, 76, 90, 104, 118, 132, 146].map((x, idx) => (
        <rect
          key={`s2-${x}`}
          x={x}
          y="60"
          width="10"
          height="28"
          fill={['#4cc9f0', '#f78c6b', '#64f090', '#e85d75', '#ffd966'][idx % 5]}
        />
      ))}
      <rect x="16" y="89" width="150" height="4" fill="#473c66" />

      {/* "REBOBINE" Neon Sign */}
      <rect x="184" y="14" width="120" height="24" fill="#120c1f" stroke="#ff7ac3" strokeWidth="2" />
      <text
        x="194"
        y="30"
        fill="#ff99d6"
        fontSize="11"
        fontFamily="monospace"
        fontWeight="bold"
        className="rb-anim-pulse"
      >
        REBOBINE A FITA
      </text>

      {/* TDK C-60 Cassette Tape */}
      <rect x="184" y="48" width="84" height="52" rx="3" fill="#2c3340" stroke="#7d8da6" strokeWidth="2" />
      <rect x="192" y="54" width="68" height="20" fill="#f5eedc" />
      <text x="198" y="67" fill="#1e2a3a" fontSize="8" fontFamily="monospace" fontWeight="bold">
        K7 · 2026 MEM
      </text>
      {/* Spinning cassette reels */}
      <circle cx="210" cy="84" r="7" fill="#11161f" stroke="#e6eef8" strokeWidth="2" className="rb-anim-pulse" />
      <circle cx="242" cy="84" r="7" fill="#11161f" stroke="#e6eef8" strokeWidth="2" className="rb-anim-pulse" />
      <rect x="217" y="82" width="18" height="4" fill="#5a3d2b" />

      {/* Portable AM/FM battery radio ("Radinho de pilha") */}
      <rect x="276" y="58" width="32" height="50" fill="#3d495c" stroke="#8597b3" strokeWidth="1.5" />
      <rect x="281" y="64" width="22" height="12" fill="#141e2b" />
      <rect x="283" y="68" width="12" height="3" fill="#ff6b6b" />
      <circle cx="292" cy="92" r="9" fill="#232a36" />
      {/* Radio antenna */}
      <line x1="302" y1="58" x2="312" y2="34" stroke="#b9c8db" strokeWidth="2" />
      <g className="rb-anim-blink-slow" fill="none" stroke="#ffd966" strokeWidth="1.5">
        <path d="M272 52 Q266 44 274 36" />
      </g>
    </g>
  );
}

/* ==================== ACT II - 1.5: FILA DO DDD A COBRAR (TELESP + FAX) ==================== */
function PostoTelefonicoArt() {
  return (
    <g>
      {/* Telesp / Correios hall */}
      <rect x="0" y="0" width="320" height="148" fill="#142130" />
      <rect x="0" y="106" width="320" height="42" fill="#1e2c3d" />

      {/* Overhead DDD sign */}
      <rect x="18" y="12" width="176" height="24" fill="#0d1521" stroke="#ffd966" strokeWidth="2" />
      <text
        x="28"
        y="28"
        fill="#ffd966"
        fontSize="11"
        fontFamily="monospace"
        fontWeight="bold"
        className="rb-anim-blink-slow"
      >
        TELESP · DDD A COBRAR
      </text>

      {/* Glass phone booths */}
      {[20, 82, 144].map((x, idx) => (
        <g key={x}>
          <rect x={x} y="46" width="50" height="68" fill="#1a3954" stroke="#5fa8d3" strokeWidth="2" />
          <rect x={x + 14} y="58" width="22" height="18" fill="#0d1e2e" />
          <rect
            x={x + 18}
            y="62"
            width="14"
            height="4"
            fill={idx === 1 ? '#ff6b6b' : '#64f090'}
            className="rb-anim-pulse"
          />
          {/* Silhouette inside booth */}
          <rect x={x + 19} y="82" width="12" height="12" fill="#d9a585" />
          <rect x={x + 15} y="94" width="20" height="20" fill="#2c4466" />
        </g>
      ))}

      {/* Beige Fax Machine on Correios counter */}
      <rect x="212" y="66" width="92" height="44" fill="#d4ccb8" stroke="#6e685c" strokeWidth="2" />
      <rect x="222" y="74" width="44" height="12" fill="#1b2b22" />
      <text x="226" y="83" fill="#64f090" fontSize="7" fontFamily="monospace" className="rb-anim-blink-fast">
        FAX TX: SUS
      </text>
      {/* Paper feeding out of fax */}
      <g className="rb-anim-bob-slow">
        <rect x="232" y="34" width="52" height="32" fill="#f5f8fc" stroke="#8fa3b8" strokeWidth="1" />
        <rect x="238" y="42" width="38" height="3" fill="#3a6ea5" />
        <rect x="238" y="49" width="30" height="3" fill="#3a6ea5" />
        <rect x="238" y="56" width="34" height="3" fill="#e64553" />
      </g>
      {/* Fax keypad */}
      <rect x="274" y="74" width="22" height="22" fill="#464b54" />
    </g>
  );
}

/* ==================== ACT II - 2.5: FLIPERAMA DE RUA E FÚRIA ANALÓGICA ==================== */
function FliperamaRadicalArt() {
  return (
    <g>
      {/* Night Rua Augusta split: neon arcade left vs tense sidewalk right */}
      <rect x="0" y="0" width="180" height="148" fill="#18102b" />
      <rect x="180" y="0" width="140" height="148" fill="#1a1216" />
      <rect x="0" y="114" width="320" height="34" fill="#12131c" />

      {/* KOF '97 Arcade Cabinet */}
      <rect x="24" y="18" width="76" height="98" fill="#252c4a" stroke="#5ef2ff" strokeWidth="2" />
      {/* Marquee */}
      <rect x="30" y="22" width="64" height="16" fill="#4d1438" />
      <text
        x="38"
        y="34"
        fill="#ffd966"
        fontSize="10"
        fontFamily="monospace"
        fontWeight="bold"
        className="rb-anim-pulse"
      >
        KOF &apos;97
      </text>
      {/* CRT Arcade Screen */}
      <rect x="32" y="42" width="60" height="38" fill="#0d1e36" />
      {/* Pixel fighters on screen */}
      <rect x="42" y="58" width="10" height="16" fill="#ff5c6c" className="rb-anim-bob-slow" />
      <rect x="70" y="58" width="10" height="16" fill="#4cc9f0" className="rb-anim-bob-slow" />
      <rect x="38" y="47" width="18" height="3" fill="#64f090" />
      <rect x="66" y="47" width="18" height="3" fill="#ffd966" />
      {/* Control deck + joystick */}
      <rect x="26" y="84" width="72" height="10" fill="#3d4973" />
      <rect x="38" y="78" width="4" height="8" fill="#ff4557" />
      <rect x="52" y="86" width="5" height="4" fill="#ffd966" />
      <rect x="60" y="86" width="5" height="4" fill="#64f090" />

      {/* Pool table lamp glow */}
      <polygon points="134,12 114,34 154,34" fill="#2e7d52" />
      <rect x="116" y="88" width="54" height="24" fill="#1d6b45" stroke="#5c4033" strokeWidth="3" />

      {/* Right side: Graffiti + Telesp Junction Box under threat */}
      <text x="192" y="34" fill="#ff5c6c" fontSize="11" fontFamily="monospace" fontWeight="bold">
        NUNCA + 2026
      </text>
      {/* Telesp distribution box */}
      <rect x="228" y="54" width="56" height="60" fill="#3a4554" stroke="#7d8ea3" strokeWidth="2" />
      <rect x="236" y="64" width="40" height="10" fill="#1d242e" />
      <text x="240" y="72" fill="#ffd966" fontSize="7" fontFamily="monospace">
        TELESP
      </text>
      {/* Warning sparks */}
      <g className="rb-anim-blink-fast" stroke="#ff6b6b" strokeWidth="2" fill="none">
        <polyline points="228,84 214,76 220,92 206,86" />
        <polyline points="284,78 298,70 292,86 306,80" stroke="#ffd966" />
      </g>
    </g>
  );
}

/* ==================== ACT II - 1: PULSO ÚNICO E 56 KBPS ==================== */
function Modem56kArt() {
  return (
    <g>
      <rect x="0" y="0" width="320" height="148" fill="#090d16" />
      {/* Desk surface */}
      <rect x="0" y="112" width="320" height="36" fill="#26201c" />

      {/* Bulky beige 1997 CRT Monitor */}
      <rect x="24" y="16" width="136" height="92" fill="#cfc7b4" />
      <rect x="32" y="24" width="120" height="72" fill="#122114" />
      <text x="40" y="42" fill="#64f090" fontSize="9" fontFamily="monospace">
        ATDT 3120-1997
      </text>
      <text x="40" y="58" fill="#ffd966" fontSize="9" fontFamily="monospace">
        CONNECT 44000/V90
      </text>
      <text x="40" y="74" fill="#64f090" fontSize="9" fontFamily="monospace">
        #medicina-emerg...
      </text>
      <rect x="40" y="82" width="7" height="8" fill="#64f090" className="rb-anim-blink-fast" />
      <rect x="74" y="108" width="36" height="6" fill="#a8a08e" />

      {/* External USRobotics 56k Modem */}
      <rect x="182" y="78" width="112" height="34" fill="#2a2d36" stroke="#4d5566" strokeWidth="2" />
      <rect x="190" y="86" width="96" height="12" fill="#111318" />
      {/* Blinking Modem LEDs */}
      <rect x="196" y="89" width="6" height="6" fill="#4af096" />
      <rect x="208" y="89" width="6" height="6" fill="#4af096" className="rb-anim-blink-fast" />
      <rect x="220" y="89" width="6" height="6" fill="#ffd966" className="rb-anim-blink-slow" />
      <rect x="232" y="89" width="6" height="6" fill="#4af096" className="rb-anim-blink-fast" />
      <rect x="244" y="89" width="6" height="6" fill="#ff5c6c" className="rb-anim-pulse" />
      <rect x="256" y="89" width="6" height="6" fill="#4af096" />
      <text x="192" y="108" fill="#9fb0c7" fontSize="7" fontFamily="monospace">
        USRobotics 56K FAXMODEM
      </text>

      {/* Dial-up Handshake Waveform */}
      <g className="rb-anim-pulse" stroke="#5ef2ff" strokeWidth="2" fill="none">
        <polyline points="184,48 196,48 202,32 210,62 218,38 226,56 234,28 242,64 250,42 258,52 266,48 292,48" />
      </g>

      {/* 3.5" Floppy Disk on desk */}
      <rect x="194" y="118" width="26" height="24" fill="#1e56a0" />
      <rect x="200" y="118" width="14" height="9" fill="#c7d0db" />
      <rect x="198" y="131" width="18" height="9" fill="#f0ebd8" />
    </g>
  );
}

/* ==================== ACT II - 2: AS DOENÇAS NÃO VOLTARAM NO TEMPO ==================== */
function HospitalArt() {
  return (
    <g>
      {/* Clinical corridor */}
      <rect x="0" y="0" width="320" height="148" fill="#16222c" />
      {/* Flickering fluorescent ceiling light */}
      <rect x="96" y="10" width="128" height="7" fill="#d9f7ff" className="rb-anim-flicker" />
      <polygon points="96,17 224,17 256,110 64,110" fill="#9be7ff" opacity="0.08" />

      {/* Medical cross emblem */}
      <rect x="34" y="34" width="44" height="44" fill="#1d2f3d" stroke="#4b687d" strokeWidth="2" />
      <rect x="50" y="42" width="12" height="28" fill="#e64553" />
      <rect x="42" y="50" width="28" height="12" fill="#e64553" />

      {/* Red alert beacon */}
      <rect x="256" y="30" width="32" height="14" fill="#2c1218" />
      <rect x="262" y="33" width="20" height="8" fill="#ff4557" className="rb-anim-blink-fast" />
      <text x="242" y="58" fill="#ff7380" fontSize="8" fontFamily="monospace">
        CRÍTICO
      </text>

      {/* Stainless steel table */}
      <rect x="90" y="96" width="146" height="10" fill="#8ea3b5" />
      <rect x="100" y="106" width="8" height="42" fill="#5e7282" />
      <rect x="218" y="106" width="8" height="42" fill="#5e7282" />

      {/* Dr. Caio's Open Spiral Notebook with molecular diagrams */}
      <rect x="114" y="66" width="98" height="30" fill="#eef4fa" />
      <rect x="161" y="66" width="4" height="30" fill="#46698c" />
      {/* Blue BIC ink diagrams */}
      <g stroke="#1b56b8" strokeWidth="1.5" fill="none">
        <circle cx="134" cy="80" r="6" />
        <line x1="140" y1="80" x2="152" y2="75" />
        <circle cx="154" cy="75" r="3" />
        <line x1="172" y1="74" x2="202" y2="74" />
        <line x1="172" y1="80" x2="198" y2="80" />
        <line x1="172" y1="86" x2="192" y2="86" />
      </g>
    </g>
  );
}

/* ==================== ACT II - 3: O MANIFESTO DO SAUDOSISMO ==================== */
function ConfrontoVitorArt() {
  return (
    <g>
      {/* Basement split lighting: warm nostalgia left vs cold cyan Cronos right */}
      <rect x="0" y="0" width="170" height="148" fill="#211815" />
      <rect x="170" y="0" width="150" height="148" fill="#0b1d33" />

      {/* Newspaper clippings on left wall */}
      <rect x="22" y="18" width="46" height="34" fill="#d9ceb8" />
      <rect x="26" y="23" width="38" height="5" fill="#2b2623" />
      <rect x="26" y="32" width="22" height="14" fill="#706659" />
      <rect x="78" y="24" width="42" height="30" fill="#cfc3ab" />
      <rect x="82" y="29" width="34" height="4" fill="#2b2623" />
      <rect x="82" y="37" width="30" height="12" fill="#82786a" />

      {/* Table + Discman with spinning CD */}
      <rect x="14" y="102" width="142" height="46" fill="#3b2a22" />
      <circle cx="72" cy="88" r="18" fill="#464d5c" />
      <circle cx="72" cy="88" r="12" fill="#a8d8ff" className="rb-anim-spin-slow" />
      <circle cx="72" cy="88" r="4" fill="#1e2430" />
      {/* Beige PC speaker */}
      <rect x="110" y="72" width="24" height="30" fill="#cfc7b4" />
      <circle cx="122" cy="84" r="6" fill="#3a3d45" />

      {/* Right: Cronos-97 Console glowing */}
      <rect x="192" y="34" width="104" height="86" fill="#142b47" stroke="#47d7f5" strokeWidth="2" />
      <rect x="204" y="46" width="80" height="42" fill="#081626" />
      <rect x="212" y="56" width="64" height="4" fill="#5ef2ff" className="rb-anim-pulse" />
      <rect x="212" y="66" width="42" height="4" fill="#ffd966" />
      <rect x="212" y="76" width="52" height="4" fill="#5ef2ff" />
    </g>
  );
}

/* ==================== ACT III - 1: ÚLTIMA CARGA DO CAPACITOR ==================== */
function FalhaCapacitorArt() {
  return (
    <g>
      <rect x="0" y="0" width="320" height="148" fill="#140c16" />

      {/* Overheating capacitor banks */}
      <rect x="28" y="28" width="42" height="92" fill="#2b3347" stroke="#58698a" strokeWidth="2" />
      <rect x="36" y="38" width="26" height="16" fill="#ff5555" className="rb-anim-pulse" />
      <rect x="36" y="62" width="26" height="16" fill="#ff9e44" className="rb-anim-pulse" />
      <rect x="36" y="86" width="26" height="16" fill="#ffd966" />

      <rect x="250" y="28" width="42" height="92" fill="#2b3347" stroke="#58698a" strokeWidth="2" />
      <rect x="258" y="38" width="26" height="16" fill="#ff5555" className="rb-anim-pulse" />
      <rect x="258" y="62" width="26" height="16" fill="#ff9e44" className="rb-anim-pulse" />
      <rect x="258" y="86" width="26" height="16" fill="#ffd966" />

      {/* Center Core Tube */}
      <rect x="134" y="22" width="52" height="104" fill="#10273d" stroke="#5ef2ff" strokeWidth="2" />
      <rect x="144" y="32" width="32" height="84" fill="#1e6f94" className="rb-anim-pulse" />
      <rect x="154" y="32" width="12" height="84" fill="#8df5ff" />

      {/* Animated Electric Arcs */}
      <g className="rb-anim-blink-fast" stroke="#7cf4ff" strokeWidth="2" fill="none">
        <polyline points="70,56 96,44 110,64 134,52" />
        <polyline points="186,74 212,60 226,82 250,68" />
        <polyline points="70,94 100,86 116,102 134,90" stroke="#ffd966" />
      </g>

      {/* Warning banner */}
      <rect x="100" y="128" width="120" height="16" fill="#4d121a" />
      <text
        x="108"
        y="140"
        fill="#ff6b6b"
        fontSize="9"
        fontFamily="monospace"
        fontWeight="bold"
        className="rb-anim-blink-slow"
      >
        SOBRECARGA: 1 USO
      </text>
    </g>
  );
}

/* ==================== ACT IV: O PONTEIRO DO TEMPO ==================== */
function NoiteDecisaoArt() {
  return (
    <g>
      <rect x="0" y="0" width="320" height="148" fill="#050b1a" />

      {/* Concentric glowing temporal rings */}
      <g className="rb-anim-pulse">
        <circle cx="160" cy="72" r="56" fill="none" stroke="#1e6c99" strokeWidth="2" opacity="0.5" />
        <circle cx="160" cy="72" r="42" fill="none" stroke="#47e0ff" strokeWidth="2" opacity="0.75" />
        <circle cx="160" cy="72" r="28" fill="none" stroke="#ffd966" strokeWidth="2" />
        <circle cx="160" cy="72" r="14" fill="#124a6e" stroke="#8df5ff" strokeWidth="2" />
      </g>

      {/* Digital countdown 23:57 */}
      <rect x="18" y="14" width="70" height="24" fill="#0c1526" stroke="#38c8e8" strokeWidth="1.5" />
      <text x="27" y="31" fill="#ffd966" fontSize="14" fontFamily="monospace" fontWeight="bold">
        23:57
      </text>

      {/* Terminal prompt bottom */}
      <rect x="52" y="114" width="216" height="24" fill="#08131d" stroke="#5ef2ff" strokeWidth="1.5" />
      <text x="64" y="130" fill="#64f090" fontSize="11" fontFamily="monospace" fontWeight="bold">
        &gt; COMMIT TEMPORAL _
      </text>
    </g>
  );
}

/* ==================== ENDINGS ==================== */
function EndingCommitSeletivoArt() {
  return (
    <g>
      <rect x="0" y="0" width="320" height="148" fill="#0d2b45" />
      <rect x="0" y="76" width="320" height="72" fill="#1a4e6b" />
      {/* Balanced sunrise */}
      <circle cx="160" cy="78" r="26" fill="#ffe28a" className="rb-anim-pulse" />
      {/* Clean cyan skyline + hospital */}
      <rect x="30" y="64" width="38" height="84" fill="#10253a" />
      <rect x="82" y="48" width="44" height="100" fill="#15324d" />
      <rect x="200" y="54" width="46" height="94" fill="#15324d" />
      <rect x="256" y="70" width="36" height="78" fill="#10253a" />
      {/* Glowing healthy medical cross */}
      <rect x="98" y="60" width="10" height="24" fill="#64f090" />
      <rect x="91" y="67" width="24" height="10" fill="#64f090" />
      <text x="90" y="26" fill="#7cf4ff" fontSize="11" fontFamily="monospace" fontWeight="bold">
        CHERRY-PICK: OK
      </text>
    </g>
  );
}

function EndingRollforwardArt() {
  return (
    <g>
      <rect x="0" y="0" width="320" height="148" fill="#0c1c36" />
      <circle cx="160" cy="74" r="52" fill="#e8f7ff" opacity="0.18" className="rb-anim-pulse" />
      <rect x="128" y="28" width="64" height="96" rx="6" fill="#142033" stroke="#7cf4ff" strokeWidth="2" />
      {/* Notification pings */}
      <rect x="138" y="42" width="44" height="10" fill="#38c8e8" />
      <rect x="138" y="58" width="44" height="10" fill="#ffd966" />
      <rect x="138" y="74" width="44" height="10" fill="#64f090" />
      <rect x="138" y="90" width="44" height="10" fill="#ff6b6b" />
      <circle cx="192" cy="30" r="10" fill="#ff4557" className="rb-anim-blink-slow" />
      <text x="185" y="34" fill="#fff" fontSize="10" fontFamily="monospace" fontWeight="bold">
        47
      </text>
    </g>
  );
}

function EndingPactoSilencioArt() {
  return (
    <g>
      <rect x="0" y="0" width="320" height="148" fill="#182738" />
      <rect x="0" y="94" width="320" height="54" fill="#213447" />
      {/* Radio tower broadcasting open medical protocols */}
      <polygon points="160,24 140,124 180,124" fill="none" stroke="#a6c8e0" strokeWidth="2" />
      <circle cx="160" cy="24" r="4" fill="#64f090" className="rb-anim-pulse" />
      <g fill="none" stroke="#7cf4ff" strokeWidth="2" className="rb-anim-pulse">
        <path d="M138 36 Q128 24 138 12" />
        <path d="M182 36 Q192 24 182 12" />
        <path d="M124 44 Q110 24 124 4" opacity="0.6" />
        <path d="M196 44 Q210 24 196 4" opacity="0.6" />
      </g>
      <text x="86" y="138" fill="#ffd966" fontSize="10" fontFamily="monospace">
        REDE ABERTA BUTANTAN · 1997
      </text>
    </g>
  );
}

function EndingAnos90Art() {
  return (
    <g>
      <rect x="0" y="0" width="320" height="148" fill="#241914" />
      <rect x="0" y="96" width="320" height="52" fill="#17100d" />
      {/* Melted Cronos console with smoke */}
      <rect x="110" y="72" width="100" height="44" fill="#2c2420" stroke="#734b38" strokeWidth="2" />
      <rect x="122" y="84" width="76" height="20" fill="#140c0a" />
      <rect x="148" y="92" width="18" height="5" fill="#ff7043" className="rb-anim-pulse" />
      <g fill="#8c837d" opacity="0.45" className="rb-anim-bob-slow">
        <circle cx="150" cy="54" r="10" />
        <circle cx="168" cy="42" r="14" />
        <circle cx="156" cy="28" r="12" />
      </g>
    </g>
  );
}

function EndingColapsoArt() {
  return (
    <g>
      <rect x="0" y="0" width="320" height="148" fill="#1c080e" />
      <g className="rb-anim-blink-fast">
        <rect x="0" y="24" width="320" height="8" fill="#ff3b47" opacity="0.3" />
        <rect x="0" y="88" width="320" height="12" fill="#ff3b47" opacity="0.25" />
      </g>
      <text x="64" y="68" fill="#ff6b6b" fontSize="16" fontFamily="monospace" fontWeight="bold">
        ERRO CRÍTICO: COLAPSO
      </text>
      <text x="84" y="94" fill="#ffd966" fontSize="10" fontFamily="monospace">
        INTEGRIDADE TEMPORAL &lt;= 10%
      </text>
    </g>
  );
}
