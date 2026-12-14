export type MakoTheme = 'classic' | 'mako' | 'crimson' | 'amethyst' | 'midnight' | 'gold';

export type AvatarMood = 'neutral' | 'happy' | 'worried' | 'determined' | 'critical';

export interface PendingConsequence {
  sceneId: string;
  sceneTitle: string;
  sceneLocation: string;
  sceneDay: number;
  choiceLabel: string;
  outcomeText: string;
  effects?: Partial<WorldStats>;
  addedItem?: ItemId;
  removedItem?: ItemId;
  nextSceneId: string;
  endingId: string | null;
  mood: AvatarMood;
}

export interface WorldStats {
  /** Saúde Pública (0-100): controle de surtos, vacinas, hospitais. */
  saude: number;
  /** Infraestrutura (0-100): bancos, transporte, energia, telecomunicações. */
  infra: number;
  /** Lucidez Social (0-100): coesão comunitária vs. pânico e fanatismo nostálgico. */
  lucidez: number;
  /** Estabilidade do Cronos-97 (0-100): carga e integridade da Máquina de Rollback. */
  maquina: number;
}

export type ItemId =
  | 'cartao_telefonico'
  | 'notas_real'
  | 'guia_ruas'
  | 'bipe_pager'
  | 'fita_k7'
  | 'disquete_patch'
  | 'caderno_medico'
  | 'modem_56k'
  | 'chave_nucleo';

export interface InventoryItem {
  id: ItemId;
  name: string;
  description: string;
  era: '1997' | '2026→1997';
}

export interface PartyMember {
  id: 'helena' | 'caio' | 'vitor' | 'mariana';
  name: string;
  role: string;
  stance: string;
  level: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  affinity: number; // 0-100
}

export interface JournalEntry {
  day: number;
  sceneTitle: string;
  choiceText: string;
  outcome: string;
}

export interface GameState {
  started: boolean;
  sceneId: string;
  day: number;
  act: string;
  location: string;
  stats: WorldStats;
  inventory: ItemId[];
  flags: Record<string, boolean>;
  lastOutcome: string | null;
  lastDeltas: Partial<WorldStats> | null;
  journal: JournalEntry[];
  endingId: string | null;
  pendingConsequence?: PendingConsequence | null;
}

export interface Choice {
  id: string;
  label: string;
  hint?: string;
  costLabel?: string;
  requiresItem?: ItemId;
  requiresFlag?: string;
  requiresStat?: { stat: keyof WorldStats; min: number };
  effects?: Partial<WorldStats>;
  addItem?: ItemId;
  removeItem?: ItemId;
  setFlags?: Record<string, boolean>;
  outcomeText: string;
  nextSceneId: string;
  endingId?: string;
  sound?: 'confirm' | 'cancel' | 'save' | 'error';
}

export interface Scene {
  id: string;
  act: string;
  day: number;
  location: string;
  title: string;
  speaker: string;
  paragraphs: string[];
  alert?: {
    variant: 'default' | 'warning' | 'destructive';
    title: string;
    description: string;
  };
  choices: Choice[];
}

export interface Ending {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  tone: 'cyan' | 'yellow' | 'destructive' | 'default';
  paragraphs: string[];
  epilogue: string;
}
