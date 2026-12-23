'use client'

import { useId } from 'react'
import type { DemoId } from '@/lib/exercise-details'

// Demonstrim i skematizuar i lëvizjes (figurë me vija, vizatuar nga FitShqip): pozicioni fillestar,
// pozicioni përfundimtar dhe shigjeta e drejtimit. Kjo NUK është foto ose video; shfaqet vetëm për
// ushtrimet ku modeli përputhet saktë me lëvizjen. Të tjerat shënohen si të paplotësuara.

type Pt = [number, number]
const rad = (d: number) => (d * Math.PI) / 180
const add = (p: Pt, len: number, deg: number): Pt => [p[0] + len * Math.cos(rad(deg)), p[1] - len * Math.sin(rad(deg))]
const mirror = (p: Pt): Pt => [160 - p[0], p[1]]

interface SidePose {
  hip: Pt
  torso: number
  upper: number
  fore: number
  thigh: number
  shank: number
  thigh2?: number // këmba e dytë (p.sh. hap përpara), opsionale
  shank2?: number
  ul?: number // gjatësia e krahut të sipërm (për shkurtim perspektive)
  fl?: number // gjatësia e parakrahut
  hs?: number // këndi i segmentit të dorës (kyçi), p.sh. për wrist curl
}
interface FrontPose {
  elbow: Pt
  hand: Pt
  shrug?: number // ngritja e shpatullave (px), p.sh. për shrug
}
type Prop = { k: 'line'; a: Pt; b: Pt; w?: number; o?: number }
type Load = 'barbell' | 'dumbbell' | 'plate' | 'band' | 'handle' | 'none'

const STAND = { hip: [80, 112] as Pt, torso: 90, thigh: 270, shank: 270 }
const SEATED = { hip: [62, 138] as Pt, torso: 90, thigh: 0, shank: 270 }
const SQUAT_END = { hip: [52.4, 144.7] as Pt, torso: 60, thigh: 350, shank: 255 }

type DemoDef =
  | {
      view: 'side'
      start: SidePose
      end: SidePose
      seat?: boolean
      bench?: boolean
      holdBar?: boolean
      cable?: Pt
      floor?: number
      arrow?: 'hand' | 'hip' | 'shoulder' | 'foot' | 'tip'
      props?: Prop[]
      static?: boolean // pozicion statik: një panel, pa shigjetë
    }
  | {
      view: 'front'
      start: FrontPose
      end: FrontPose
      bar?: boolean
      plates?: boolean
      only?: 'left' // vetëm krahu i majtë punon (ushtrime me një krah)
      liftArrows?: boolean // shigjeta vertikale te shpatullat (shrug)
    }

