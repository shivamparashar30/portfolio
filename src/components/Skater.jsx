import { motion } from "framer-motion";

/* Flat editorial illustration of Shivam on a skateboard, drawn from his photo (swept-up dark
   hair, beard, big smile, red tilak). `look` picks the outfit for each chapter of the journey:
   0 college tee + backpack, 1 graduation gown + cap, 2 first-job hoodie + laptop,
   3 today's navy mandarin-collar shirt + laptop. `wheel` is a motion value in degrees. */
/* Drop-in artwork: if src/assets/journey/look-1-*.webp … look-4-*.webp (or .png) exist (transparent,
   same canvas, wheels at the bottom edge), they replace the vector drawing automatically. */
const ART = import.meta.glob("../assets/journey/look-*.{png,webp}", { eager: true, import: "default" });
const art = [1, 2, 3, 4].map((n) => Object.entries(ART).find(([k]) => k.includes(`look-${n}`))?.[1]);

const SKIN = { base: "#B47A52", shade: "#965F3C" };
const HAIR = "#1C1512";
const BEARD = "#2E2119";

const LOOKS = [
  { top: "#E9B949", topShade: "#C99A2E", pants: "#4C6E9E", pantsShade: "#3E5C86", beard: 0.45 },
  { top: "#17171C", topShade: "#0E0E12", pants: "#2A2A30", pantsShade: "#202026", beard: 0.7 },
  { top: "#3F7D6B", topShade: "#2F6455", pants: "#3B3F4A", pantsShade: "#30333C", beard: 0.8 },
  { top: "#1F2A5C", topShade: "#16204A", pants: "#C8B48E", pantsShade: "#AD9872", beard: 0.9 },
];

const DECK = "#3758D6";
const DECK_EDGE = "#2742A8";
const WHEEL = "#F2C14E";

function Wheel({ cx, rotate }) {
  return (
    <motion.g style={{ rotate }}>
      <circle cx={cx} cy={207} r={9} fill={WHEEL} />
      <circle cx={cx} cy={207} r={9} fill="none" stroke="#D9A633" strokeWidth={1.5} />
      <circle cx={cx} cy={207} r={3} fill="#fff" opacity={0.85} />
      <rect x={cx - 0.9} y={199.5} width={1.8} height={4} rx={0.9} fill="#D9A633" />
    </motion.g>
  );
}

function Laptop() {
  return (
    <g>
      <path d="M110 70 L136 64 L141 90 L115 96Z" fill="#2B2F38" />
      <path d="M113 72.5 L134 67.6 L138 87.6 L117 92.6Z" fill="#20263A" />
      <path d="M116 76 L126 73.6" stroke="#7FD69A" strokeWidth={1.6} strokeLinecap="round" />
      <path d="M117 80 L131 76.7" stroke="#8FA8FF" strokeWidth={1.6} strokeLinecap="round" />
      <path d="M118 84 L127 81.9" stroke="#F2C14E" strokeWidth={1.6} strokeLinecap="round" />
      <path d="M115 96 L141 90 L148 94 L121 100.5Z" fill="#C9CED6" />
    </g>
  );
}

