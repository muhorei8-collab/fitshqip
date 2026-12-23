// Tipet, etiketat dhe parazgjedhjet e faqes "Si bëhet". Të dhënat për secilin ushtrim ndodhen te
// lib/exercise-details-*.ts (një skedar për grup muskulor) dhe bashkohen te lib/exercise-details.ts.

export type MuscleId =
  | 'delt_front'
  | 'delt_side'
  | 'delt_rear'
  | 'traps_upper'
  | 'traps_mid_lower'
  | 'rhomboids'
  | 'rotator_cuff'
  | 'chest'
  | 'chest_upper'
  | 'chest_lower'
  | 'biceps'
  | 'brachialis'
  | 'triceps'
  | 'forearms'
  | 'core'
  | 'obliques'
  | 'serratus'
  | 'lats'
  | 'lower_back'
  | 'glutes'
  | 'abductors'
  | 'hip_flexors'
  | 'adductors'
  | 'quads'
  | 'hamstrings'
  | 'calves'

export type DemoId =
  | 'press_standing'
  | 'press_seated'
  | 'lateral_raise'
  | 'front_raise'
  | 'upright_row'
  | 'face_pull'
  | 'curl'
  | 'pushdown'
  | 'bench_press'
  | 'squat_arms_forward'
  | 'squat_goblet'
  | 'squat_back'
  | 'row_bent'
  | 'rdl'
  | 'lat_pulldown'
  | 'seated_row'
  | 'pushup'
  | 'hang_leg_raise'
  | 'hang_knee_raise'
  | 'lunge'
  | 'glute_bridge'
  | 'lateral_raise_single'
  | 'shrug'
  | 'shrug_single'
  | 'shrug_wide'
  | 'wrist_curl'
  | 'hold_static'
  | 'hold_rack'

export type PatternId =
  | 'press'
  | 'lateral'
  | 'front'
  | 'rear'
  | 'facepull'
  | 'upright'
  | 'rotation'
  | 'carry'
  | 'bodyweight'
  | 'olympic'
  | 'bench'
  | 'fly'
  | 'pushup'
  | 'row'
  | 'pulldown'
  | 'hinge'
  | 'squat'
  | 'lunge'
  | 'legiso'
  | 'curl'
  | 'pushdown'
  | 'extension'
  | 'dip'
  | 'core'
  | 'plank'
  | 'cardio'
  | 'jump'
  | 'shrug'
  | 'grip'

export const MUSCLE_LABELS: Record<MuscleId, string> = {
  delt_front: 'Deltoidi anterior',
  delt_side: 'Deltoidi lateral',
  delt_rear: 'Deltoidi posterior',
  traps_upper: 'Trapezi i sipërm',
  traps_mid_lower: 'Trapezi i mesëm dhe i poshtëm',
  rhomboids: 'Rombojdet (shpina e mesme)',
  rotator_cuff: 'Rrotatorët e shpatullës',
  chest: 'Gjoksi',
  chest_upper: 'Gjoksi i sipërm',
  chest_lower: 'Gjoksi i poshtëm',
  biceps: 'Biceps',
  brachialis: 'Brachialis (nën biceps)',
  triceps: 'Triceps',
  forearms: 'Parakrahu',
  core: 'Bërthama (barku)',
  obliques: 'Oblikët (anash barkut)',
  serratus: 'Serratus',
  lats: 'Latissimus (krahu i gjerë)',
  lower_back: 'Shpina e poshtme',
  glutes: 'Gluteus',
  abductors: 'Gluteus i mesëm (abduktorët)',
  hip_flexors: 'Fleksorët e ijes',
  adductors: 'Kofshët e brendshme',
  quads: 'Kuadriceps',
  hamstrings: 'Hamstring',
  calves: 'Pulpat',
}

export interface ExerciseDetail {
  sq: string // emri në shqip
  pattern: PatternId
  demo?: DemoId // modeli i demonstrimit të lëvizjes (nëse ka)
  equipment: string[]
  primary: MuscleId[]
  secondary: MuscleId[]
  deltoid?: 'anterior' | 'lateral' | 'posterior'
  start: string
  steps: string[]
  breathing?: string
  mistakes?: string[]
  tips?: string[]
}

export interface PatternDefaults {
  breathing: string
  mistakes: string[]
  tips: string[]
}

const CALM = 'Frymëmarrje e qetë dhe e vazhdueshme. Mos e mbaj frymën gjatë lëvizjes.'
const PUSH = 'Thith para se të nisësh, nxirr gjatë përpjekjes (forcës) dhe thith ndërsa kthehesh ngadalë.'
const PULL = 'Thith para se të nisësh, nxirr ndërsa tërheq dhe thith ndërsa lëshon ngadalë.'
const HEAVY = 'Thith thellë dhe shtrëngo barkun para se të nisësh, nxirr kur kalon pjesën më të vështirë dhe thith përsëri në fillim të çdo përsëritjeje.'