const DEMOS: Record<DemoId, DemoDef> = {
  press_standing: { view: 'side', start: { ...STAND, upper: 295, fore: 90 }, end: { ...STAND, upper: 88, fore: 90 } },
  press_seated: { view: 'side', seat: true, start: { ...SEATED, upper: 295, fore: 90 }, end: { ...SEATED, upper: 88, fore: 90 } },
  front_raise: { view: 'side', start: { ...STAND, upper: 270, fore: 270 }, end: { ...STAND, upper: 0, fore: 0 } },
  face_pull: { view: 'side', cable: [150, 64], start: { ...STAND, upper: 5, fore: 5 }, end: { ...STAND, upper: 165, fore: 35 } },
  lateral_raise: { view: 'front', start: { elbow: [57, 90], hand: [54, 114] }, end: { elbow: [38, 66], hand: [15, 70] } },
  curl: { view: 'side', start: { ...STAND, upper: 268, fore: 270 }, end: { ...STAND, upper: 268, fore: 75 } },
  pushdown: { view: 'side', cable: [110, 8], start: { ...STAND, upper: 268, fore: 0 }, end: { ...STAND, upper: 268, fore: 270 } },
  bench_press: {
    view: 'side',
    bench: true,
    floor: 175,
    start: { hip: [112, 150], torso: 180, thigh: 20, shank: 270, upper: 90, fore: 90 },
    end: { hip: [112, 150], torso: 180, thigh: 20, shank: 270, upper: 290, fore: 90, ul: 16 },
  },
  squat_arms_forward: { view: 'side', arrow: 'hip', start: { ...STAND, upper: 0, fore: 0 }, end: { ...SQUAT_END, upper: 0, fore: 0 } },
  squat_goblet: { view: 'side', arrow: 'hip', start: { ...STAND, upper: 290, fore: 100 }, end: { ...SQUAT_END, upper: 290, fore: 100 } },
  squat_back: { view: 'side', arrow: 'hip', start: { ...STAND, upper: 225, fore: 55 }, end: { ...SQUAT_END, upper: 225, fore: 55 } },
  row_bent: {
    view: 'side',
    start: { hip: [60, 116], torso: 40, thigh: 288, shank: 255, upper: 270, fore: 270 },
    end: { hip: [60, 116], torso: 40, thigh: 288, shank: 255, upper: 200, fore: 270 },
  },
  rdl: {
    view: 'side',
    start: { ...STAND, upper: 270, fore: 270 },
    end: { hip: [48, 126], torso: 30, thigh: 322, shank: 273, upper: 270, fore: 270 },
  },
  lat_pulldown: {
    view: 'side',
    seat: true,
    cable: [74, 2],
    start: { ...SEATED, upper: 80, fore: 80 },
    end: { ...SEATED, upper: 285, fore: 80 },
  },
  seated_row: {
    view: 'side',
    seat: true,
    floor: 160,
    cable: [172, 152],
    start: { hip: [70, 140], torso: 90, thigh: 0, shank: 340, upper: 0, fore: 0 },
    end: { hip: [70, 140], torso: 90, thigh: 0, shank: 340, upper: 190, fore: 355 },
  },
  pushup: {
    view: 'side',
    arrow: 'shoulder',
    start: { hip: [74.5, 155.5], torso: 22, thigh: 202, shank: 202, upper: 270, fore: 270 },
    end: { hip: [79.7, 177.4], torso: 5, thigh: 185, shank: 185, upper: 200, fore: 340 },
  },
  hang_leg_raise: {
    view: 'side',
    holdBar: true,
    arrow: 'foot',
    start: { hip: [60, 112], torso: 90, thigh: 270, shank: 270, upper: 90, fore: 90 },
    end: { hip: [60, 112], torso: 90, thigh: 10, shank: 10, upper: 90, fore: 90 },
  },
  hang_knee_raise: {
    view: 'side',
    holdBar: true,
    arrow: 'foot',
    start: { hip: [60, 112], torso: 90, thigh: 270, shank: 270, upper: 90, fore: 90 },
    end: { hip: [60, 112], torso: 90, thigh: 15, shank: 280, upper: 90, fore: 90 },
  },
  lunge: {
    view: 'side',
    arrow: 'hip',
    start: { ...STAND, thigh2: 270, shank2: 270, upper: 270, fore: 270 },
    end: { hip: [80, 150], torso: 90, thigh: 0, shank: 270, thigh2: 235, shank2: 190, upper: 270, fore: 270 },
  },
  glute_bridge: {
    view: 'side',
    floor: 156,
    arrow: 'hip',
    start: { hip: [100, 150], torso: 180, thigh: 53.9, shank: 297.6, upper: 0, fore: 0 },
    end: { hip: [100, 128], torso: 205, thigh: 19.5, shank: 276.4, upper: 0, fore: 0 },
  },
  lateral_raise_single: {
    view: 'front',
    only: 'left',
    start: { elbow: [57, 90], hand: [54, 114] },
    end: { elbow: [38, 66], hand: [15, 70] },
  },
  shrug: {
    view: 'front',
    bar: true,
    plates: true,
    liftArrows: true,
    start: { elbow: [58, 90], hand: [60, 114] },
    end: { elbow: [58, 90], hand: [60, 114], shrug: 9 },
  },
  shrug_wide: {
    view: 'front',
    bar: true,
    plates: true,
    liftArrows: true,
    start: { elbow: [54, 90], hand: [48, 114] },
    end: { elbow: [54, 90], hand: [48, 114], shrug: 9 },
  },
  shrug_single: {
    view: 'front',
    only: 'left',
    liftArrows: true,
    start: { elbow: [58, 90], hand: [60, 114] },
    end: { elbow: [58, 90], hand: [60, 114], shrug: 9 },
  },
  wrist_curl: {
    view: 'side',
    floor: 176,
    arrow: 'tip',
    props: [{ k: 'line', a: [38, 142], b: [100, 142], w: 4, o: 0.5 }],
    start: { hip: [62, 138], torso: 50, thigh: 0, shank: 270, upper: 270, fore: 340, hs: 300 },
    end: { hip: [62, 138], torso: 50, thigh: 0, shank: 270, upper: 270, fore: 340, hs: 60 },
  },
  hold_static: {
    view: 'side',
    static: true,
    start: { ...STAND, upper: 270, fore: 270 },
    end: { ...STAND, upper: 270, fore: 270 },
  },
  hold_rack: {
    view: 'side',
    static: true,
    start: { ...STAND, upper: 290, fore: 88 },
    end: { ...STAND, upper: 290, fore: 88 },
  },
  upright_row: { view: 'front', bar: true, start: { elbow: [62, 90], hand: [72, 112] }, end: { elbow: [40, 62], hand: [72, 74] } },
}