function Head({ look }) {
  const beard = LOOKS[look].beard;
  return (
    <g>
      {/* back of the skull, then the short faded sides, then the ear */}
      <path d="M80 23 Q71 28 71 41 Q71.5 51 78 56 L82 40Z" fill={SKIN.shade} />
      <path d="M71.4 41.5 Q70.6 30 77 24 Q81 21 86 20.6 Q82.4 27 82.2 35 Q82 40 79.6 42.4 Q76 41.6 73 45.5 Q71.6 44 71.4 41.5Z" fill="#2E231D" />
      <path d="M73.4 36 Q74.6 29 79 25" stroke="#463830" strokeWidth={0.8} fill="none" strokeLinecap="round" opacity={0.7} />
      <ellipse cx={77} cy={44} rx={3.6} ry={5} fill={SKIN.shade} />
      <path d="M78.2 47 Q79 44.5 78 42" stroke="#7E4E30" strokeWidth={0.9} fill="none" strokeLinecap="round" />
      <path d="M78 26 Q90 18 101 28 Q104 38 102 48 Q100 60 89 63 Q80 63 77 54 Q74 40 78 26Z" fill={SKIN.base} />
      <path d="M78 26 Q74 40 77 54 Q80 61 86 62.6 Q80 52 81 40 Q81.5 31 86 23 Q81 23.5 78 26Z" fill={SKIN.shade} opacity={0.45} />
      <ellipse cx={95} cy={30.5} rx={4} ry={1.6} fill="#fff" opacity={0.12} />
      <path d="M77 46 Q78 58 88 63 Q99 62 102 50 Q100 55 95 55 Q90 52 86 55 Q81 55 79 47Z" fill={BEARD} opacity={beard} />
      {/* 3/4 face: nose breaks the profile, near eye larger than far eye, wide open smile */}
      <path d="M101.4 36.4 Q106.2 42.6 104.8 45.2 Q103.6 46.9 100.6 46.3Z" fill={SKIN.base} />
      <path d="M101.2 45.8 Q102.9 45.5 104 44.4" stroke={SKIN.shade} strokeWidth={1} fill="none" strokeLinecap="round" />
      <path d="M89.6 49.6 Q96 46.4 102.6 48.8 Q96.4 49.4 89.6 51Z" fill={BEARD} opacity={Math.min(1, beard + 0.1)} />
      <path d="M90.4 51.4 Q96.6 50.2 102.2 50.8 Q100.6 57.8 95.2 58.2 Q91.4 57.2 90.4 51.4Z" fill="#5A2418" />
      <path d="M91 51.7 Q96.6 50.6 101.8 51.1 L101.4 53 Q96.4 52.6 91.5 53.6Z" fill="#fff" />
      <path d="M92.6 56.4 Q95.4 57.4 98.6 56.2" stroke="#B8503E" strokeWidth={1.2} fill="none" strokeLinecap="round" />
      <path d="M89.2 47.4 Q88.2 50.6 89.8 53.4" stroke={SKIN.shade} strokeWidth={0.9} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d="M90.2 38.9 Q92.8 36.4 95.4 38.9" stroke={HAIR} strokeWidth={1.9} fill="none" strokeLinecap="round" />
      <path d="M98.8 38.6 Q100.3 37.2 101.7 38.4" stroke={HAIR} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <path d="M88.2 33.9 Q91.8 31.4 95.8 32.8" stroke={HAIR} strokeWidth={2.3} fill="none" strokeLinecap="round" />
      <path d="M98.6 32.7 Q100.6 31.8 102.6 32.6" stroke={HAIR} strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d="M90.8 41.4 Q92.8 42.4 94.8 41.4" stroke={SKIN.shade} strokeWidth={0.8} fill="none" strokeLinecap="round" opacity={0.6} />
      <ellipse cx={91} cy={45.4} rx={3.2} ry={1.9} fill="#C9583E" opacity={0.18} />
      <ellipse cx={97.3} cy={29.8} rx={1.15} ry={1.6} fill="#D7262E" />
      {/* hair: short faded sides, fuller textured top swept up and back (like the photo) */}
      <path
        d="M77.4 29.5 Q75.6 19 83 13.4 Q89 9 96 9.6 Q101 9.4 104.6 12 Q103 12.2 102 13 Q106.4 14 107.6 18.6 Q105.2 17.6 103.4 18.2 Q105.4 21 104.6 25 Q102.4 22.6 100 22.6 Q100.4 24.8 99.2 26.6 Q96.4 23.4 92.6 23.6 Q87.8 23.8 85 27.4 Q83 30 82.6 34.4 Q80.6 31 77.4 29.5Z"
        fill={HAIR}
      />
      <g stroke="#4B3B31" strokeWidth={1.1} fill="none" strokeLinecap="round">
        <path d="M82.5 17.6 Q90 11.6 99.6 12.6" />
        <path d="M84.4 21.8 Q91.4 16.4 101.6 17.4" opacity={0.8} />
        <path d="M80.6 24.6 Q82 19.6 86.6 16.4" opacity={0.7} />
      </g>
      {look === 1 && (
        // graduation cap with a gold tassel
        <g>
          <path d="M78 25 Q90 19 103 25 L103 29.5 Q90 24 78 29.5Z" fill="#111114" />
          <path d="M68 20 L92 11 L115 18.5 L91 27.5Z" fill="#17171C" />
          <path d="M68 20 L91 27.5 L115 18.5" stroke="#2C2C34" strokeWidth={0.8} fill="none" />
          <path d="M91.5 19 L75 23 L73.5 35" stroke="#E2B33C" strokeWidth={1.3} fill="none" strokeLinecap="round" />
          <rect x={71.6} y={34} width={3.8} height={5.5} rx={1.2} fill="#E2B33C" />
          <circle cx={91.5} cy={19} r={1.4} fill="#E2B33C" />
        </g>
      )}
    </g>
  );
}

