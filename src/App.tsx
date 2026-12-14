import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Banner,
  Button,
  CharacterCard,
  Chart,
  Command,
  CommandItem,
  Counter,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  Gauge,
  Separator,
  StatTable,
  Switch,
  Toaster,
  Window,
  createToaster,
  useSound,
} from '@bruceblay/materia-ui';
import { ENDINGS, INITIAL_STATE, ITEMS, SCENES, getPartyStatus } from './game/story';
import type { Choice, GameState, MakoTheme, WorldStats } from './game/types';

const SAVE_KEY = 'rollback_game_save_v1';
const THEME_KEY = 'rollback_mako_theme_v1';

const toaster = createToaster();

const THEME_OPTIONS: ReadonlyArray<{ id: MakoTheme; label: string }> = [
  { id: 'classic', label: 'Classic Blue' },
  { id: 'mako', label: 'Mako Green' },
  { id: 'crimson', label: 'Shinra Crimson' },
  { id: 'amethyst', label: 'Midgar Purple' },
  { id: 'midnight', label: 'Midnight Dark' },
  { id: 'gold', label: 'Gold Saucer' },
];

function clampStat(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)));
}

function loadSavedGame(): GameState | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameState;
    if (!parsed || typeof parsed.sceneId !== 'string' || !parsed.stats) return null;
    return parsed;
  } catch {
    return null;
  }
}

function loadSavedTheme(): MakoTheme {
  try {
    const raw = localStorage.getItem(THEME_KEY) as MakoTheme | null;
    if (raw && THEME_OPTIONS.some((t) => t.id === raw)) return raw;
  } catch {
    // ignore storage errors
  }
  return 'classic';
}

function checkChoiceAvailability(choice: Choice, state: GameState): { available: boolean; reason?: string } {
  if (choice.requiresItem && !state.inventory.includes(choice.requiresItem)) {
    return {
      available: false,
      reason: `Requer: ${ITEMS[choice.requiresItem].name}`,
    };
  }
  if (choice.requiresFlag && !state.flags[choice.requiresFlag]) {
    const flagLabel =
      choice.requiresFlag === 'patch_pronto'
        ? 'Requer: Patch Seletivo compilado no Ato III'
        : choice.requiresFlag === 'entregou_butantan'
          ? 'Requer: Protocolos entregues ao Instituto Butantan'
          : 'Requer decisão anterior';
    return { available: false, reason: flagLabel };
  }
  if (choice.requiresStat) {
    const current = state.stats[choice.requiresStat.stat];
    if (current < choice.requiresStat.min) {
      const names: Record<keyof WorldStats, string> = {
        saude: 'Saúde Pública',
        infra: 'Infraestrutura',
        lucidez: 'Lucidez Social',
        maquina: 'Estabilidade da Máquina',
      };
      return {
        available: false,
        reason: `Requer ${names[choice.requiresStat.stat]} >= ${choice.requiresStat.min} (atual: ${current})`,
      };
    }
  }
  return { available: true };
}