function loadOf(equipment: string[]): Load {
  const t = equipment.join(' ').toLowerCase()
  if (t.includes('shufër') || t.includes('smith')) return 'barbell'
  if (t.includes('dumbell') || t.includes('kettlebell')) return 'dumbbell'
  if (t.includes('pllakë')) return 'plate'
  if (t.includes('elastik')) return 'band'
  if (t.includes('kabllo') || t.includes('makinë')) return 'handle'
  if (t.includes('trap bar')) return 'dumbbell'
  return 'none'
}

function sideJoints(p: SidePose) {
  const shoulder = add(p.hip, 48, p.torso)
  const head = add(shoulder, 17, p.torso)
  const elbow = add(shoulder, p.ul ?? 26, p.upper)
  const hand = add(elbow, p.fl ?? 24, p.fore)
  const knee = add(p.hip, 38, p.thigh)
  const ankle = add(knee, 38, p.shank)
  const knee2 = p.thigh2 !== undefined ? add(p.hip, 38, p.thigh2) : undefined
  const ankle2 = knee2 && p.shank2 !== undefined ? add(knee2, 38, p.shank2) : undefined
  const tip = p.hs !== undefined ? add(hand, 10, p.hs) : hand
  return { shoulder, head, elbow, hand, tip, knee, ankle, knee2, ankle2 }
}

function PropsLayer({ items }: { items: Prop[] }) {
  return (
    <>
      {items.map((p, i) => (
        <line
          key={i}
          x1={p.a[0]}
          y1={p.a[1]}
          x2={p.b[0]}
          y2={p.b[1]}
          stroke="currentColor"
          strokeWidth={p.w ?? 3}
          strokeOpacity={p.o ?? 0.45}
          strokeLinecap="round"
        />
      ))}
    </>
  )
}

function Seg({ a, b, w = 5, color = 'currentColor' }: { a: Pt; b: Pt; w?: number; color?: string }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={w} strokeLinecap="round" />
}

function SideLoad({ load, hand }: { load: Load; hand: Pt }) {
  if (load === 'barbell') {
    return (
      <>
        <circle cx={hand[0]} cy={hand[1]} r={8} fill="none" stroke="currentColor" strokeWidth={2.5} />
        <circle cx={hand[0]} cy={hand[1]} r={1.8} fill="currentColor" />
      </>
    )
  }
  if (load === 'plate') return <circle cx={hand[0]} cy={hand[1]} r={9} fill="currentColor" fillOpacity={0.25} stroke="currentColor" strokeWidth={2} />
  if (load === 'dumbbell') return <rect x={hand[0] - 7} y={hand[1] - 3.5} width={14} height={7} rx={2} fill="currentColor" />
  if (load === 'handle') return <circle cx={hand[0]} cy={hand[1]} r={3.5} fill="currentColor" />
  return null
}