export default function Skater({ look = 3, wheel, className = "" }) {
  if (art[look]) {
    return <img src={art[look]} alt="Illustration of Shivam riding a skateboard" className={className} draggable={false} loading="eager" decoding="async" />;
  }
  const L = LOOKS[look];
  const tee = look === 0;
  const gown = look === 1;
  const hoodie = look === 2;

  return (
    <svg viewBox="0 0 160 220" className={className} role="img" aria-label="Illustration of Shivam riding a skateboard">
      <ellipse cx={80} cy={216} rx={58} ry={3.5} fill="#16181d" opacity={0.12} />

      {/* behind the body: backpack or bunched hood */}
      {tee && (
        <g>
          <rect x={54} y={78} width={20} height={42} rx={8} fill="#C2453A" />
          <rect x={56} y={98} width={14} height={14} rx={4} fill="#A8392F" />
        </g>
      )}
      {hoodie && <path d="M66 76 Q62 62 74 60 Q82 64 82 76Z" fill={L.topShade} />}

      {/* back arm */}
      {tee ? (
        <g>
          <path d="M72 82 Q66 88 62 93" stroke={L.topShade} strokeWidth={12} strokeLinecap="round" fill="none" />
          <path d="M62 93 Q52 102 44 110" stroke={SKIN.shade} strokeWidth={8} strokeLinecap="round" fill="none" />
        </g>
      ) : (
        <path d="M72 82 Q56 96 44 110" stroke={L.topShade} strokeWidth={gown ? 14 : 11} strokeLinecap="round" fill="none" />
      )}
      <circle cx={42} cy={112} r={5.2} fill={SKIN.shade} />

      {/* legs */}
      <path d="M76 130 L62 159 L50 182" stroke={L.pantsShade} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M86 130 L104 156 L108 182" stroke={L.pants} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* skateboard */}
      <path d="M30 190 L130 190 Q138 190 144 183" stroke={DECK} strokeWidth={6} strokeLinecap="round" fill="none" />
      <path d="M30 190 Q22 190 16 183" stroke={DECK} strokeWidth={6} strokeLinecap="round" fill="none" />
      <path d="M30 192.6 L130 192.6" stroke={DECK_EDGE} strokeWidth={1.6} />
      <path d="M20 184.6 Q24 188 30 187.6 L130 187.6 Q137 187.8 141.6 182.4" stroke="#22252D" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <rect x={36} y={193} width={14} height={7} rx={1} fill="#9AA0AB" />
      <rect x={110} y={193} width={14} height={7} rx={1} fill="#9AA0AB" />
      <g transform="translate(0 -4)">
        <path d="M38 186 h22 a5 5 0 0 1 5 5 v1 H36 v-2 a4 4 0 0 1 2 -4z" fill="#F6F4EF" />
        <rect x={36} y={191} width={29} height={3} rx={1.5} fill="#C9C4BA" />
        <path d="M100 186 h18 a7 7 0 0 1 7 6 H98 v-2 a4 4 0 0 1 2 -4z" fill="#F6F4EF" />
        <rect x={98} y={191} width={28} height={3} rx={1.5} fill="#C9C4BA" />
        <path d="M44 188.4 L56 188.4 M106 188.4 L116 188.4" stroke={DECK} strokeWidth={1.4} strokeLinecap="round" />
      </g>
      <Wheel cx={43} rotate={wheel} />
      <Wheel cx={117} rotate={wheel} />

      {/* torso */}
      {gown ? (
        <g>
          <path d="M68 72 Q80 66 94 71 Q104 78 104 98 L111 152 Q86 160 59 152 L66 98 Q64 80 68 72Z" fill={L.top} />
          <path d="M81 72 L77 142" stroke="#E2B33C" strokeWidth={5} strokeLinecap="round" />
          <path d="M90 72 L95 142" stroke="#E2B33C" strokeWidth={5} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M70 74 Q79 68 92 72 Q100 76 99 92 L96 132 Q84 137 72 133 L68 98 Q66 80 70 74Z" fill={L.top} />
          <path d="M72 133 Q84 137 96 132 L96 128 Q84 132 72 129Z" fill={L.topShade} />
          <path d="M70 74 Q66 82 68 98 L72 133 L77 134 L74 98 Q72.5 84 75 73Z" fill={L.topShade} opacity={0.7} />
        </g>
      )}
      {tee && (
        <g>
          <path d="M76 74 Q80 92 73 112" stroke="#8E2F27" strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d="M80 72 Q86 77 92 72" stroke={L.topShade} strokeWidth={1.6} fill="none" />
        </g>
      )}
      {hoodie && (
        <g>
          <path d="M74 112 L95 112 L97 126 L72 126Z" fill={L.topShade} />
          <path d="M84 76 L83 90 M89 76 L90 88" stroke="#F6F4EF" strokeWidth={1.2} strokeLinecap="round" />
        </g>
      )}
      {look === 3 && (
        <g>
          <path d="M90 74 L91 130" stroke={L.topShade} strokeWidth={1.2} />
          {[86, 98, 110, 122].map((y) => (
            <circle key={y} cx={92.6} cy={y} r={1.1} fill="#5E78C9" />
          ))}
        </g>
      )}

      {/* neck + collar */}
      <path d="M80 60 L90 60 L91 73 L81 73Z" fill={SKIN.shade} />
      {look === 3 && <path d="M78 71 Q86 76 94 71 L94 75 Q86 80 78 75Z" fill="#2B3A78" />}
      {gown && <path d="M77 71 Q86 78 95 71 L96 75 Q86 82 76 75Z" fill="#26262E" />}
      {hoodie && <path d="M77 72 Q86 79 95 72" stroke={L.topShade} strokeWidth={3.5} fill="none" strokeLinecap="round" />}

      {/* front arm: forward for balance, raised with the degree, or holding the laptop */}
      {gown ? (
        <g>
          <path d="M90 80 Q104 70 110 54" stroke={L.top} strokeWidth={14} strokeLinecap="round" fill="none" />
          <g transform="rotate(-18 113 41.5)">
            <rect x={100} y={38} width={26} height={7} rx={3.5} fill="#F6EFD9" />
            <rect x={111} y={36.6} width={3.4} height={9.8} rx={1} fill="#C2453A" />
          </g>
          <circle cx={111} cy={48} r={5.2} fill={SKIN.base} />
        </g>
      ) : look >= 2 ? (
        <g>
          <path d="M90 80 Q104 96 116 96" stroke={L.top} strokeWidth={11} strokeLinecap="round" fill="none" />
          <Laptop />
          <circle cx={119} cy={97} r={5.2} fill={SKIN.base} />
        </g>
      ) : (
        <g>
          <path d="M90 80 Q98 86 104 89" stroke={L.top} strokeWidth={12} strokeLinecap="round" fill="none" />
          <path d="M104 89 L120 90" stroke={SKIN.base} strokeWidth={8} strokeLinecap="round" fill="none" />
          <circle cx={124} cy={89} r={5.2} fill={SKIN.base} />
        </g>
      )}

      <Head look={look} />
    </svg>
  );
}