export function App() {
  const { enabled: soundEnabled, setEnabled: setSoundEnabled, play } = useSound();

  const [state, setState] = useState<GameState>(INITIAL_STATE);
  const [hasSave, setHasSave] = useState<boolean>(() => Boolean(loadSavedGame()));
  const [theme, setTheme] = useState<MakoTheme>(() => loadSavedTheme());
  const [typewriterEnabled, setTypewriterEnabled] = useState<boolean>(false);
  const [revealedChars, setRevealedChars] = useState<number>(Infinity);

  const [partyOpen, setPartyOpen] = useState(false);
  const [journalOpen, setJournalOpen] = useState(false);
  const [configOpen, setConfigOpen] = useState(false);

  const currentScene = SCENES[state.sceneId] ?? SCENES.ato1_despertar;
  const fullSceneText = useMemo(() => currentScene.paragraphs.join('\n\n'), [currentScene]);
  const party = useMemo(() => getPartyStatus(state), [state]);

  // Apply Materia UI theme on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'classic') {
      root.removeAttribute('data-mako-theme');
    } else {
      root.setAttribute('data-mako-theme', theme);
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Optional typewriter effect on scene transition + scroll to top
  useEffect(() => {
    if (!state.started) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [state.sceneId, state.started, state.endingId]);

  useEffect(() => {
    if (!state.started || state.endingId) return;
    if (!typewriterEnabled) {
      setRevealedChars(fullSceneText.length);
      return;
    }
    setRevealedChars(0);
    const id = window.setInterval(() => {
      setRevealedChars((prev) => {
        if (prev >= fullSceneText.length) {
          window.clearInterval(id);
          return fullSceneText.length;
        }
        return prev + 4;
      });
    }, 18);
    return () => window.clearInterval(id);
  }, [state.sceneId, state.started, state.endingId, typewriterEnabled, fullSceneText]);

  function startNewGame() {
    play('confirm');
    const fresh: GameState = { ...INITIAL_STATE, started: true };
    setState(fresh);
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(fresh));
      setHasSave(true);
    } catch {
      // ignore
    }
  }

  function continueSavedGame() {
    const saved = loadSavedGame();
    if (!saved) {
      play('error');
      return;
    }
    play('confirm');
    setState({ ...saved, started: true });
    toaster.info('Memória Carregada', {
      description: `Dia ${saved.day} — ${saved.location}`,
    });
  }

  function saveGameManually() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      setHasSave(true);
      play('save');
      toaster.success('Save Slot 01 Gravado', {
        description: `Dia ${state.day} salvo em memória local.`,
      });
    } catch {
      play('error');
    }
  }

  function handleChoice(choiceId: string | null) {
    if (!choiceId) return;
    const choice = currentScene.choices.find((c) => c.id === choiceId);
    if (!choice) return;

    const check = checkChoiceAvailability(choice, state);
    if (!check.available) {
      play('error');
      toaster.error('Comando Indisponível', {
        description: check.reason ?? 'Requisitos não atendidos.',
      });
      return;
    }

    play(choice.sound ?? 'confirm');

    const nextStats: WorldStats = {
      saude: clampStat(state.stats.saude + (choice.effects?.saude ?? 0)),
      infra: clampStat(state.stats.infra + (choice.effects?.infra ?? 0)),
      lucidez: clampStat(state.stats.lucidez + (choice.effects?.lucidez ?? 0)),
      maquina: clampStat(state.stats.maquina + (choice.effects?.maquina ?? 0)),
    };

    let nextInventory = [...state.inventory];
    if (choice.removeItem) {
      nextInventory = nextInventory.filter((id) => id !== choice.removeItem);
    }
    if (choice.addItem && !nextInventory.includes(choice.addItem)) {
      nextInventory.push(choice.addItem);
      toaster.success('Item Obtido', {
        description: ITEMS[choice.addItem].name,
      });
    }

    const nextFlags = {
      ...state.flags,
      ...(choice.setFlags ?? {}),
    };

    const collapsed =
      !choice.endingId && (nextStats.saude <= 10 || nextStats.infra <= 10 || nextStats.lucidez <= 10);

    const resolvedEndingId = choice.endingId ?? (collapsed ? 'colapso_temporal' : null);
    const nextScene = SCENES[choice.nextSceneId];

    const nextState: GameState = {
      ...state,
      sceneId: resolvedEndingId ? state.sceneId : choice.nextSceneId,
      day: nextScene ? nextScene.day : state.day,
      act: nextScene ? nextScene.act : state.act,
      location: nextScene ? nextScene.location : state.location,
      stats: nextStats,
      inventory: nextInventory,
      flags: nextFlags,
      lastOutcome: choice.outcomeText,
      lastDeltas: choice.effects ?? null,
      journal: [
        ...state.journal,
        {
          day: currentScene.day,
          sceneTitle: currentScene.title,
          choiceText: choice.label,
          outcome: choice.outcomeText,
        },
      ],
      endingId: resolvedEndingId,
    };

    setState(nextState);
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(nextState));
      setHasSave(true);
    } catch {
      // ignore
    }
  }

  function renderDelta(stat: keyof WorldStats) {
    const val = state.lastDeltas?.[stat];
    if (!val) return null;
    return (
      <span className={`rb-delta-chip ${val > 0 ? 'rb-delta-pos' : 'rb-delta-neg'}`}>
        {val > 0 ? `+${val}` : val}
      </span>
    );
  }

  // ==================== TITLE SCREEN ====================
  if (!state.started) {
    return (
      <div className="rb-shell">
        <div className="rb-title-screen">
          <Window className="rb-hero">
            <Badge variant="cyan">PROJETO CRONOS-97 // 1997 ⇄ 2026</Badge>
            <h1 className="rb-logo" style={{ marginTop: 12 }}>
              ROLLBACK
            </h1>
            <p className="rb-tagline">O MUNDO VOLTOU AOS ANOS 90. AS MEMÓRIAS NÃO.</p>
            <p className="rb-premise">
              Cansados das redes sociais infinitas e da hiperexposição à inteligência artificial,
              você e mais três pessoas ativaram uma máquina capaz de dar <strong>rollback</strong> na
              tecnologia do planeta até 1997 — mantendo todas as pessoas vivas e conscientes de 2026.
              <br />
              <br />
              O silêncio analógico durou pouco. Sem <strong>Pix</strong>, sem <strong>Uber</strong>,
              com internet discada de <strong>56k</strong> e sem as <strong>vacinas modernas</strong>{' '}
              — enquanto as doenças de 2026 continuam existindo — você tem 30 dias para decidir o
              destino da linha do tempo.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
              <Badge variant="yellow">FICÇÃO INTERATIVA</Badge>
              <Badge variant="default">5 FINAIS DISTINTOS</Badge>
              <Badge variant="cyan">MATERIA UI 1997</Badge>
            </div>
          </Window>

          <Window className="rb-title-menu">
            <div className="rb-panel-title">MENU PRINCIPAL</div>
            <Command
              aria-label="Menu Principal do Rollback"
              onValueChange={(val) => {
                if (val === 'new') startNewGame();
                else if (val === 'continue') continueSavedGame();
                else if (val === 'config') {
                  play('modalOpen');
                  setConfigOpen(true);
                }
              }}
            >
              <CommandItem value="new" quantity="DIA 01">
                Novo Jogo
              </CommandItem>
              <CommandItem value="continue" disabled={!hasSave} quantity={hasSave ? 'SAVE 01' : 'VAZIO'}>
                Continuar
              </CommandItem>
              <CommandItem value="config" quantity={theme.toUpperCase()}>
                Configurar Janela &amp; Som
              </CommandItem>
            </Command>
          </Window>
        </div>

        <footer className="rb-footer">
          ROLLBACK · Use ↑ ↓ + Enter ou clique nas opções · Construído com @bruceblay/materia-ui
        </footer>

        <ConfigModal
          open={configOpen}
          onOpenChange={setConfigOpen}
          theme={theme}
          onThemeChange={setTheme}
          soundEnabled={soundEnabled}
          onSoundChange={setSoundEnabled}
          typewriterEnabled={typewriterEnabled}
          onTypewriterChange={setTypewriterEnabled}
        />
        <Toaster toaster={toaster} />
      </div>
    );
  }

  // ==================== ENDING SCREEN ====================
  if (state.endingId) {
    const ending = ENDINGS[state.endingId] ?? ENDINGS.colapso_temporal;
    return (
      <div className="rb-shell">
        <div className="rb-ending-wrap">
          <Banner>
            <div className="rb-topbar">
              <span className="rb-brand">ROLLBACK // FIM DA LINHA DO TEMPO</span>
              <Badge variant={ending.tone}>{ending.code}</Badge>
            </div>
          </Banner>

          <Window>
            <div className="rb-scene-header">
              <h1 className="rb-scene-title" style={{ fontSize: '1.4rem' }}>
                {ending.title}
              </h1>
              <Badge variant="yellow">DIA {state.day}</Badge>
            </div>
            <p className="rb-tagline" style={{ textAlign: 'left', marginBottom: 14 }}>
              {ending.subtitle}
            </p>
            <Separator />
            <div className="rb-prose" style={{ marginTop: 14 }}>
              {ending.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <Separator />
            <p className="rb-epilogue">{ending.epilogue}</p>
          </Window>

          <Window>
            <div className="rb-panel-title">BALANÇO FINAL DA LINHA DO TEMPO</div>
            <Chart
              title="Indicadores do Mundo no Dia 30"
              max={100}
              height={170}
              data={[
                { label: 'Saúde', value: state.stats.saude, variant: 'hp', valueText: `${state.stats.saude}%` },
                { label: 'Infra', value: state.stats.infra, variant: 'mp', valueText: `${state.stats.infra}%` },
                { label: 'Lucidez', value: state.stats.lucidez, variant: 'atb', valueText: `${state.stats.lucidez}%` },
                { label: 'Cronos', value: state.stats.maquina, variant: 'limit', valueText: `${state.stats.maquina}%` },
              ]}
            />
          </Window>

          <Window>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
              <Button onClick={startNewGame}>Jogar Novamente</Button>
              <Button
                variant="window"
                onClick={() => {
                  play('modalOpen');
                  setJournalOpen(true);
                }}
              >
                Ler Diário de Decisões ({state.journal.length})
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  play('cancel');
                  setState((prev) => ({ ...prev, started: false }));
                }}
              >
                Tela Inicial
              </Button>
            </div>
          </Window>
        </div>

        <JournalModal open={journalOpen} onOpenChange={setJournalOpen} journal={state.journal} />
        <Toaster toaster={toaster} />
      </div>
    );
  }

  // ==================== MAIN GAMEPLAY SCREEN ====================
  const visibleText = typewriterEnabled ? fullSceneText.slice(0, revealedChars) : fullSceneText;
  const isTyping = typewriterEnabled && revealedChars < fullSceneText.length;

  return (
    <div className="rb-shell">
      {/* Top HUD */}
      <Banner>
        <div className="rb-topbar">
          <div className="rb-topbar-left">
            <h1 className="rb-brand">ROLLBACK</h1>
            <Badge variant="cyan">{currentScene.act}</Badge>
            <span className="rb-location-meta">
              DIA {String(currentScene.day).padStart(2, '0')} · {currentScene.location}
            </span>
          </div>
          <div className="rb-topbar-actions">
            <Button
              size="sm"
              onClick={() => {
                play('modalOpen');
                setPartyOpen(true);
              }}
            >
              Equipe
            </Button>
            <Button
              size="sm"
              onClick={() => {
                play('modalOpen');
                setJournalOpen(true);
              }}
            >
              Diário ({state.journal.length})
            </Button>
            <Button size="sm" onClick={saveGameManually}>
              Salvar
            </Button>
            <Button
              size="sm"
              onClick={() => {
                play('modalOpen');
                setConfigOpen(true);
              }}
            >
              Config
            </Button>
          </div>
        </div>
      </Banner>

      {/* Main 2-column content */}
      <div className="rb-main-grid">
        {/* Left: Narrative + Choices */}
        <div className="rb-story-col">
          {state.lastOutcome && (
            <Alert variant="default">
              <AlertTitle>CONSEQUÊNCIA RECENTE</AlertTitle>
              <AlertDescription className="rb-outcome-text">{state.lastOutcome}</AlertDescription>
            </Alert>
          )}

          <Window>
            <div className="rb-scene-header">
              <h2 className="rb-scene-title">{currentScene.title}</h2>
              <Badge variant="yellow">ANO INFRA: 1997</Badge>
            </div>

            <div className="rb-speaker-tag">
              <span>▸ {currentScene.speaker}</span>
              {isTyping && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setRevealedChars(fullSceneText.length)}
                >
                  Pular texto
                </Button>
              )}
            </div>

            <div className="rb-prose">{visibleText}</div>

            {currentScene.alert && (
              <div style={{ marginTop: 14 }}>
                <Alert variant={currentScene.alert.variant}>
                  <AlertTitle>{currentScene.alert.title}</AlertTitle>
                  <AlertDescription className="rb-outcome-text">
                    {currentScene.alert.description}
                  </AlertDescription>
                </Alert>
              </div>
            )}
          </Window>

          <Window>
            <div className="rb-choices-title">
              <span>COMANDOS DISPONÍVEIS</span>
              <span style={{ color: 'var(--mako-ink-yellow)' }}>↑ ↓ + ENTER</span>
            </div>
            <Command
              key={currentScene.id}
              aria-label="Escolhas da cena"
              onValueChange={handleChoice}
            >
              {currentScene.choices.map((choice) => {
                const { available, reason } = checkChoiceAvailability(choice, state);
                return (
                  <CommandItem
                    key={choice.id}
                    value={choice.id}
                    disabled={!available}
                    quantity={choice.costLabel}
                  >
                    <span className="rb-choice-label">{choice.label}</span>
                    {available && choice.hint && (
                      <span className="rb-choice-hint">{choice.hint}</span>
                    )}
                    {!available && reason && (
                      <span className="rb-choice-hint rb-choice-locked">🔒 {reason}</span>
                    )}
                  </CommandItem>
                );
              })}
            </Command>
          </Window>
        </div>

        {/* Right: World Gauges + Inventory + Counters */}
        <div className="rb-side-col">
          <Counter
            items={[
              { label: 'DIA', value: `${state.day} / 30` },
              { label: 'MEMÓRIA', value: '2026' },
              { label: 'REDE', value: '56 kbps' },
            ]}
          />

          <Window>
            <div className="rb-panel-title">ESTADO DO MUNDO</div>
            <div className="rb-gauges-list">
              <div className="rb-gauge-row">
                <Gauge
                  variant="hp"
                  value={state.stats.saude}
                  max={100}
                  label={
                    <span>
                      SAÚDE {renderDelta('saude')}
                    </span>
                  }
                  showValues
                />
              </div>
              <div className="rb-gauge-row">
                <Gauge
                  variant="mp"
                  value={state.stats.infra}
                  max={100}
                  label={
                    <span>
                      INFRA {renderDelta('infra')}
                    </span>
                  }
                  showValues
                />
              </div>
              <div className="rb-gauge-row">
                <Gauge
                  variant="atb"
                  value={state.stats.lucidez}
                  max={100}
                  label={
                    <span>
                      Lucidez {renderDelta('lucidez')}
                    </span>
                  }
                  showValues
                />
              </div>
              <div className="rb-gauge-row">
                <Gauge
                  variant="limit"
                  value={state.stats.maquina}
                  max={100}
                  label={
                    <span>
                      Cronos-97 {renderDelta('maquina')}
                    </span>
                  }
                  showValues
                />
              </div>
            </div>
          </Window>

          <Window>
            <div className="rb-panel-title">INVENTÁRIO ({state.inventory.length})</div>
            {state.inventory.length === 0 ? (
              <div className="rb-item-desc">Nenhum item na mochila.</div>
            ) : (
              <div className="rb-inventory-list">
                {state.inventory.map((itemId) => {
                  const item = ITEMS[itemId];
                  return (
                    <div key={itemId} className="rb-item-row">
                      <div className="rb-item-head">
                        <span>{item.name}</span>
                        <Badge variant={item.era === '1997' ? 'default' : 'cyan'}>{item.era}</Badge>
                      </div>
                      <div className="rb-item-desc">{item.description}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </Window>
        </div>
      </div>

      {/* Party Modal */}
      <Dialog open={partyOpen} onOpenChange={setPartyOpen}>
        <DialogContent>
          <DialogTitle>NÚCLEO CRONOS-97</DialogTitle>
          <DialogDescription>
            Integrantes originais da Máquina de Rollback e sua disposição atual.
          </DialogDescription>
          <div className="rb-modal-body" style={{ marginTop: 10 }}>
            <div className="rb-party-grid">
              {party.map((member) => (
                <div key={member.id}>
                  <CharacterCard
                    name={member.name}
                    level={member.level}
                    hp={member.hp}
                    maxHp={member.maxHp}
                    mp={member.mp}
                    maxMp={member.maxMp}
                    expPercent={member.affinity}
                    limitPercent={member.id === 'helena' ? state.stats.maquina : member.affinity}
                  />
                  <div className="rb-party-stance">
                    <strong>{member.role}:</strong> {member.stance}
                  </div>
                </div>
              ))}
            </div>
            <Separator />
            <StatTable
              rows={[
                { label: 'Apoiou Dr. Caio', value: state.flags.apoiou_caio ? 'SIM' : 'NÃO' },
                { label: 'Patch Seletivo', value: state.flags.patch_pronto ? 'COMPILADO' : state.flags.pegou_disquete ? 'EM DISQUETE' : 'AUSENTE' },
                { label: 'Instituto Butantan', value: state.flags.entregou_butantan ? 'PROTOCOLOS ENTREGUES' : 'PENDENTE' },
                { label: 'Central Telesp', value: state.flags.estabilizou_central ? 'ESTABILIZADA' : 'INSTÁVEL' },
              ]}
            />
          </div>
          <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
            <DialogClose>Fechar</DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      {/* Journal Modal */}
      <JournalModal open={journalOpen} onOpenChange={setJournalOpen} journal={state.journal} />

      {/* Config Modal */}
      <ConfigModal
        open={configOpen}
        onOpenChange={setConfigOpen}
        theme={theme}
        onThemeChange={setTheme}
        soundEnabled={soundEnabled}
        onSoundChange={setSoundEnabled}
        typewriterEnabled={typewriterEnabled}
        onTypewriterChange={setTypewriterEnabled}
        onRestart={() => {
          setConfigOpen(false);
          startNewGame();
        }}
      />

      <Toaster toaster={toaster} />
    </div>
  );
}

function JournalModal({
  open,
  onOpenChange,
  journal,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  journal: GameState['journal'];
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>DIÁRIO DE MEMÓRIAS</DialogTitle>
        <DialogDescription>Registro cronológico das escolhas feitas desde o Dia 01.</DialogDescription>
        <div className="rb-modal-body" style={{ marginTop: 10 }}>
          {journal.length === 0 ? (
            <div className="rb-outcome-text">Nenhuma decisão registrada ainda.</div>
          ) : (
            journal.map((entry, i) => (
              <div key={i} className="rb-journal-entry">
                <div className="rb-journal-meta">
                  DIA {String(entry.day).padStart(2, '0')} · {entry.sceneTitle}
                </div>
                <div>
                  <strong>Decisão:</strong> {entry.choiceText}
                </div>
                <div style={{ color: '#c4d0ea', marginTop: 2 }}>{entry.outcome}</div>
              </div>
            ))
          )}
        </div>
        <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
          <DialogClose>Fechar</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ConfigModal({
  open,
  onOpenChange,
  theme,
  onThemeChange,
  soundEnabled,
  onSoundChange,
  typewriterEnabled,
  onTypewriterChange,
  onRestart,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  theme: MakoTheme;
  onThemeChange: (t: MakoTheme) => void;
  soundEnabled: boolean;
  onSoundChange: (v: boolean) => void;
  typewriterEnabled: boolean;
  onTypewriterChange: (v: boolean) => void;
  onRestart?: () => void;
}) {
  const { play } = useSound();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>CONFIGURAÇÕES</DialogTitle>
        <DialogDescription>Personalize a cor da janela (FF7), efeitos sonoros e texto.</DialogDescription>
        <div className="rb-modal-body" style={{ marginTop: 12 }}>
          <div className="rb-config-row">
            <span>Efeitos Sonoros (PS1 SFX)</span>
            <Switch
              aria-label="Ativar efeitos sonoros"
              checked={soundEnabled}
              onCheckedChange={onSoundChange}
              offLabel="Mudo"
              onLabel="Ativo"
            />
          </div>

          <div className="rb-config-row">
            <span>Efeito Máquina de Escrever</span>
            <Switch
              aria-label="Ativar efeito máquina de escrever"
              checked={typewriterEnabled}
              onCheckedChange={onTypewriterChange}
              offLabel="Instantâneo"
              onLabel="Lento"
            />
          </div>

          <Separator />

          <div>
            <div className="rb-panel-title">COR DA JANELA (WINDOW COLOR)</div>
            <div className="rb-theme-grid">
              {THEME_OPTIONS.map((opt) => (
                <Button
                  key={opt.id}
                  size="sm"
                  variant={theme === opt.id ? 'window' : 'ghost'}
                  onClick={() => {
                    play('toggleOn');
                    onThemeChange(opt.id);
                  }}
                >
                  {theme === opt.id ? `▸ ${opt.label}` : opt.label}
                </Button>
              ))}
            </div>
          </div>

          {onRestart && (
            <>
              <Separator />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="rb-outcome-text">Reiniciar história do Dia 01</span>
                <Button variant="destructive" size="sm" onClick={onRestart}>
                  Reiniciar Jogo
                </Button>
              </div>
            </>
          )}
        </div>
        <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
          <DialogClose>Fechar</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