function SideFigure({ pose, load, def, ghost }: { pose: SidePose; load: Load; def: Extract<DemoDef, { view: 'side' }>; ghost?: boolean }) {
  const j = sideJoints(pose)
  return (
    <g opacity={ghost ? 0.22 : 1}>
      {def.bench && (
        <>
          <line x1={34} y1={158} x2={126} y2={158} stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeOpacity={0.5} />
          <line x1={42} y1={158} x2={42} y2={def.floor ?? 190} stroke="currentColor" strokeWidth={3} strokeOpacity={0.4} />
          <line x1={118} y1={158} x2={118} y2={def.floor ?? 190} stroke="currentColor" strokeWidth={3} strokeOpacity={0.4} />
        </>
      )}
      {def.seat && (
        <>
          <line x1={38} y1={142} x2={100} y2={142} stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeOpacity={0.5} />
          <line x1={55} y1={142} x2={55} y2={70} stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeOpacity={0.5} />
        </>
      )}
      <Seg a={pose.hip} b={j.knee} w={6} />
      <Seg a={j.knee} b={j.ankle} w={5} />
      <Seg a={j.ankle} b={[j.ankle[0] + 10, j.ankle[1]]} w={4} />
      {j.knee2 && j.ankle2 && (
        <>
          <Seg a={pose.hip} b={j.knee2} w={6} />
          <Seg a={j.knee2} b={j.ankle2} w={5} />
          <Seg a={j.ankle2} b={[j.ankle2[0] + 10, j.ankle2[1]]} w={4} />
        </>
      )}
      {def.holdBar && <circle cx={j.hand[0]} cy={j.hand[1]} r={5} fill="none" stroke="currentColor" strokeWidth={2.5} />}
      <Seg a={pose.hip} b={j.shoulder} w={8} />
      <circle cx={j.head[0]} cy={j.head[1]} r={9} fill="none" stroke="currentColor" strokeWidth={3} />
      <Seg a={j.shoulder} b={j.elbow} color="var(--primary)" w={6} />
      <Seg a={j.elbow} b={j.hand} color="var(--primary)" w={5} />
      {pose.hs !== undefined && <Seg a={j.hand} b={j.tip} color="var(--primary)" w={4} />}
      {def.cable && (
        <line
          x1={j.tip[0]}
          y1={j.tip[1]}
          x2={def.cable[0]}
          y2={def.cable[1]}
          stroke="currentColor"
          strokeWidth={1.5}
          strokeOpacity={0.6}
          strokeDasharray={load === 'band' ? '3 3' : undefined}
        />
      )}
      {load === 'band' && !def.cable && (
        <line x1={j.tip[0]} y1={j.tip[1]} x2={80} y2={(def.floor ?? 190) - 2} stroke="currentColor" strokeWidth={1.5} strokeDasharray="3 3" strokeOpacity={0.7} />
      )}
      <SideLoad load={load} hand={j.tip} />
    </g>
  )
}

const REST_ARM = { elbow: [58, 90] as Pt, hand: [60, 114] as Pt }

