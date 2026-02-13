'use client';

import { motion } from 'motion/react';

/* ── colour palette ─────────────────────────────────────── */
const TULIP_COLORS = [
  { petal: '#ec4899', petalDark: '#be185d' }, // pink
  { petal: '#f43f5e', petalDark: '#be123c' }, // rose
  { petal: '#fb7185', petalDark: '#e11d48' }, // light pink
  { petal: '#f472b6', petalDark: '#db2777' }, // hot pink
  { petal: '#fda4af', petalDark: '#f43f5e' }, // blush
  { petal: '#ff6b81', petalDark: '#c0392b' }, // coral
  { petal: '#e84393', petalDark: '#a3005c' }, // magenta
];

const STEM = '#22c55e';
const STEM_DARK = '#16a34a';

/* ── bouquet layout (angle in degrees, 0 = straight up) ── */
interface FlowerDef {
  angle: number;
  len: number;
  delay: number;
  colorIdx: number;
  scale: number;
}

const FLOWERS: FlowerDef[] = [
  // back row — longer stems, wider spread
  { angle: -28, len: 155, delay: 0.4, colorIdx: 1, scale: 0.85 },
  { angle: -14, len: 165, delay: 0.2, colorIdx: 3, scale: 0.9 },
  { angle: 0, len: 175, delay: 0.0, colorIdx: 0, scale: 1.0 },
  { angle: 14, len: 165, delay: 0.3, colorIdx: 4, scale: 0.9 },
  { angle: 28, len: 155, delay: 0.5, colorIdx: 2, scale: 0.85 },
  // front row — shorter stems, tighter
  { angle: -20, len: 130, delay: 0.6, colorIdx: 5, scale: 0.8 },
  { angle: -7, len: 140, delay: 0.35, colorIdx: 6, scale: 0.85 },
  { angle: 7, len: 140, delay: 0.15, colorIdx: 0, scale: 0.85 },
  { angle: 20, len: 130, delay: 0.55, colorIdx: 3, scale: 0.8 },
];

/* ── tulip flower head (drawn at origin) ─────────────────── */
function TulipHead({
  color,
  scale: s,
  delay,
}: {
  color: (typeof TULIP_COLORS)[number];
  scale: number;
  delay: number;
}) {
  return (
    <g>
      {/* centre petal */}
      <motion.ellipse
        cx={0}
        cy={-16 * s}
        rx={9 * s}
        ry={18 * s}
        fill={color.petal}
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ delay: delay + 0.5, duration: 0.6, ease: 'easeOut' }}
        style={{ transformOrigin: `0px ${2 * s}px` }}
      />
      {/* left petal */}
      <motion.ellipse
        cx={-7 * s}
        cy={-14 * s}
        rx={8 * s}
        ry={15 * s}
        fill={color.petalDark}
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 0.9 }}
        transition={{ delay: delay + 0.6, duration: 0.6, ease: 'easeOut' }}
        style={{ transformOrigin: `${-7 * s}px ${2 * s}px` }}
      />
      {/* right petal */}
      <motion.ellipse
        cx={7 * s}
        cy={-14 * s}
        rx={8 * s}
        ry={15 * s}
        fill={color.petalDark}
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 0.9 }}
        transition={{ delay: delay + 0.7, duration: 0.6, ease: 'easeOut' }}
        style={{ transformOrigin: `${7 * s}px ${2 * s}px` }}
      />
      {/* highlight */}
      <motion.ellipse
        cx={0}
        cy={-22 * s}
        rx={4 * s}
        ry={9 * s}
        fill='white'
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 0.18 }}
        transition={{ delay: delay + 0.8, duration: 0.5 }}
        style={{ transformOrigin: `0px ${-10 * s}px` }}
      />
    </g>
  );
}