export const PATTERNS: Record<PatternId, PatternDefaults> = {
  press: {
    breathing: PUSH,
    mistakes: ['Përkulja e shpinës së poshtme prapa gjatë shtyrjes', 'Përplasja e peshave në krye ose ulja pa kontroll', 'Peshë shumë e rëndë që e prish teknikën'],
    tips: ['Shtrëngo barkun dhe gluteus-in për stabilitet', 'Mbaj parakrahët afër vertikales', 'Zgjidh peshë që e kontrollon gjatë gjithë lëvizjes'],
  },
  lateral: {
    breathing: PUSH,
    mistakes: ['Ngritja me impuls dhe lëkundje të trupit', 'Ngritja e supeve drejt veshëve', 'Ngritja shumë mbi nivelin e supeve me peshë të rëndë'],
    tips: ['Përdor peshë të lehtë dhe kontrollo uljen', 'Udhëhiq lëvizjen me bërrylat, jo me duart', 'Mbaj bërrylat pak të përkulur'],
  },
  front: {
    breathing: PUSH,
    mistakes: ['Lëkundja e trupit për ta ngritur peshën', 'Ngritja mbi nivelin e supeve', 'Peshë shumë e rëndë me bërryla të mbyllur plotësisht'],
    tips: ['Mbaj barkun të shtrënguar dhe shpinën të drejtë', 'Ule ngadalë, më ngadalë se sa e ngre', 'Mos e ngre mbi nivelin e supit'],
  },
  rear: {
    breathing: PUSH,
    mistakes: ['Rrumbullakosja e shpinës', 'Tërheqja me shpinën në vend të shpatullës së pasme', 'Impuls dhe peshë shumë e rëndë'],
    tips: ['Mbaj gjoksin dhe shpinën të drejtë', 'Shtrëngo shpatullat pa i ngritur drejt veshëve', 'Peshë e lehtë dhe përsëritje të kontrolluara'],
  },
  facepull: {
    breathing: PUSH,
    mistakes: ['Tërheqja me shpinë të kërrusur ose duke u mbështetur prapa', 'Bërryla poshtë nivelit të duarve', 'Peshë shumë e rëndë'],
    tips: ['Bërrylat të mbeten më lart se duart', 'Shtrëngo shpatullat prapa në fund', 'Lëvizje e ngadaltë dhe e kontrolluar'],
  },
  upright: {
    breathing: PUSH,
    mistakes: ['Ngritja e bërrylave shumë mbi nivelin e supeve', 'Peshë shumë e rëndë që ngre supet drejt veshëve', 'Lëkundja e trupit për ta ndihmuar peshën'],
    tips: ['Ngrije peshën afër trupit', 'Ndalo kur bërrylat arrijnë nivelin e supeve', 'Nëse ndjen dhimbje te shpatulla, zgjidh një ushtrim tjetër'],
  },
  rotation: {
    breathing: CALM,
    mistakes: ['Peshë shumë e rëndë', 'Largimi i bërrylit nga trupi', 'Lëvizje të shpejta'],
    tips: ['Përdor peshë shumë të lehtë', 'Vendos një peshqir mes bërrylit dhe ijes për ta mbajtur afër', 'Lëvizje e ngadaltë dhe e kontrolluar'],
  },
  carry: {
    breathing: CALM,
    mistakes: ['Animi i trupit ose përkulja e shpinës', 'Lëvizje shumë të shpejta ose pa kontroll', 'Peshë shumë e rëndë'],
    tips: ['Shtrëngo barkun dhe mbaj shpinën të drejtë', 'Fillo me peshë të lehtë', 'Mbaj shpatullat larg veshëve'],
  },
  bodyweight: {
    breathing: PUSH,
    mistakes: ['Përkulja e shpinës së poshtme', 'Lëvizje shumë të shpejta ose të pakontrolluara', 'Fillimi pa mjaftueshëm forcë në shpatulla dhe kyçe'],
    tips: ['Mbaj barkun të shtrënguar', 'Fillo me version më të lehtë nëse nuk e kontrollon lëvizjen', 'Ngroh kyçet e dorës para se të nisësh'],
  },
  olympic: {
    breathing: 'Thith para ngritjes, mbaje pak frymën për stabilitet gjatë fazës së shpejtë dhe nxirr kur peshën e ke të stabilizuar.',
    mistakes: ['Ngritja me krahë në vend që të punojnë ijet', 'Përkulja e shpinës gjatë ngritjes nga dyshemeja', 'Peshë shumë e rëndë para se teknika të jetë e rregullt'],
    tips: ['Fillo me peshë të lehtë dhe mëso lëvizjen', 'Mbaje peshën afër trupit', 'Mundësisht mësoje me një trajner'],
  },
  bench: {
    breathing: PUSH,
    mistakes: ['Ngritja e vithve nga stoli ose harku i tepruar i shpinës', 'Bërryla shumë të hapur (90° nga trupi)', 'Përplasja e peshës në gjoks ose mos-kontrolli i uljes'],
    tips: ['Shtrëngo shpatullat prapa dhe poshtë para se të nisësh', 'Këmbët të ngulura në dysheme', 'Përdor ndihmës kur punon me peshë të rëndë'],
  },
  fly: {
    breathing: PUSH,
    mistakes: ['Peshë shumë e rëndë që e kthen lëvizjen në shtyrje', 'Bërryla të mbyllur ose shumë të përkulur', 'Ulja shumë e thellë që ngarkon shpatullën'],
    tips: ['Mbaj të njëjtin kënd të vogël në bërryla', 'Shtrëngo gjoksin në fund, jo duart', 'Lëvizje e ngadaltë dhe e kontrolluar'],
  },
  pushup: {
    breathing: PUSH,
    mistakes: ['Ngritja e ijeve ose rënia e shpinës së poshtme', 'Bërryla shumë të hapura anash', 'Lëvizje e pjesshme, pa ulur gjoksin mjaftueshëm'],
    tips: ['Mbaj trupin në vijë të drejtë nga koka te këmbët', 'Shtrëngo barkun dhe gluteus-in', 'Zgjidh një version më të lehtë nëse nuk mban teknikën'],
  },
  row: {
    breathing: PULL,
    mistakes: ['Rrumbullakosja e shpinës', 'Tërheqja me krahë dhe impuls në vend të shpinës', 'Ngritja e supeve drejt veshëve'],
    tips: ['Fillo lëvizjen duke afruar shpatullat', 'Mbaj shpinën neutrale dhe barkun të shtrënguar', 'Ndalo një sekondë kur peshën e ke afër trupit'],
  },
  pulldown: {
    breathing: PULL,
    mistakes: ['Përdorimi i impulsit ose mbështetja shumë prapa', 'Tërheqja e shufrës pas kokës', 'Ngritja e supeve drejt veshëve'],
    tips: ['Fillo duke ulur shpatullat', 'Çoji bërrylat drejt ijeve', 'Lëshoje peshën ngadalë deri në shtrirje të plotë'],
  },
  hinge: {
    breathing: HEAVY,
    mistakes: ['Rrumbullakosja e shpinës gjatë ngritjes', 'Shtrirja e gjunjëve para ijeve (ngritje me shpinë)', 'Shufra larg trupit'],
    tips: ['Shtyji ijet prapa dhe mbaji shpinën neutrale', 'Mbaje peshën afër këmbëve', 'Fillo me peshë të lehtë dhe mëso teknikën'],
  },
  squat: {
    breathing: HEAVY,
    mistakes: ['Gjunjët që bien brenda', 'Thembrat që ngrihen nga dyshemeja', 'Rrumbullakosja e shpinës ose animi i tepruar përpara'],
    tips: ['Gjunjët në drejtim të gishtave', 'Mbaj gjoksin lart dhe shtrëngo barkun', 'Ule në thellësi që e kontrollon'],
  },
  lunge: {
    breathing: PUSH,
    mistakes: ['Gjuri që bie brenda ose shtrihet shumë përpara gishtave', 'Hap shumë i shkurtër ose shumë i gjatë', 'Anim i tepruar i trupit'],
    tips: ['Mbaj trupin drejt dhe barkun të shtrënguar', 'Shtyje me thembrën e këmbës së përparme', 'Kontrollo uljen, mos përplas gjurin'],
  },
  legiso: {
    breathing: PUSH,
    mistakes: ['Impuls dhe lëvizje e shpejtë', 'Lëvizje e pjesshme', 'Peshë shumë e rëndë që prish teknikën'],
    tips: ['Lëvizje e plotë dhe e kontrolluar', 'Ndalo një sekondë në pikën më të shtrënguar', 'Mos e mbyll gjurin me forcë në fund'],
  },
  curl: {
    breathing: PULL,
    mistakes: ['Lëkundja e trupit për ta ngritur peshën', 'Bërryla që lëvizin përpara', 'Ulja e shpejtë ose e pjesshme'],
    tips: ['Mbaj bërrylat pranë trupit', 'Shtrëngo muskulin në krye', 'Ule peshën ngadalë deri te shtrirja'],
  },
  pushdown: {
    breathing: PUSH,
    mistakes: ['Bërryla që largohen nga trupi', 'Përdorimi i shpatullave dhe i peshës së trupit', 'Lëvizje e pjesshme në fund'],
    tips: ['Mbaj bërrylat fiks te trupi', 'Drejto krahët plotësisht në fund', 'Ktheje ngadalë deri në 90°'],
  },
  extension: {
    breathing: PUSH,
    mistakes: ['Bërryla që hapen anash', 'Peshë shumë e rëndë që ngarkon kyçet', 'Lëvizje me shpatullat në vend të bërrylave'],
    tips: ['Mbaj bërrylat në të njëjtin plan', 'Ule me kontroll deri te shtrirja', 'Zgjidh peshë që e kontrollon'],
  },
  dip: {
    breathing: PUSH,
    mistakes: ['Ulja shumë e thellë që ngarkon shpatullat', 'Lëkundja e trupit', 'Shpatulla që ngrihen drejt veshëve'],
    tips: ['Ule trupin deri te 90° në bërryla', 'Mbaj shpatullat poshtë dhe larg veshëve', 'Mos u lëkund me këmbët'],
  },
  core: {
    breathing: 'Nxirr ndërsa e shtrëngon barkun (në pjesën e vështirë) dhe thith ndërsa kthehesh ngadalë.',
    mistakes: ['Tërheqja e qafës me duar', 'Përdorimi i impulsit', 'Rënia e shpinës së poshtme'],
    tips: ['Fokusohu te shtrëngimi i barkut, jo te numri', 'Lëvizje e ngadaltë dhe e kontrolluar', 'Mbaj shpinën e poshtme të mbështetur'],
  },
  plank: {
    breathing: CALM,
    mistakes: ['Rënia e ijeve ose ngritja e tyre shumë lart', 'Mbajtja e frymës', 'Shikimi përpara që ngarkon qafën'],
    tips: ['Trupi në vijë të drejtë', 'Shtrëngo barkun dhe gluteus-in', 'Fillo me kohë të shkurtër dhe rrit gradualisht'],
  },
  cardio: {
    breathing: 'Frymëmarrje ritmike (thith 2 hapa, nxirr 2 hapa). Mos e mbaj frymën dhe ndalo nëse ke marramendje.',
    mistakes: ['Nisja shumë shpejt dhe lodhja herët', 'Mungesa e ngrohjes dhe ftohjes', 'Teknikë e dobët kur lodhesh'],
    tips: ['Ngroh 5 minuta para se të nisësh', 'Rrit intensitetin gradualisht', 'Pi ujë dhe dëgjo trupin'],
  },
  jump: {
    breathing: 'Nxirr gjatë kërcimit dhe thith në fazën e uljes, ritëm natyral.',
    mistakes: ['Ulja me këmbë të ngurta', 'Gjunjët që bien brenda gjatë uljes', 'Vazhdimi kur je i lodhur dhe teknika prishet'],
    tips: ['Ulu butë, gjunjë të përkulur', 'Ngroh mirë kyçet e këmbës', 'Ndalo kur teknika prishet'],
  },
  shrug: {
    breathing: PUSH,
    mistakes: ['Rrotullimi i supeve në vend të ngritjes vertikale', 'Përkulja e bërrylave për ta ngritur peshën', 'Peshë shumë e rëndë me lëvizje të shkurtër'],
    tips: ['Ngri supet drejt veshëve, jo prapa', 'Mbaj krahët të shtrirë dhe qafën neutrale', 'Ndalo një sekondë në krye'],
  },
  grip: {
    breathing: CALM,
    mistakes: ['Peshë shumë e rëndë që ngarkon kyçin', 'Lëvizje e shpejtë dhe me impuls', 'Mungesa e pushimit mes serive'],
    tips: ['Fillo me peshë të lehtë', 'Lëvizje e plotë dhe e ngadaltë', 'Mos e stërvit kapjen çdo ditë pa pushim'],
  },
}

// Njoftim i përgjithshëm sigurie për çdo ushtrim.
export const GENERAL_SAFETY =
  'Udhëzimet janë të përgjithshme. Nëse ndjen dhimbje (jo lodhje muskulore), ndalo dhe konsultohu me një trajner ose specialist.'

export type Opts = {
  demo?: DemoId
  deltoid?: ExerciseDetail['deltoid']
  mistakes?: string[]
  tips?: string[]
  breathing?: string
}

export const D = (
  pattern: PatternId,
  sq: string,
  equipment: string[],
  primary: MuscleId[],
  secondary: MuscleId[],
  start: string,
  steps: string[],
  opts: Opts = {},
): ExerciseDetail => ({ pattern, sq, equipment, primary, secondary, start, steps, ...opts })

// Shkurtesa pajisjesh për skedarët e të dhënave.
export const SH = 'Shufër'
export const EZ = 'Shufër EZ'
export const DB = 'Dumbell'
export const KB = 'Kettlebell'
export const CB = 'Kabllo'
export const MC = 'Makinë'
export const BW = 'Pesha e trupit'
export const EB = 'Elastik'
export const BN = 'Stol'
export const PL = 'Pllakë'
export const SM = 'Smith machine'