function FrontFigure({
  pose,
  load,
  bar,
  plates,
  only,
  ghost,
}: {
  pose: FrontPose
  load: Load
  bar?: boolean
  plates?: boolean
  only?: 'left'
  ghost?: boolean
}) {
  const lift = pose.shrug ?? 0
  const liftR = only === 'left' ? 0 : lift
  const sl: Pt = [62, 64 - lift]
  const sr: Pt = [98, 64 - liftR]
  const eL: Pt = [pose.elbow[0], pose.elbow[1] - lift]
  const hL: Pt = [pose.hand[0], pose.hand[1] - lift]
  // me "only: left" krahu i djathtë qëndron i çlodhur anash trupit
  const srcR = only === 'left' ? REST_ARM : pose
  const er0 = mirror(srcR.elbow)
  const hr0 = mirror(srcR.hand)
  const er: Pt = [er0[0], er0[1] - liftR]
  const hr: Pt = [hr0[0], hr0[1] - liftR]
  const loadR = only !== 'left'
  return (
    <g opacity={ghost ? 0.22 : 1}>
      <Seg a={[72, 112]} b={[72, 150]} w={6} />
      <Seg a={[72, 150]} b={[72, 186]} w={5} />
      <Seg a={[88, 112]} b={[88, 150]} w={6} />
      <Seg a={[88, 150]} b={[88, 186]} w={5} />
      <Seg a={[72, 112]} b={[88, 112]} w={6} />
      <Seg a={[80, 64]} b={[80, 112]} w={10} />
      <Seg a={sl} b={sr} w={7} />
      <circle cx={80} cy={46} r={9} fill="none" stroke="currentColor" strokeWidth={3} />
      <Seg a={sl} b={eL} color="var(--primary)" w={6} />
      <Seg a={eL} b={hL} color="var(--primary)" w={5} />
      <Seg a={sr} b={er} color="var(--primary)" w={6} />
      <Seg a={er} b={hr} color="var(--primary)" w={5} />
      {bar && !only && <line x1={hL[0] - 6} y1={hL[1]} x2={hr[0] + 6} y2={hr[1]} stroke="currentColor" strokeWidth={3} strokeLinecap="round" />}
      {bar && plates && !only && (
        <>
          <rect x={hL[0] - 13} y={hL[1] - 10} width={5} height={20} rx={1} fill="currentColor" />
          <rect x={hr[0] + 8} y={hr[1] - 10} width={5} height={20} rx={1} fill="currentColor" />
        </>
      )}
      {load === 'dumbbell' && (
        <>
          <rect x={hL[0] - 5} y={hL[1] - 3.5} width={10} height={7} rx={2} fill="currentColor" />
          {loadR && <rect x={hr[0] - 5} y={hr[1] - 3.5} width={10} height={7} rx={2} fill="currentColor" />}
        </>
      )}
      {load === 'handle' && (
        <>
          <circle cx={hL[0]} cy={hL[1]} r={3.5} fill="currentColor" />
          {loadR && <circle cx={hr[0]} cy={hr[1]} r={3.5} fill="currentColor" />}
        </>
      )}
      {load === 'band' && (
        <>
          <line x1={hL[0]} y1={hL[1]} x2={80} y2={188} stroke="currentColor" strokeWidth={1.5} strokeDasharray="3 3" strokeOpacity={0.7} />
          {loadR && <line x1={hr[0]} y1={hr[1]} x2={80} y2={188} stroke="currentColor" strokeWidth={1.5} strokeDasharray="3 3" strokeOpacity={0.7} />}
        </>
      )}
    </g>
  )
}

function StraightArrow({ from, to, uid }: { from: Pt; to: Pt; uid: string }) {
  return (
    <line
      x1={from[0]}
      y1={from[1]}
      x2={to[0]}
      y2={to[1]}
      stroke="var(--primary)"
      strokeWidth={2}
      strokeDasharray="4 3"
      markerEnd={`url(#${uid})`}
    />
  )
}

function pick(kind: 'hand' | 'hip' | 'shoulder' | 'foot' | 'tip' | undefined, hip: Pt, j: ReturnType<typeof sideJoints>): Pt {
  if (kind === 'tip') return j.tip
  if (kind === 'hip') return hip
  if (kind === 'shoulder') return j.shoulder
  if (kind === 'foot') return j.ankle
  return j.hand
}

function Arrow({ from, to, uid }: { from: Pt; to: Pt; uid: string }) {
  const mx = (from[0] + to[0]) / 2
  const my = (from[1] + to[1]) / 2
  const dx = to[0] - from[0]
  const dy = to[1] - from[1]
  const len = Math.hypot(dx, dy) || 1
  const cx = mx + (dy / len) * 16
  const cy = my - (dx / len) * 16
  return (
    <path
      d={`M${from[0].toFixed(1)} ${from[1].toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${to[0].toFixed(1)} ${to[1].toFixed(1)}`}
      fill="none"
      stroke="var(--primary)"
      strokeWidth={2}
      strokeDasharray="4 3"
      markerEnd={`url(#${uid})`}
    />
  )
}