/* ── single flower: stem + leaves + head ──────────────── */
function BouquetFlower({ f }: { f: FlowerDef }) {
  const rad = (f.angle * Math.PI) / 180;
  const tx = Math.sin(rad) * f.len;
  const ty = -Math.cos(rad) * f.len;

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: f.delay, duration: 0.3 }}
    >
      {/* curved stem */}
      <motion.path
        d={`M0,0 Q${tx * 0.4},${ty * 0.5} ${tx},${ty}`}
        stroke={STEM}
        strokeWidth={2.8}
        strokeLinecap='round'
        fill='none'
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: f.delay + 0.1, duration: 0.8, ease: 'easeOut' }}
      />

      {/* small leaf */}
      <motion.ellipse
        cx={tx * 0.35 + (f.angle > 0 ? -6 : 6)}
        cy={ty * 0.45}
        rx={4}
        ry={9}
        fill={STEM_DARK}
        transform={`rotate(${f.angle * 0.6} ${tx * 0.35} ${ty * 0.45})`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.8 }}
        transition={{ delay: f.delay + 0.7, duration: 0.4 }}
      />

      {/* flower head */}
      <g transform={`translate(${tx}, ${ty})`}>
        <TulipHead
          color={TULIP_COLORS[f.colorIdx]}
          scale={f.scale}
          delay={f.delay}
        />
      </g>
    </motion.g>
  );
}

/* ── wrapping paper + ribbon bow ──────────────────────── */
function WrapAndRibbon({ delay }: { delay: number }) {
  return (
    <g>
      {/* wrapping paper — trapezoid */}
      <motion.path
        d='M-45,0 L-28,-65 L28,-65 L45,0 Z'
        fill='#fce4ec'
        stroke='#f8bbd0'
        strokeWidth={1.5}
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ delay, duration: 0.6, ease: 'easeOut' }}
        style={{ transformOrigin: '0px 0px' }}
      />
      {/* fold lines */}
      <motion.path
        d='M-20,-60 L-35,0'
        stroke='#f8bbd0'
        strokeWidth={1}
        opacity={0.5}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: delay + 0.3, duration: 0.4 }}
      />
      <motion.path
        d='M20,-60 L35,0'
        stroke='#f8bbd0'
        strokeWidth={1}
        opacity={0.5}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: delay + 0.3, duration: 0.4 }}
      />

      {/* ribbon band */}
      <motion.rect
        x={-32}
        y={-40}
        width={64}
        height={10}
        rx={3}
        fill='#e91e63'
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: delay + 0.5, duration: 0.4 }}
        style={{ transformOrigin: '0px -35px' }}
      />

      {/* bow — left loop */}
      <motion.ellipse
        cx={-18}
        cy={-42}
        rx={12}
        ry={8}
        fill='#e91e63'
        transform='rotate(-20 -18 -42)'
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: delay + 0.7, duration: 0.4, ease: 'backOut' }}
        style={{ transformOrigin: '-6px -38px' }}
      />
      {/* bow — right loop */}
      <motion.ellipse
        cx={18}
        cy={-42}
        rx={12}
        ry={8}
        fill='#e91e63'
        transform='rotate(20 18 -42)'
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: delay + 0.75, duration: 0.4, ease: 'backOut' }}
        style={{ transformOrigin: '6px -38px' }}
      />
      {/* bow centre knot */}
      <motion.circle
        cx={0}
        cy={-38}
        r={4}
        fill='#c2185b'
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay + 0.85, duration: 0.3, ease: 'backOut' }}
      />

      {/* ribbon tails */}
      <motion.path
        d='M-4,-34 C-10,-20 -16,-18 -14,-8'
        stroke='#e91e63'
        strokeWidth={2.5}
        fill='none'
        strokeLinecap='round'
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: delay + 0.9, duration: 0.4 }}
      />
      <motion.path
        d='M4,-34 C10,-20 16,-18 14,-8'
        stroke='#e91e63'
        strokeWidth={2.5}
        fill='none'
        strokeLinecap='round'
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: delay + 0.9, duration: 0.4 }}
      />
    </g>
  );
}

/* ── main bouquet ─────────────────────────────────────── */
export default function TulipAnimation() {
  return (
    <motion.div
      className='pointer-events-none relative z-10 flex items-center justify-center'
      animate={{ y: [0, -6, 0] }}
      transition={{
        delay: 2.5,
        duration: 3.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <motion.svg
        width={280}
        height={320}
        viewBox='-140 -240 280 320'
        fill='none'
        className='drop-shadow-lg'
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* flowers behind wrap */}
        {FLOWERS.map((f, i) => (
          <BouquetFlower key={i} f={f} />
        ))}

        {/* wrapping paper + ribbon on top of stems */}
        <WrapAndRibbon delay={0.9} />
      </motion.svg>
    </motion.div>
  );
}