export function MovementFigure({ demo, equipment }: { demo: DemoId; equipment: string[] }) {
  const uid = `arrow-${useId().replace(/:/g, '')}`
  const def = DEMOS[demo]
  const load = loadOf(equipment)

  const Defs = (
    <defs>
      <marker id={uid} markerWidth={8} markerHeight={8} refX={6} refY={4} orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" fill="var(--primary)" />
      </marker>
    </defs>
  )

  const panel = (kind: 'start' | 'end') => {
    if (def.view === 'side') {
      const startJ = sideJoints(def.start)
      const endJ = sideJoints(def.end)
      return (
        <svg viewBox="0 0 160 200" className="h-auto w-full" role="img" aria-label={kind === 'start' ? 'Pozicioni fillestar' : 'Pozicioni përfundimtar'}>
          {Defs}
          <line x1={10} y1={def.floor ?? 190} x2={150} y2={def.floor ?? 190} stroke="currentColor" strokeOpacity={0.3} strokeWidth={1.5} />
          {def.props && <PropsLayer items={def.props} />}
          {kind === 'end' && <SideFigure pose={def.start} load={load} def={def} ghost />}
          <SideFigure pose={kind === 'start' ? def.start : def.end} load={load} def={def} />
          {kind === 'end' && (
            <Arrow
              from={pick(def.arrow, def.start.hip, startJ)}
              to={pick(def.arrow, def.end.hip, endJ)}
              uid={uid}
            />
          )}
        </svg>
      )
    }
    return (
      <svg viewBox="0 0 160 200" className="h-auto w-full" role="img" aria-label={kind === 'start' ? 'Pozicioni fillestar' : 'Pozicioni përfundimtar'}>
        {Defs}
        <line x1={10} y1={190} x2={150} y2={190} stroke="currentColor" strokeOpacity={0.3} strokeWidth={1.5} />
        {kind === 'end' && <FrontFigure pose={def.start} load={load} bar={def.bar} plates={def.plates} only={def.only} ghost />}
        <FrontFigure pose={kind === 'start' ? def.start : def.end} load={load} bar={def.bar} plates={def.plates} only={def.only} />
        {kind === 'end' && def.liftArrows && (
          <>
            <StraightArrow from={[46, 74]} to={[46, 52]} uid={uid} />
            {!def.only && <StraightArrow from={[114, 74]} to={[114, 52]} uid={uid} />}
          </>
        )}
        {kind === 'end' && !def.liftArrows && (
          <>
            <Arrow from={def.start.hand} to={def.end.hand} uid={uid} />
            {!def.only && <Arrow from={mirror(def.start.hand)} to={mirror(def.end.hand)} uid={uid} />}
          </>
        )}
      </svg>
    )
  }

  if (def.view === 'side' && def.static) {
    return (
      <div className="flex flex-col gap-2 text-foreground">
        <figure className="mx-auto flex w-full max-w-[220px] flex-col items-center gap-1 rounded-xl border border-border bg-background p-2">
          <span className="self-start rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
            Statik
          </span>
          {panel('start')}
          <figcaption className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Pozicioni statik
          </figcaption>
        </figure>
        <p className="text-center text-[11px] text-muted-foreground text-pretty">
          Pozicion statik: mbaje pa lëvizur. Këtu nuk ka lëvizje dinamike.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2 text-foreground">
      <div className="grid grid-cols-2 gap-3">
        {(['start', 'end'] as const).map((k) => (
          <figure key={k} className="flex flex-col items-center gap-1 rounded-xl border border-border bg-background p-2">
            {panel(k)}
            <figcaption className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {k === 'start' ? 'Fillimi' : 'Fundi'}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="text-center text-[11px] text-muted-foreground text-pretty">
        Skemë e thjeshtuar: krahu që lëviz është me të kuqe, shigjeta tregon drejtimin.
      </p>
    </div>
  )
}
