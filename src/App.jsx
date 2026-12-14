import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Shield,
  ShieldAlert,
  Terminal,
  Activity,
  Cpu,
  Lock,
  Unlock,
  Zap,
  Crosshair,
  Radio,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Code2,
  Copy,
  Check,
  AlertTriangle,
  Wifi,
  Server
} from 'lucide-react';

/**
 * ============================================================================
 * CYBERSHIELD SOC — LIVE NETWORK DEFENSE & HACKING WAR-ROOM
 * Single-File Decoupled 60FPS Canvas Engine + Interactive SOC Terminal + WebAudio
 * ============================================================================
 */

const THEMES = {
  cyan: {
    id: 'cyan',
    name: 'SOC Midnight Cyan',
    bg: '#04070D',
    panel: '#080E1A',
    panelAlt: '#0C1526',
    border: '#172844',
    accent: '#00F0FF',
    accentSoft: 'rgba(0, 240, 255, 0.14)',
    accentGlow: 'rgba(0, 240, 255, 0.45)',
    secondary: '#10B981',
    danger: '#FF2A55',
    dangerSoft: 'rgba(255, 42, 85, 0.16)',
    warning: '#F59E0B',
    text: '#E6F4FF',
    muted: '#6E8BAE',
    gridLine: 'rgba(0, 240, 255, 0.055)'
  },
  matrix: {
    id: 'matrix',
    name: 'Phosphor Matrix',
    bg: '#030905',
    panel: '#06120B',
    panelAlt: '#0A1C11',
    border: '#143822',
    accent: '#10B981',
    accentSoft: 'rgba(16, 185, 129, 0.15)',
    accentGlow: 'rgba(16, 185, 129, 0.45)',
    secondary: '#34D399',
    danger: '#F43F5E',
    dangerSoft: 'rgba(244, 63, 94, 0.16)',
    warning: '#FBBF24',
    text: '#E2FCEB',
    muted: '#5D8F70',
    gridLine: 'rgba(16, 185, 129, 0.06)'
  },
  crimson: {
    id: 'crimson',
    name: 'Crimson Defcon-1',
    bg: '#090305',
    panel: '#14060A',
    panelAlt: '#1F0910',
    border: '#3D121E',
    accent: '#EF4444',
    accentSoft: 'rgba(239, 68, 68, 0.16)',
    accentGlow: 'rgba(239, 68, 68, 0.45)',
    secondary: '#F97316',
    danger: '#FF1E42',
    dangerSoft: 'rgba(255, 30, 66, 0.2)',
    warning: '#FACC15',
    text: '#FFEBEB',
    muted: '#99646E',
    gridLine: 'rgba(239, 68, 68, 0.06)'
  },
  amber: {
    id: 'amber',
    name: 'Amber Tactical',
    bg: '#080603',
    panel: '#120E07',
    panelAlt: '#1C160B',
    border: '#382B14',
    accent: '#F59E0B',
    accentSoft: 'rgba(245, 158, 11, 0.16)',
    accentGlow: 'rgba(245, 158, 11, 0.45)',
    secondary: '#38BDF8',
    danger: '#EF4444',
    dangerSoft: 'rgba(239, 68, 68, 0.16)',
    warning: '#FDE047',
    text: '#FFF7E6',
    muted: '#947D56',
    gridLine: 'rgba(245, 158, 11, 0.06)'
  }
};

const SCENARIOS = [
  {
    id: 'survival',
    label: 'Wave Survival (APT Escalation)',
    shortLabel: 'Wave Survival',
    description: 'Escalating multi-vector APT waves testing full-spectrum perimeter & core defense.'
  },
  {
    id: 'ddos',
    label: 'DDoS Tsunami (Edge Overload)',
    shortLabel: 'DDoS Tsunami',
    description: 'Massive volumetric botnet floods hammering EDGE-GW and API-MESH.'
  },
  {
    id: 'ransomware',
    label: 'Ransomware Outbreak (Worm Containment)',
    shortLabel: 'Ransomware Outbreak',
    description: 'Fast lateral-spreading worms infecting storage nodes—isolate before spread!'
  },
  {
    id: 'zeroday',
    label: 'Zero-Day Stealth Breach',
    shortLabel: 'Zero-Day Stealth',
    description: 'Cloaked zero-day payloads slip past passive sensors—run SCAN radar pulses!'
  }
];

const INITIAL_NODES = [
  { id: 'EDGE-GW', role: 'Perimeter Gateway', x: 0.24, y: 0.50, tier: 'edge' },
  { id: 'WAF-SHIELD', role: 'L7 App Firewall', x: 0.40, y: 0.27, tier: 'security' },
  { id: 'AUTH-CORE', role: 'IAM & Zero-Trust', x: 0.40, y: 0.73, tier: 'security' },
  { id: 'API-MESH', role: 'Service Mesh Router', x: 0.57, y: 0.50, tier: 'core' },
  { id: 'DNS-ROOT', role: 'Authoritative DNS', x: 0.57, y: 0.18, tier: 'infra' },
  { id: 'AI-ENGINE', role: 'Neural Anomaly Core', x: 0.57, y: 0.82, tier: 'infra' },
  { id: 'USER-VAULT', role: 'Encrypted PII Vault', x: 0.76, y: 0.26, tier: 'vault' },
  { id: 'PAY-LEDGER', role: 'Settlement Ledger', x: 0.76, y: 0.50, tier: 'vault' },
  { id: 'BACKUP-SAN', role: 'Immutable SAN Array', x: 0.76, y: 0.74, tier: 'vault' }
];

const ROGUE_SOURCES = [
  { id: 'EXT-TOR-01', label: 'TOR-EXIT-01', x: 0.07, y: 0.18, defaultIp: '185.220.101.44' },
  { id: 'EXT-BOT-02', label: 'BOTNET-C2', x: 0.07, y: 0.40, defaultIp: '91.240.118.172' },
  { id: 'EXT-APT-03', label: 'APT-29-NODE', x: 0.07, y: 0.62, defaultIp: '45.155.205.91' },
  { id: 'EXT-DARK-04', label: 'DARK-RELAY', x: 0.07, y: 0.84, defaultIp: '194.26.135.88' }
];

const NETWORK_LINKS = [
  // Rogue ingress to perimeter
  ['EXT-TOR-01', 'EDGE-GW'],
  ['EXT-TOR-01', 'DNS-ROOT'],
  ['EXT-BOT-02', 'EDGE-GW'],
  ['EXT-APT-03', 'EDGE-GW'],
  ['EXT-DARK-04', 'EDGE-GW'],
  ['EXT-DARK-04', 'AI-ENGINE'],
  // Internal fiber topology
  ['EDGE-GW', 'WAF-SHIELD'],
  ['EDGE-GW', 'AUTH-CORE'],
  ['EDGE-GW', 'API-MESH'],
  ['WAF-SHIELD', 'DNS-ROOT'],
  ['WAF-SHIELD', 'API-MESH'],
  ['AUTH-CORE', 'API-MESH'],
  ['AUTH-CORE', 'AI-ENGINE'],
  ['DNS-ROOT', 'USER-VAULT'],
  ['API-MESH', 'USER-VAULT'],
  ['API-MESH', 'PAY-LEDGER'],
  ['API-MESH', 'BACKUP-SAN'],
  ['AI-ENGINE', 'BACKUP-SAN'],
  ['USER-VAULT', 'PAY-LEDGER'],
  ['PAY-LEDGER', 'BACKUP-SAN']
];

const IP_OCTETS_POOL = [
  '185.220.101.44',
  '91.240.118.172',
  '45.155.205.91',
  '194.26.135.88',
  '103.253.41.19',
  '176.111.174.63',
  '89.248.165.210',
  '193.32.162.15'
];

const ATTACK_CATALOG = {
  ddos: {
    name: 'DDoS Flood',
    speed: 0.44,
    damage: 7,
    stealth: false,
    infects: false,
    colorKey: 'danger',
    targets: ['EDGE-GW', 'API-MESH', 'WAF-SHIELD', 'DNS-ROOT']
  },
  sqli: {
    name: 'SQLi Exploit',
    speed: 0.30,
    damage: 14,
    stealth: false,
    infects: false,
    colorKey: 'warning',
    targets: ['API-MESH', 'USER-VAULT', 'PAY-LEDGER']
  },
  ssh: {
    name: 'SSH Brute-Force',
    speed: 0.35,
    damage: 11,
    stealth: false,
    infects: false,
    colorKey: 'danger',
    targets: ['EDGE-GW', 'AUTH-CORE', 'DNS-ROOT']
  },
  ransomware: {
    name: 'Ransomware Worm',
    speed: 0.25,
    damage: 16,
    stealth: false,
    infects: true,
    colorKey: 'warning',
    targets: ['USER-VAULT', 'PAY-LEDGER', 'BACKUP-SAN', 'API-MESH']
  },
  zeroday: {
    name: 'Zero-Day Stealth',
    speed: 0.27,
    damage: 19,
    stealth: true,
    infects: false,
    colorKey: 'danger',
    targets: ['AUTH-CORE', 'PAY-LEDGER', 'USER-VAULT', 'AI-ENGINE']
  }
};

const COMMAND_COSTS = {
  scan: 15,
  trace: 0,
  block: 25,
  patch: 30,
  isolate: 10,
  restore: 0,
  purge: 60
};

/**
 * ============================================================================
 * PROCEDURAL WEB AUDIO SOUND SYNTHESIZER (ZERO EXTERNAL ASSETS)
 * ============================================================================
 */
class SocAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setEnabled(val) {
    this.enabled = val;
    if (val) {
      this.ensureContext();
      this.playChirp();
    }
  }

  playChirp() {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(1180, now + 0.08);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  playRadarScan() {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.42);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.48);
  }

  playLaserZap() {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1350, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.22);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  playAlertBeep() {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [0, 0.11].forEach((offset, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(idx === 0 ? 440 : 330, now + offset);
      gain.gain.setValueAtTime(0.055, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.085);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.09);
    });
  }

  playWaveComplete() {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.06);
      gain.gain.setValueAtTime(0.07, now + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.35);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.36);
    });
  }
}

/**
 * ============================================================================
 * TOPOLOGY PATHFINDING HELPER (SHORTEST HOP ROUTE FROM SOURCE TO TARGET NODE)
 * ============================================================================
 */
function buildAdjacencyMap() {
  const adj = {};
  [...INITIAL_NODES, ...ROGUE_SOURCES].forEach((n) => {
    adj[n.id] = [];
  });
  NETWORK_LINKS.forEach(([a, b]) => {
    if (adj[a]) adj[a].push(b);
    if (adj[b]) adj[b].push(a);
  });
  return adj;
}

const ADJACENCY_MAP = buildAdjacencyMap();

function findShortestRoute(startId, endId) {
  if (startId === endId) return [startId];
  const queue = [[startId]];
  const visited = new Set([startId]);
  while (queue.length > 0) {
    const path = queue.shift();
    const curr = path[path.length - 1];
    const neighbors = ADJACENCY_MAP[curr] || [];
    for (const next of neighbors) {
      if (next === endId) {
        return [...path, next];
      }
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([...path, next]);
      }
    }
  }
  return [startId, 'EDGE-GW', 'API-MESH', endId];
}

/**
 * ============================================================================
 * INITIAL SIMULATION STATE CREATOR
 * ============================================================================
 */
function createInitialSimState(scenarioId = 'survival') {
  const nodes = {};
  INITIAL_NODES.forEach((n) => {
    nodes[n.id] = {
      ...n,
      hp: 100,
      maxHp: 100,
      cpu: 24 + Math.floor(Math.random() * 18),
      mem: 32 + Math.floor(Math.random() * 20),
      isolated: false,
      infected: false,
      infectionTimer: 0,
      shieldTimer: 0,
      hitFlash: 0,
      lastAttackIp: null,
      lastAttackType: null
    };
  });

  const rogueSources = {};
  ROGUE_SOURCES.forEach((src, idx) => {
    rogueSources[src.id] = {
      ...src,
      activeIp: IP_OCTETS_POOL[idx],
      blockedTimer: 0
    };
  });

  return {
    scenario: scenarioId,
    running: true,
    gameOver: false,
    wave: 1,
    waveTimer: 0,
    waveDuration: 24,
    credits: 115,
    score: 0,
    sla: 100,
    peakSla: 100,
    threatsBlocked: 0,
    selectedNodeId: 'EDGE-GW',
    nodes,
    rogueSources,
    packets: [],
    beams: [],
    shockwaves: [],
    radarPulse: null,
    revealTimer: scenarioId === 'zeroday' ? 0 : 2,
    tracedIp: null,
    tracedSourceId: null,
    tracedTargetId: null,
    spawnAccumulator: 0,
    benignAccumulator: 0,
    creditTrickleTimer: 0,
    alertBeepCooldown: 0,
    clock: 0,
    breachReason: ''
  };
}

/**
 * ============================================================================
 * MAIN APPLICATION COMPONENT: CYBERSHIELD SOC
 * ============================================================================
 */
export default function App() {
  // Persistent Theme & High Score
  const [themeKey, setThemeKey] = useState(() => {
    try {
      const saved = localStorage.getItem('cybershield_theme');
      return saved && THEMES[saved] ? saved : 'cyan';
    } catch {
      return 'cyan';
    }
  });

  const [highScore, setHighScore] = useState(() => {
    try {
      const saved = localStorage.getItem('cybershield_highscore');
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const [scenario, setScenario] = useState('survival');
  const [isPaused, setIsPaused] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  // Throttled HUD Telemetry State (synced from useRef engine at ~120ms)
  const [hud, setHud] = useState({
    wave: 1,
    sla: 100,
    peakSla: 100,
    credits: 115,
    score: 0,
    threatsBlocked: 0,
    activeThreats: 0,
    selectedNodeId: 'EDGE-GW',
    selectedNode: null,
    liveThreats: [],
    tracedIp: null,
    revealActive: false,
    blockedCount: 0,
    gameOver: false,
    breachReason: ''
  });

  // Terminal State
  const [terminalLogs, setTerminalLogs] = useState(() => [
    {
      id: 'boot-1',
      type: 'SUCCESS',
      time: '00:00',
      text: 'CyberShield SOC v4.2 kernel initialized. 9 core assets online.'
    },
    {
      id: 'boot-2',
      type: 'INFO',
      time: '00:00',
      text: 'Type "help" for Blue-Team CLI commands, or click any server node / tactical action.'
    }
  ]);
  const [cmdInput, setCmdInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyCursor, setHistoryCursor] = useState(-1);

  // Refs for Decoupled 60FPS Simulation & Rendering
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const simRef = useRef(createInitialSimState('survival'));
  const audioRef = useRef(null);
  const themeRef = useRef(THEMES[themeKey]);
  const terminalEndRef = useRef(null);
  const terminalInputRef = useRef(null);

  if (!audioRef.current) {
    audioRef.current = new SocAudioEngine();
  }

  useEffect(() => {
    themeRef.current = THEMES[themeKey] || THEMES.cyan;
    try {
      localStorage.setItem('cybershield_theme', themeKey);
    } catch {
      // Ignore storage errors
    }
  }, [themeKey]);

  const theme = THEMES[themeKey] || THEMES.cyan;

  // Format mission timestamp from simulation clock
  const formatSimTime = useCallback((seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, []);

  // Append color-coded log line to SOC Terminal
  const pushLog = useCallback(
    (type, text) => {
      const stamp = formatSimTime(simRef.current.clock);
      setTerminalLogs((prev) => {
        const next = [
          ...prev,
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            type,
            time: stamp,
            text
          }
        ];
        return next.length > 75 ? next.slice(next.length - 75) : next;
      });
    },
    [formatSimTime]
  );

  // Auto-scroll terminal log feed
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalLogs]);

  // Sync simulation snapshot into React HUD state
  const syncHudSnapshot = useCallback(() => {
    const sim = simRef.current;
    const sel = sim.nodes[sim.selectedNodeId] || sim.nodes['EDGE-GW'];

    // Aggregate active hostile threats grouped by source IP & target
    const threatMap = new Map();
    let hostileCount = 0;
    for (const pkt of sim.packets) {
      if (pkt.kind !== 'hostile') continue;
      hostileCount += 1;
      const isVisible = !pkt.stealth || sim.revealTimer > 0;
      if (!isVisible) continue;
      const key = `${pkt.sourceIp}->${pkt.targetId}`;
      const existing = threatMap.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        threatMap.set(key, {
          key,
          ip: pkt.sourceIp,
          sourceId: pkt.sourceId,
          targetId: pkt.targetId,
          attackName: pkt.attackName,
          stealth: pkt.stealth,
          count: 1
        });
      }
    }

    const blockedCount = Object.values(sim.rogueSources).filter((s) => s.blockedTimer > 0).length;

    setHud({
      wave: sim.wave,
      sla: Math.round(sim.sla),
      peakSla: Math.round(sim.peakSla),
      credits: Math.floor(sim.credits),
      score: Math.floor(sim.score),
      threatsBlocked: sim.threatsBlocked,
      activeThreats: hostileCount,
      selectedNodeId: sim.selectedNodeId,
      selectedNode: sel ? { ...sel } : null,
      liveThreats: Array.from(threatMap.values()).slice(0, 6),
      tracedIp: sim.tracedIp,
      revealActive: sim.revealTimer > 0,
      blockedCount,
      gameOver: sim.gameOver,
      breachReason: sim.breachReason || ''
    });

    if (sim.score > highScore) {
      const rounded = Math.floor(sim.score);
      setHighScore(rounded);
      try {
        localStorage.setItem('cybershield_highscore', String(rounded));
      } catch {
        // Ignore storage errors
      }
    }
  }, [highScore]);

  // Resolve node input string flexibly (e.g., "edge", "edge-gw", "USER-VAULT")
  const resolveNodeId = useCallback((rawArg) => {
    const sim = simRef.current;
    if (!rawArg || !rawArg.trim()) {
      return sim.selectedNodeId;
    }
    const cleaned = rawArg.trim().toUpperCase();
    if (sim.nodes[cleaned]) return cleaned;
    const match = Object.keys(sim.nodes).find(
      (id) => id.startsWith(cleaned) || id.includes(cleaned)
    );
    return match || null;
  }, []);

  /**
   * ==========================================================================
   * BLUE-TEAM COMMAND EXECUTOR (DRIVES BOTH CLI TERMINAL & 1-CLICK BUTTONS)
   * ==========================================================================
   */
  const executeSocCommand = useCallback(
    (rawCommand) => {
      const trimmed = rawCommand.trim();
      if (!trimmed) return;

      const sim = simRef.current;
      pushLog('CMD', `root@cybershield:~# ${trimmed}`);

      const parts = trimmed.split(/\s+/);
      const verb = parts[0].toLowerCase();
      const arg = parts.slice(1).join(' ');

      if (verb === 'clear') {
        setTerminalLogs([]);
        return;
      }

      if (verb === 'help') {
        pushLog('INFO', 'AVAILABLE BLUE-TEAM DEFENSE COMMANDS:');
        pushLog('INFO', '  scan               (15 CR) — Radar sweep unmasking stealth Zero-Day packets & rogue IPs');
        pushLog('INFO', '  trace <node>       ( 0 CR) — Trace hostile packets hitting <node> to origin attacker IP');
        pushLog('INFO', '  block <ip>         (25 CR) — Null-route attacker IP at firewall & vaporize its packets');
        pushLog('INFO', '  patch <node>       (30 CR) — Repair +35% node integrity, cure worms & add armor shield');
        pushLog('INFO', '  isolate <node>     (10 CR) — Quarantine compromised node to stop lateral worm spread');
        pushLog('INFO', '  restore <node>     ( 0 CR) — Reconnect quarantined node back into active fiber mesh');
        pushLog('INFO', '  purge              (60 CR) — Full-network EMP scrub destroying all hostile traffic');
        return;
      }

      if (verb === 'status') {
        const offline = Object.values(sim.nodes)
          .filter((n) => n.hp <= 0)
          .map((n) => n.id);
        pushLog(
          'INFO',
          `WAVE ${sim.wave} | SLA ${Math.round(sim.sla)}% | CREDITS ${Math.floor(sim.credits)} CR | OFFLINE: ${
            offline.length ? offline.join(', ') : 'NONE'
          }`
        );
        return;
      }

      if (sim.gameOver) {
        pushLog('WARN', 'System is in breach lockdown. Click "Reboot & Play Again" to restart.');
        return;
      }

      // 1. SCAN COMMAND
      if (verb === 'scan') {
        const cost = COMMAND_COSTS.scan;
        if (sim.credits < cost) {
          pushLog(
            'WARN',
            `Insufficient credits for SCAN (${cost} CR required, ${Math.floor(sim.credits)} CR available).`
          );
          audioRef.current?.playAlertBeep();
          return;
        }
        sim.credits -= cost;
        sim.radarPulse = { progress: 0 };
        sim.revealTimer = 14;
        sim.score += 40;
        audioRef.current?.playRadarScan();

        const activeIps = new Set();
        let unmaskedStealth = 0;
        sim.packets.forEach((p) => {
          if (p.kind === 'hostile') {
            activeIps.add(`${p.sourceIp} (${p.attackName} -> ${p.targetId})`);
            if (p.stealth) unmaskedStealth += 1;
          }
        });

        pushLog(
          'SUCCESS',
          `[RADAR SWEEP] Subnet scanned (-${cost} CR). Unmasked ${unmaskedStealth} stealth payloads for 14s.`
        );
        if (activeIps.size > 0) {
          pushLog('WARN', `Active hostile vectors: ${Array.from(activeIps).slice(0, 3).join(' | ')}`);
        } else {
          pushLog('INFO', 'Perimeter telemetry nominal. Sensor array primed for incoming stealth threats.');
        }
        syncHudSnapshot();
        return;
      }

      // 2. TRACE <NODE> COMMAND
      if (verb === 'trace') {
        const nodeId = resolveNodeId(arg);
        if (!nodeId) {
          pushLog(
            'WARN',
            `Unknown node "${arg}". Valid nodes: ${INITIAL_NODES.map((n) => n.id).join(', ')}`
          );
          return;
        }
        sim.selectedNodeId = nodeId;
        const node = sim.nodes[nodeId];

        const matchingPkts = sim.packets.filter(
          (p) => p.kind === 'hostile' && (p.targetId === nodeId || p.route.includes(nodeId))
        );

        let foundIp = null;
        let foundSourceId = null;
        let foundAttack = null;

        if (matchingPkts.length > 0) {
          const pkt = matchingPkts[0];
          foundIp = pkt.sourceIp;
          foundSourceId = pkt.sourceId;
          foundAttack = pkt.attackName;
          pkt.stealth = false;
        } else if (node.lastAttackIp) {
          foundIp = node.lastAttackIp;
          foundAttack = node.lastAttackType || 'Intrusion';
          const srcEntry = Object.values(sim.rogueSources).find((s) => s.activeIp === foundIp);
          foundSourceId = srcEntry ? srcEntry.id : 'EXT-TOR-01';
        } else {
          const anyHostile = sim.packets.find((p) => p.kind === 'hostile');
          if (anyHostile) {
            foundIp = anyHostile.sourceIp;
            foundSourceId = anyHostile.sourceId;
            foundAttack = anyHostile.attackName;
          }
        }

        if (!foundIp) {
          pushLog('INFO', `[TRACE ${nodeId}] No active hostile packets detected on ${nodeId}.`);
          syncHudSnapshot();
          return;
        }

        sim.tracedIp = foundIp;
        sim.tracedSourceId = foundSourceId;
        sim.tracedTargetId = nodeId;
        sim.score += 25;
        audioRef.current?.playChirp();

        if (foundSourceId) {
          sim.beams.push({
            fromId: nodeId,
            toId: foundSourceId,
            color: '#F59E0B',
            life: 1.6,
            maxLife: 1.6,
            width: 3
          });
        }

        pushLog(
          'SUCCESS',
          `[TRACE COMPLETE] ${nodeId} targeted by ${foundAttack} from origin IP ${foundIp}. Run "block ${foundIp}"!`
        );
        syncHudSnapshot();
        return;
      }

      // 3. BLOCK <IP> COMMAND
      if (verb === 'block') {
        const cost = COMMAND_COSTS.block;
        let targetIp = arg.trim();

        if (!targetIp) {
          if (sim.tracedIp) {
            targetIp = sim.tracedIp;
          } else {
            const visibleHostile = sim.packets.find(
              (p) => p.kind === 'hostile' && (!p.stealth || sim.revealTimer > 0)
            );
            if (visibleHostile) targetIp = visibleHostile.sourceIp;
          }
        }

        if (!targetIp) {
          pushLog('WARN', 'Specify an attacker IP (e.g. "block 185.220.101.44") or run "trace" first.');
          return;
        }

        if (sim.credits < cost) {
          pushLog('WARN', `Insufficient credits for BLOCK (${cost} CR required).`);
          audioRef.current?.playAlertBeep();
          return;
        }

        const matchedSource = Object.values(sim.rogueSources).find(
          (src) => src.activeIp === targetIp
        );
        const matchingPackets = sim.packets.filter(
          (p) => p.kind === 'hostile' && p.sourceIp === targetIp
        );

        if (!matchedSource && matchingPackets.length === 0) {
          pushLog('WARN', `IP ${targetIp} not found in active perimeter ingress tables.`);
          return;
        }

        sim.credits -= cost;
        audioRef.current?.playLaserZap();

        if (matchedSource) {
          matchedSource.blockedTimer = 20;
          sim.shockwaves.push({
            nodeId: matchedSource.id,
            radius: 10,
            maxRadius: 95,
            alpha: 1,
            color: themeRef.current.accent
          });
          sim.beams.push({
            fromId: 'EDGE-GW',
            toId: matchedSource.id,
            color: themeRef.current.accent,
            life: 0.9,
            maxLife: 0.9,
            width: 4
          });
        }

        let destroyed = 0;
        sim.packets = sim.packets.filter((p) => {
          if (p.kind === 'hostile' && p.sourceIp === targetIp) {
            destroyed += 1;
            return false;
          }
          return true;
        });

        const bounty = Math.min(24, destroyed * 4);
        sim.credits += bounty;
        sim.threatsBlocked += Math.max(1, destroyed);
        sim.score += 120 + destroyed * 25;

        if (sim.tracedIp === targetIp) {
          sim.tracedIp = null;
        }

        pushLog(
          'SUCCESS',
          `[FIREWALL NULL-ROUTE] Blocked ${targetIp} (-${cost} CR). Vaporized ${destroyed} packets (+${bounty} CR bounty).`
        );
        syncHudSnapshot();
        return;
      }

      // 4. PATCH <NODE> COMMAND
      if (verb === 'patch') {
        const cost = COMMAND_COSTS.patch;
        const nodeId = resolveNodeId(arg);
        if (!nodeId) {
          pushLog('WARN', `Unknown node "${arg}".`);
          return;
        }
        if (sim.credits < cost) {
          pushLog('WARN', `Insufficient credits for PATCH (${cost} CR required).`);
          audioRef.current?.playAlertBeep();
          return;
        }

        const node = sim.nodes[nodeId];
        sim.credits -= cost;
        const prevHp = Math.round(node.hp);
        node.hp = Math.min(node.maxHp, node.hp + 35);
        node.infected = false;
        node.infectionTimer = 0;
        node.shieldTimer = 14;
        sim.score += 75;
        audioRef.current?.playChirp();

        sim.shockwaves.push({
          nodeId,
          radius: 8,
          maxRadius: 72,
          alpha: 1,
          color: themeRef.current.secondary
        });

        pushLog(
          'SUCCESS',
          `[PATCH APPLIED] ${nodeId} hardened (-${cost} CR): Integrity ${prevHp}% -> ${Math.round(
            node.hp
          )}%, malware purged, 14s armor active.`
        );
        syncHudSnapshot();
        return;
      }

      // 5. ISOLATE / RESTORE <NODE> COMMAND
      if (verb === 'isolate' || verb === 'quarantine') {
        const cost = COMMAND_COSTS.isolate;
        const nodeId = resolveNodeId(arg);
        if (!nodeId) {
          pushLog('WARN', `Unknown node "${arg}".`);
          return;
        }
        const node = sim.nodes[nodeId];
        if (node.isolated) {
          pushLog('INFO', `${nodeId} is already isolated. Use "restore ${nodeId}" to reconnect.`);
          return;
        }
        if (sim.credits < cost) {
          pushLog('WARN', `Insufficient credits for ISOLATE (${cost} CR required).`);
          audioRef.current?.playAlertBeep();
          return;
        }
        sim.credits -= cost;
        node.isolated = true;
        sim.score += 45;
        audioRef.current?.playChirp();

        pushLog(
          'SUCCESS',
          `[QUARANTINE ACTIVE] ${nodeId} isolated (-${cost} CR). Lateral worm propagation blocked.`
        );
        syncHudSnapshot();
        return;
      }

      if (verb === 'restore' || verb === 'reconnect') {
        const nodeId = resolveNodeId(arg);
        if (!nodeId) {
          pushLog('WARN', `Unknown node "${arg}".`);
          return;
        }
        const node = sim.nodes[nodeId];
        if (!node.isolated) {
          pushLog('INFO', `${nodeId} is already online in the mesh.`);
          return;
        }
        node.isolated = false;
        audioRef.current?.playChirp();
        pushLog('SUCCESS', `[MESH RESTORED] ${nodeId} reconnected to production fiber routing.`);
        syncHudSnapshot();
        return;
      }

      // 6. PURGE (EMP FIREWALL SCRUB) COMMAND
      if (verb === 'purge' || verb === 'emp') {
        const cost = COMMAND_COSTS.purge;
        if (sim.credits < cost) {
          pushLog('WARN', `Insufficient credits for EMP PURGE (${cost} CR required).`);
          audioRef.current?.playAlertBeep();
          return;
        }
        sim.credits -= cost;
        audioRef.current?.playLaserZap();

        let scrubbed = 0;
        sim.packets = sim.packets.filter((p) => {
          if (p.kind === 'hostile') {
            scrubbed += 1;
            return false;
          }
          return true;
        });

        Object.values(sim.nodes).forEach((n) => {
          n.infected = false;
          n.infectionTimer = 0;
        });

        sim.shockwaves.push({
          nodeId: 'API-MESH',
          radius: 12,
          maxRadius: 420,
          alpha: 1,
          color: themeRef.current.accent
        });

        sim.threatsBlocked += scrubbed;
        sim.score += 200 + scrubbed * 20;

        pushLog(
          'SUCCESS',
          `[EMP FIREWALL SCRUB] Network purged (-${cost} CR)! Vaporized ${scrubbed} hostile packets & cleansed active worms.`
        );
        syncHudSnapshot();
        return;
      }

      pushLog('WARN', `Unrecognized command "${verb}". Type "help" to view available SOC commands.`);
    },
    [pushLog, resolveNodeId, syncHudSnapshot]
  );

  // Switch scenario cleanly
  const handleScenarioChange = useCallback(
    (newScenarioId) => {
      setScenario(newScenarioId);
      setIsPaused(false);
      simRef.current = createInitialSimState(newScenarioId);
      const found = SCENARIOS.find((s) => s.id === newScenarioId);
      pushLog('INFO', `Loaded scenario: ${found ? found.label : newScenarioId}`);
      syncHudSnapshot();
    },
    [pushLog, syncHudSnapshot]
  );

  // Reboot simulation after Game Over or manual reset
  const handleReboot = useCallback(() => {
    setIsPaused(false);
    simRef.current = createInitialSimState(scenario);
    pushLog('SUCCESS', 'SOC defenses rebooted. Perimeter telemetry online.');
    syncHudSnapshot();
  }, [scenario, pushLog, syncHudSnapshot]);

  // Toggle Web Audio synthesizer
  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    audioRef.current?.setEnabled(next);
  };

  // Global keyboard shortcut: press "/" to focus SOC terminal
  useEffect(() => {
    const onGlobalKey = (e) => {
      if (
        e.key === '/' &&
        document.activeElement !== terminalInputRef.current &&
        !exportModalOpen
      ) {
        e.preventDefault();
        terminalInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [exportModalOpen]);

  /**
   * ==========================================================================
   * DECOUPLED 60FPS SIMULATION & HIGH-DPI HTML5 CANVAS RENDER LOOP
   * ==========================================================================
   */
  useEffect(() => {
    let rafId = 0;
    let lastTimestamp = performance.now();
    let hudSyncAccumulator = 0;

    const spawnHostilePacket = (sim) => {
      const availableSources = Object.values(sim.rogueSources).filter(
        (src) => src.blockedTimer <= 0
      );
      if (availableSources.length === 0) return;

      const source = availableSources[Math.floor(Math.random() * availableSources.length)];

      let pool = ['ddos', 'sqli', 'ssh', 'ransomware', 'zeroday'];
      if (sim.scenario === 'ddos') {
        pool = ['ddos', 'ddos', 'ddos', 'ssh'];
      } else if (sim.scenario === 'ransomware') {
        pool = ['ransomware', 'ransomware', 'sqli', 'ssh'];
      } else if (sim.scenario === 'zeroday') {
        pool = ['zeroday', 'zeroday', 'sqli', 'ransomware'];
      } else {
        if (sim.wave === 1) pool = ['ssh', 'ddos', 'sqli'];
        else if (sim.wave === 2) pool = ['ddos', 'sqli', 'ssh', 'ransomware'];
      }

      const typeKey = pool[Math.floor(Math.random() * pool.length)];
      const spec = ATTACK_CATALOG[typeKey];
      const targetId = spec.targets[Math.floor(Math.random() * spec.targets.length)];
      const route = findShortestRoute(source.id, targetId);
      const waveSpeedBoost = 1 + Math.min(0.45, (sim.wave - 1) * 0.06);

      sim.packets.push({
        id: `pkt-${Math.random().toString(36).slice(2, 9)}`,
        kind: 'hostile',
        attackType: typeKey,
        attackName: spec.name,
        sourceId: source.id,
        sourceIp: source.activeIp,
        targetId,
        route,
        legIndex: 0,
        legProgress: 0,
        speed: spec.speed * waveSpeedBoost,
        damage: spec.damage,
        stealth: spec.stealth,
        infects: spec.infects,
        colorKey: spec.colorKey
      });
    };

    const spawnBenignPacket = (sim) => {
      const internalIds = INITIAL_NODES.filter((n) => !sim.nodes[n.id]?.isolated).map((n) => n.id);
      if (internalIds.length < 2) return;
      const startId = 'EDGE-GW';
      if (sim.nodes[startId]?.isolated) return;
      const endId = internalIds[Math.floor(Math.random() * internalIds.length)];
      if (startId === endId) return;
      const route = findShortestRoute(startId, endId);

      sim.packets.push({
        id: `ben-${Math.random().toString(36).slice(2, 9)}`,
        kind: 'benign',
        route,
        legIndex: 0,
        legProgress: 0,
        speed: 0.42
      });
    };

    const tickAndRender = (now) => {
      const rawDt = (now - lastTimestamp) / 1000;
      lastTimestamp = now;
      const dt = Math.min(0.05, Math.max(0.001, rawDt));

      const sim = simRef.current;
      const activeTheme = themeRef.current;

      // ----------------------------------------------------------------------
      // 1. UPDATE SIMULATION PHYSICS
      // ----------------------------------------------------------------------
      if (!isPaused && !sim.gameOver) {
        sim.clock += dt;
        sim.waveTimer += dt;
        if (sim.revealTimer > 0) sim.revealTimer = Math.max(0, sim.revealTimer - dt);
        if (sim.alertBeepCooldown > 0) {
          sim.alertBeepCooldown = Math.max(0, sim.alertBeepCooldown - dt);
        }

        if (sim.radarPulse) {
          sim.radarPulse.progress += dt * 1.15;
          if (sim.radarPulse.progress >= 1) {
            sim.radarPulse = null;
          }
        }

        // Wave progression
        if (sim.waveTimer >= sim.waveDuration) {
          sim.waveTimer = 0;
          sim.wave += 1;
          const waveBonus = 35 + sim.wave * 5;
          sim.credits += waveBonus;
          sim.score += 250 * sim.wave;
          audioRef.current?.playWaveComplete();
          pushLog(
            'SUCCESS',
            `[WAVE ${sim.wave - 1} SURVIVED] Escalating to WAVE ${sim.wave} (+${waveBonus} CR defense grant).`
          );
        }

        // Passive credit generation from healthy SLA
        sim.creditTrickleTimer += dt;
        if (sim.creditTrickleTimer >= 2.2) {
          sim.creditTrickleTimer = 0;
          const trickle = sim.sla >= 80 ? 4 : sim.sla >= 50 ? 2 : 1;
          sim.credits += trickle;
          sim.score += 5;
        }

        // Rogue source blocked countdown & IP rotation upon unblock
        Object.values(sim.rogueSources).forEach((src) => {
          if (src.blockedTimer > 0) {
            src.blockedTimer = Math.max(0, src.blockedTimer - dt);
            if (src.blockedTimer === 0) {
              const nextIp =
                IP_OCTETS_POOL[Math.floor(Math.random() * IP_OCTETS_POOL.length)];
              src.activeIp = nextIp;
            }
          }
        });

        // Hostile packet spawning cadence
        const baseInterval =
          sim.scenario === 'ddos'
            ? Math.max(0.28, 0.72 - sim.wave * 0.05)
            : Math.max(0.45, 1.35 - sim.wave * 0.09);

        sim.spawnAccumulator += dt;
        if (sim.spawnAccumulator >= baseInterval) {
          sim.spawnAccumulator = 0;
          spawnHostilePacket(sim);
          if (sim.scenario === 'ddos' && Math.random() < 0.55) {
            spawnHostilePacket(sim);
          }
        }

        // Legitimate user traffic spawning
        sim.benignAccumulator += dt;
        if (sim.benignAccumulator >= 0.42) {
          sim.benignAccumulator = 0;
          spawnBenignPacket(sim);
        }

        // Update node timers, CPU/Mem telemetry, and lateral Ransomware worm spread
        let totalHp = 0;
        let offlineNodes = 0;

        Object.values(sim.nodes).forEach((node) => {
          if (node.shieldTimer > 0) node.shieldTimer = Math.max(0, node.shieldTimer - dt);
          if (node.hitFlash > 0) node.hitFlash = Math.max(0, node.hitFlash - dt * 2.2);

          if (node.hp > 0 && node.hp < 100 && !node.infected && !node.isolated) {
            node.hp = Math.min(100, node.hp + dt * 0.45);
          }

          if (node.infected && node.hp > 0) {
            node.hp = Math.max(0, node.hp - dt * 2.4);
            node.infectionTimer += dt;
            if (node.infectionTimer >= 4.2 && !node.isolated) {
              node.infectionTimer = 0;
              const neighbors = (ADJACENCY_MAP[node.id] || []).filter(
                (nid) => sim.nodes[nid] && !sim.nodes[nid].isolated && !sim.nodes[nid].infected
              );
              if (neighbors.length > 0) {
                const victimId = neighbors[Math.floor(Math.random() * neighbors.length)];
                sim.nodes[victimId].infected = true;
                sim.nodes[victimId].hitFlash = 1;
                sim.beams.push({
                  fromId: node.id,
                  toId: victimId,
                  color: '#F59E0B',
                  life: 1.1,
                  maxLife: 1.1,
                  width: 3
                });
                pushLog(
                  'CRIT',
                  `[WORM SPREAD] Ransomware jumped laterally from ${node.id} -> ${victimId}! Run "isolate ${victimId}" or "patch ${victimId}".`
                );
              }
            }
          }

          const targetCpu = node.isolated
            ? 6
            : node.infected
              ? 94
              : Math.min(
                  98,
                  22 + (100 - node.hp) * 0.65 + Math.sin(sim.clock * 2.5 + node.x * 10) * 6
                );
          node.cpu += (targetCpu - node.cpu) * Math.min(1, dt * 4);
          node.mem = Math.min(99, Math.max(12, 34 + (100 - node.hp) * 0.48));

          totalHp += node.hp;
          if (node.hp <= 0) offlineNodes += 1;
        });

        sim.sla = Math.max(0, (totalHp / (INITIAL_NODES.length * 100)) * 100);
        if (sim.sla > sim.peakSla) sim.peakSla = sim.sla;

        // Check Breach / Game Over condition
        if (sim.sla <= 26 || offlineNodes >= 4) {
          sim.gameOver = true;
          sim.breachReason =
            offlineNodes >= 4
              ? `${offlineNodes} core infrastructure servers knocked offline simultaneously.`
              : `Network SLA dropped below critical 26% threshold (${Math.round(sim.sla)}%).`;
          audioRef.current?.playAlertBeep();
          pushLog('CRIT', `[CRITICAL BREACH] ${sim.breachReason}`);
          syncHudSnapshot();
        }

        // Advance packets along fiber routes
        const survivingPackets = [];
        for (const pkt of sim.packets) {
          const fromNodeId = pkt.route[pkt.legIndex];
          const toNodeId = pkt.route[pkt.legIndex + 1];

          if (!fromNodeId || !toNodeId) continue;

          const nextNode = sim.nodes[toNodeId];
          if (nextNode && nextNode.isolated) {
            if (pkt.kind === 'hostile') {
              sim.threatsBlocked += 1;
              sim.score += 15;
              sim.shockwaves.push({
                nodeId: toNodeId,
                radius: 6,
                maxRadius: 34,
                alpha: 0.7,
                color: activeTheme.warning
              });
            }
            continue;
          }

          pkt.legProgress += pkt.speed * dt * 2.3;

          if (pkt.legProgress >= 1) {
            pkt.legProgress = 0;
            pkt.legIndex += 1;

            if (pkt.legIndex >= pkt.route.length - 1) {
              const destNode = sim.nodes[toNodeId];
              if (destNode) {
                if (pkt.kind === 'hostile') {
                  const mitigated = destNode.shieldTimer > 0 ? 0.35 : 1;
                  const dmg = pkt.damage * mitigated;
                  destNode.hp = Math.max(0, destNode.hp - dmg);
                  destNode.hitFlash = 1;
                  destNode.lastAttackIp = pkt.sourceIp;
                  destNode.lastAttackType = pkt.attackName;

                  if (pkt.infects && !destNode.isolated && destNode.shieldTimer <= 0) {
                    destNode.infected = true;
                  }

                  sim.shockwaves.push({
                    nodeId: destNode.id,
                    radius: 8,
                    maxRadius: 52,
                    alpha: 0.95,
                    color: activeTheme.danger
                  });

                  if (sim.alertBeepCooldown <= 0) {
                    sim.alertBeepCooldown = 2.4;
                    audioRef.current?.playAlertBeep();
                  }
                } else {
                  sim.score += 2;
                }
              }
              continue;
            }
          }

          survivingPackets.push(pkt);
        }
        sim.packets = survivingPackets;

        sim.beams = sim.beams
          .map((b) => ({ ...b, life: b.life - dt }))
          .filter((b) => b.life > 0);

        sim.shockwaves = sim.shockwaves
          .map((sw) => ({
            ...sw,
            radius: sw.radius + (sw.maxRadius - sw.radius) * Math.min(1, dt * 6),
            alpha: sw.alpha - dt * 1.15
          }))
          .filter((sw) => sw.alpha > 0.02);
      }

      // ----------------------------------------------------------------------
      // 2. HIGH-DPI HTML5 CANVAS RENDER PASS (60FPS CRISP VECTOR TELEMETRY)
      // ----------------------------------------------------------------------
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (canvas && container) {
        const rect = container.getBoundingClientRect();
        const width = Math.max(320, Math.floor(rect.width));
        const height = Math.max(260, Math.floor(rect.height));
        const dpr = Math.min(2, window.devicePixelRatio || 1);

        if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
          canvas.width = width * dpr;
          canvas.height = height * dpr;
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);

          // Deep War-Room Background
          ctx.fillStyle = activeTheme.bg;
          ctx.fillRect(0, 0, width, height);

          // Subtle Tactical Coordinate Grid
          ctx.strokeStyle = activeTheme.gridLine;
          ctx.lineWidth = 1;
          const gridStep = 36;
          for (let gx = 0; gx < width; gx += gridStep) {
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx, height);
            ctx.stroke();
          }
          for (let gy = 0; gy < height; gy += gridStep) {
            ctx.beginPath();
            ctx.moveTo(0, gy);
            ctx.lineTo(width, gy);
            ctx.stroke();
          }

          // Security Zone Boundary Dividers (Perimeter | DMZ | Core Vaults)
          const zone1X = width * 0.155;
          const zone2X = width * 0.485;
          ctx.save();
          ctx.setLineDash([4, 6]);
          ctx.strokeStyle = activeTheme.border;
          ctx.lineWidth = 1;
          [zone1X, zone2X].forEach((zx) => {
            ctx.beginPath();
            ctx.moveTo(zx, 26);
            ctx.lineTo(zx, height - 18);
            ctx.stroke();
          });
          ctx.restore();

          // Zone Headers
          ctx.fillStyle = activeTheme.muted;
          ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText('EXTERNAL WAN // THREAT INGRESS', 14, 18);
          ctx.fillText('DMZ & SECURITY MESH', zone1X + 14, 18);
          ctx.fillText('ZERO-TRUST CORE & DATA VAULTS', zone2X + 14, 18);

          const getPos = (id) => {
            const entity = sim.nodes[id] || sim.rogueSources[id];
            if (!entity) return { x: width * 0.5, y: height * 0.5 };
            return {
              x: entity.x * width,
              y: entity.y * height
            };
          };

          // Draw Fiber-Optic Network Links
          NETWORK_LINKS.forEach(([aId, bId]) => {
            const a = getPos(aId);
            const b = getPos(bId);
            const nodeA = sim.nodes[aId];
            const nodeB = sim.nodes[bId];
            const srcA = sim.rogueSources[aId];

            const isBlockedLink = srcA && srcA.blockedTimer > 0;
            const isIsolatedLink = (nodeA && nodeA.isolated) || (nodeB && nodeB.isolated);

            ctx.save();
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);

            if (isBlockedLink) {
              ctx.strokeStyle = activeTheme.dangerSoft;
              ctx.setLineDash([3, 5]);
              ctx.lineWidth = 1;
            } else if (isIsolatedLink) {
              ctx.strokeStyle = 'rgba(245, 158, 11, 0.25)';
              ctx.setLineDash([4, 4]);
              ctx.lineWidth = 1.2;
            } else {
              ctx.strokeStyle = activeTheme.border;
              ctx.lineWidth = 1.5;
            }
            ctx.stroke();
            ctx.restore();
          });

          // Draw Radar Scan Sweep Wave
          if (sim.radarPulse) {
            const origin = getPos('API-MESH');
            const maxR = Math.hypot(width, height) * 0.65;
            const r = sim.radarPulse.progress * maxR;
            ctx.save();
            ctx.beginPath();
            ctx.arc(origin.x, origin.y, r, 0, Math.PI * 2);
            ctx.strokeStyle = activeTheme.accent;
            ctx.globalAlpha = Math.max(0, 1 - sim.radarPulse.progress);
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.restore();
          }

          // Draw Expanding Shockwaves
          sim.shockwaves.forEach((sw) => {
            const pos = getPos(sw.nodeId);
            ctx.save();
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, sw.radius, 0, Math.PI * 2);
            ctx.strokeStyle = sw.color;
            ctx.globalAlpha = Math.max(0, sw.alpha);
            ctx.lineWidth = 2.2;
            ctx.stroke();
            ctx.restore();
          });

          // Draw Trace / Firewall Laser Beams
          sim.beams.forEach((b) => {
            const p1 = getPos(b.fromId);
            const p2 = getPos(b.toId);
            const ratio = Math.max(0, b.life / b.maxLife);
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = b.color;
            ctx.globalAlpha = ratio;
            ctx.lineWidth = b.width;
            ctx.shadowColor = b.color;
            ctx.shadowBlur = 12;
            ctx.stroke();
            ctx.restore();
          });

          // Draw Data Packets (Benign + Hostile)
          sim.packets.forEach((pkt) => {
            const fromId = pkt.route[pkt.legIndex];
            const toId = pkt.route[pkt.legIndex + 1];
            if (!fromId || !toId) return;
            const p1 = getPos(fromId);
            const p2 = getPos(toId);
            const px = p1.x + (p2.x - p1.x) * pkt.legProgress;
            const py = p1.y + (p2.y - p1.y) * pkt.legProgress;

            ctx.save();
            if (pkt.kind === 'benign') {
              ctx.fillStyle = activeTheme.secondary;
              ctx.globalAlpha = 0.72;
              ctx.beginPath();
              ctx.arc(px, py, 2.4, 0, Math.PI * 2);
              ctx.fill();
            } else {
              const isStealthHidden = pkt.stealth && sim.revealTimer <= 0;
              const isTraced = sim.tracedIp && pkt.sourceIp === sim.tracedIp;
              const pktColor = isTraced
                ? activeTheme.warning
                : pkt.colorKey === 'warning'
                  ? activeTheme.warning
                  : activeTheme.danger;

              ctx.globalAlpha = isStealthHidden ? 0.14 : 0.95;
              ctx.fillStyle = pktColor;
              ctx.shadowColor = pktColor;
              ctx.shadowBlur = isStealthHidden ? 0 : 9;

              const size = isTraced ? 5.2 : 4.2;
              ctx.beginPath();
              ctx.moveTo(px + size, py);
              ctx.lineTo(px, py - size * 0.75);
              ctx.lineTo(px - size, py);
              ctx.lineTo(px, py + size * 0.75);
              ctx.closePath();
              ctx.fill();

              if (isTraced && !isStealthHidden) {
                ctx.strokeStyle = '#FFFFFF';
                ctx.lineWidth = 1;
                ctx.stroke();
              }
            }
            ctx.restore();
          });

          // Draw 4 External Rogue Attacker Entry Points
          Object.values(sim.rogueSources).forEach((src) => {
            const pos = getPos(src.id);
            const isBlocked = src.blockedTimer > 0;
            const isTraced = sim.tracedIp === src.activeIp;
            const color = isBlocked
              ? activeTheme.muted
              : isTraced
                ? activeTheme.warning
                : activeTheme.danger;

            ctx.save();
            ctx.translate(pos.x, pos.y);
            ctx.strokeStyle = color;
            ctx.fillStyle = activeTheme.panel;
            ctx.lineWidth = isTraced ? 2.4 : 1.6;
            ctx.beginPath();
            ctx.moveTo(0, -14);
            ctx.lineTo(14, 0);
            ctx.lineTo(0, 14);
            ctx.lineTo(-14, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.fillStyle = isBlocked ? activeTheme.muted : activeTheme.text;
            ctx.fillText(src.activeIp, 0, 25);

            ctx.font = '700 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.fillStyle = isBlocked ? activeTheme.accent : color;
            ctx.fillText(
              isBlocked ? `BLOCKED (${Math.ceil(src.blockedTimer)}s)` : src.label,
              0,
              -19
            );
            ctx.restore();
          });

          // Draw 9 Core Infrastructure Server Nodes
          Object.values(sim.nodes).forEach((node) => {
            const pos = getPos(node.id);
            const isSelected = sim.selectedNodeId === node.id;
            const hpRatio = node.hp / node.maxHp;

            let statusColor = activeTheme.accent;
            if (node.hp <= 0) statusColor = activeTheme.danger;
            else if (node.infected) statusColor = activeTheme.warning;
            else if (hpRatio < 0.5) statusColor = activeTheme.danger;
            else if (node.isolated) statusColor = activeTheme.warning;

            ctx.save();
            ctx.translate(pos.x, pos.y);

            // Rotating Tactical Reticle for Selected Node
            if (isSelected) {
              ctx.save();
              ctx.rotate(sim.clock * 1.1);
              ctx.strokeStyle = activeTheme.accent;
              ctx.lineWidth = 1.6;
              ctx.setLineDash([8, 6]);
              ctx.beginPath();
              ctx.arc(0, 0, 31, 0, Math.PI * 2);
              ctx.stroke();
              ctx.restore();
            }

            // Shield Armor Ring if patched recently
            if (node.shieldTimer > 0) {
              ctx.strokeStyle = activeTheme.secondary;
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.arc(0, 0, 26, 0, Math.PI * 2);
              ctx.stroke();
            }

            // Node Hexagon Housing
            const r = 21;
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
              const angle = (Math.PI / 3) * i - Math.PI / 6;
              const hx = Math.cos(angle) * r;
              const hy = Math.sin(angle) * r;
              if (i === 0) ctx.moveTo(hx, hy);
              else ctx.lineTo(hx, hy);
            }
            ctx.closePath();

            ctx.fillStyle =
              node.hitFlash > 0.1
                ? activeTheme.dangerSoft
                : isSelected
                  ? activeTheme.panelAlt
                  : activeTheme.panel;
            ctx.fill();

            ctx.strokeStyle = statusColor;
            ctx.lineWidth = isSelected ? 2.5 : 1.8;
            ctx.stroke();

            // Integrity Arc Ring inside Hexagon
            ctx.beginPath();
            ctx.arc(0, 0, 14, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * hpRatio);
            ctx.strokeStyle = statusColor;
            ctx.lineWidth = 2.6;
            ctx.stroke();

            // Node Integrity % Center Readout
            ctx.fillStyle = activeTheme.text;
            ctx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(node.hp <= 0 ? 'DOWN' : `${Math.round(node.hp)}%`, 0, 0);

            // Node Hostname Badge below
            ctx.textBaseline = 'alphabetic';
            ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.fillStyle = isSelected ? activeTheme.accent : activeTheme.text;
            ctx.fillText(node.id, 0, 35);

            // Status Tag (ISOLATED / INFECTED)
            if (node.isolated || node.infected) {
              ctx.font = '700 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
              ctx.fillStyle = node.infected ? activeTheme.danger : activeTheme.warning;
              ctx.fillText(node.infected ? 'WORM INFECTED' : 'ISOLATED', 0, -27);
            }

            ctx.restore();
          });

          ctx.restore();
        }
      }

      // ----------------------------------------------------------------------
      // 3. THROTTLED HUD STATE SYNC (~120MS)
      // ----------------------------------------------------------------------
      hudSyncAccumulator += dt;
      if (hudSyncAccumulator >= 0.12) {
        hudSyncAccumulator = 0;
        syncHudSnapshot();
      }

      rafId = requestAnimationFrame(tickAndRender);
    };

    rafId = requestAnimationFrame(tickAndRender);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, pushLog, syncHudSnapshot]);

  // Handle clicking on canvas to select server nodes or rogue attacker IPs
  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const sim = simRef.current;

    let closestNode = null;
    let minDist = 36;
    Object.values(sim.nodes).forEach((node) => {
      const nx = node.x * rect.width;
      const ny = node.y * rect.height;
      const dist = Math.hypot(clickX - nx, clickY - ny);
      if (dist < minDist) {
        minDist = dist;
        closestNode = node;
      }
    });

    if (closestNode) {
      sim.selectedNodeId = closestNode.id;
      audioRef.current?.playChirp();
      syncHudSnapshot();
      return;
    }

    Object.values(sim.rogueSources).forEach((src) => {
      const sx = src.x * rect.width;
      const sy = src.y * rect.height;
      const dist = Math.hypot(clickX - sx, clickY - sy);
      if (dist < 28) {
        sim.tracedIp = src.activeIp;
        sim.tracedSourceId = src.id;
        audioRef.current?.playChirp();
        pushLog('INFO', `[TARGET LOCK] Selected perimeter source ${src.label} (${src.activeIp}).`);
        syncHudSnapshot();
      }
    });
  };

  // Terminal Input Form Submit & History Navigation
  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    const val = cmdInput.trim();
    if (!val) return;
    setCmdHistory((prev) => [val, ...prev.slice(0, 29)]);
    setHistoryCursor(-1);
    setCmdInput('');
    executeSocCommand(val);
  };

  const handleTerminalKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(cmdHistory.length - 1, historyCursor + 1);
      setHistoryCursor(nextIdx);
      setCmdInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setCmdInput('');
      } else {
        const nextIdx = historyCursor - 1;
        setHistoryCursor(nextIdx);
        setCmdInput(cmdHistory[nextIdx]);
      }
    }
  };

  // Generate incident export payload for the modal
  const incidentExportPayload = JSON.stringify(
    {
      platform: 'CyberShield SOC v4.2',
      scenario,
      theme: theme.name,
      telemetry: {
        wave: hud.wave,
        slaPercent: hud.sla,
        credits: hud.credits,
        score: hud.score,
        highScore,
        threatsBlocked: hud.threatsBlocked,
        selectedNode: hud.selectedNodeId
      },
      activeThreats: hud.liveThreats,
      recentTerminalLogs: terminalLogs.slice(-12)
    },
    null,
    2
  );

  const handleCopyExport = () => {
    navigator.clipboard?.writeText(incidentExportPayload).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const selNode = hud.selectedNode;

  return (
    <div
      style={{
        backgroundColor: theme.bg,
        color: theme.text
      }}
      className="h-screen w-screen overflow-hidden flex flex-col font-mono select-none"
    >
      {/* ====================================================================
          TOP COMMAND BAR (LOGO, SCENARIOS, TELEMETRY, AUDIO, THEME, EXPORT)
      ==================================================================== */}
      <header
        style={{
          backgroundColor: theme.panel,
          borderColor: theme.border
        }}
        className="h-13 shrink-0 border-b px-3 flex items-center justify-between gap-2 overflow-hidden"
      >
        {/* Brand Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            style={{
              backgroundColor: theme.accentSoft,
              borderColor: theme.accent
            }}
            className="w-8 h-8 rounded-lg border flex items-center justify-center"
          >
            <Shield className="w-4 h-4" style={{ color: theme.accent }} />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold tracking-wider">CYBERSHIELD</span>
              <span
                style={{
                  backgroundColor: theme.accentSoft,
                  color: theme.accent
                }}
                className="px-1.5 py-0.2 rounded text-[10px] font-bold"
              >
                SOC
              </span>
            </div>
            <div style={{ color: theme.muted }} className="text-[10px] hidden xl:block">
              LIVE NETWORK WAR-ROOM
            </div>
          </div>
        </div>

        {/* 4 Playable Cyber-Defense Scenario Pills */}
        <div className="flex items-center gap-1 overflow-hidden">
          {SCENARIOS.map((sc) => {
            const active = scenario === sc.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleScenarioChange(sc.id)}
                title={sc.description}
                style={{
                  backgroundColor: active ? theme.accentSoft : theme.panelAlt,
                  borderColor: active ? theme.accent : theme.border,
                  color: active ? theme.accent : theme.muted
                }}
                className="px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-colors whitespace-nowrap"
              >
                <span className="hidden 2xl:inline">{sc.label}</span>
                <span className="2xl:hidden">{sc.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Live Telemetry Counters */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="px-2.5 py-1 rounded-md border flex items-center gap-3 text-xs tabular-nums"
          >
            <div>
              <span style={{ color: theme.muted }} className="text-[10px] mr-1">
                WAVE
              </span>
              <span style={{ color: theme.accent }} className="font-bold">
                {String(hud.wave).padStart(2, '0')}
              </span>
            </div>
            <div>
              <span style={{ color: theme.muted }} className="text-[10px] mr-1">
                SLA
              </span>
              <span
                style={{
                  color:
                    hud.sla > 70
                      ? theme.secondary
                      : hud.sla > 40
                        ? theme.warning
                        : theme.danger
                }}
                className="font-bold"
              >
                {hud.sla}%
              </span>
            </div>
            <div>
              <span style={{ color: theme.muted }} className="text-[10px] mr-1">
                CREDITS
              </span>
              <span style={{ color: theme.warning }} className="font-bold">
                {hud.credits} CR
              </span>
            </div>
            <div className="hidden md:block">
              <span style={{ color: theme.muted }} className="text-[10px] mr-1">
                SCORE
              </span>
              <span className="font-bold">{hud.score}</span>
            </div>
          </div>

          {/* Pause / Resume */}
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            title={isPaused ? 'Resume Simulation' : 'Pause Simulation'}
            style={{
              backgroundColor: isPaused ? theme.dangerSoft : theme.panelAlt,
              borderColor: isPaused ? theme.danger : theme.border,
              color: isPaused ? theme.danger : theme.text
            }}
            className="p-1.5 rounded-md border"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>

          {/* Web Audio Toggle */}
          <button
            type="button"
            onClick={handleToggleSound}
            title="Toggle Tactical Audio"
            style={{
              backgroundColor: soundOn ? theme.accentSoft : theme.panelAlt,
              borderColor: soundOn ? theme.accent : theme.border,
              color: soundOn ? theme.accent : theme.muted
            }}
            className="p-1.5 rounded-md border"
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          {/* Theme Color Swatches */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="hidden sm:flex items-center gap-1 p-1 rounded-md border"
          >
            {Object.values(THEMES).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeKey(t.id)}
                title={t.name}
                style={{
                  backgroundColor: t.accent,
                  outline: themeKey === t.id ? `2px solid ${theme.text}` : 'none'
                }}
                className="w-3.5 h-3.5 rounded-xs transition-transform hover:scale-110"
              />
            ))}
          </div>

          {/* Export Incident Log / JSX Modal Trigger */}
          <button
            type="button"
            onClick={() => setExportModalOpen(true)}
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border,
              color: theme.text
            }}
            className="px-2.5 py-1.5 rounded-md border text-[11px] font-semibold flex items-center gap-1 hover:opacity-90"
          >
            <Code2 className="w-3.5 h-3.5" style={{ color: theme.accent }} />
            <span className="hidden lg:inline">Export Log</span>
          </button>
        </div>
      </header>

      {/* ====================================================================
          MAIN WAR-ROOM WORKSPACE (68% LEFT CANVAS+TERMINAL | 32% RIGHT INSPECTOR)
      ==================================================================== */}
      <div className="flex-1 flex overflow-hidden">
        {/* LEFT COLUMN (68%): TOPOLOGY CANVAS + INTERACTIVE SOC TERMINAL */}
        <div
          className="w-full lg:w-[68%] flex flex-col border-r overflow-hidden"
          style={{ borderColor: theme.border }}
        >
          {/* Live Network Topology Canvas Stage */}
          <div ref={containerRef} className="relative flex-1 min-h-0 overflow-hidden">
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="w-full h-full block cursor-crosshair"
            />

            {/* Floating Top-Right Telemetry & Active Traced IP Pill */}
            <div className="absolute top-3 right-3 flex flex-wrap items-center justify-end gap-2 pointer-events-none">
              {hud.revealActive && (
                <div
                  style={{
                    backgroundColor: theme.accentSoft,
                    borderColor: theme.accent,
                    color: theme.accent
                  }}
                  className="px-2.5 py-1 rounded border text-[11px] font-bold flex items-center gap-1.5 backdrop-blur-xs"
                >
                  <Radio className="w-3.5 h-3.5 animate-pulse" />
                  <span>STEALTH RADAR ACTIVE</span>
                </div>
              )}

              {hud.tracedIp && (
                <div
                  style={{
                    backgroundColor: 'rgba(245, 158, 11, 0.18)',
                    borderColor: theme.warning,
                    color: theme.warning
                  }}
                  className="px-2.5 py-1 rounded border text-[11px] font-bold flex items-center gap-1.5 backdrop-blur-xs"
                >
                  <Crosshair className="w-3.5 h-3.5" />
                  <span>TRACED IP: {hud.tracedIp}</span>
                </div>
              )}

              <div
                style={{
                  backgroundColor: theme.panel,
                  borderColor: hud.activeThreats > 0 ? theme.danger : theme.border,
                  color: hud.activeThreats > 0 ? theme.danger : theme.secondary
                }}
                className="px-2.5 py-1 rounded border text-[11px] font-bold flex items-center gap-1.5"
              >
                <Activity className="w-3.5 h-3.5" />
                <span>ACTIVE THREATS: {hud.activeThreats}</span>
              </div>
            </div>

            {/* Bottom-Left Canvas Hint */}
            <div
              style={{ color: theme.muted }}
              className="absolute bottom-2 left-3 text-[10px] pointer-events-none"
            >
              CLICK ANY SERVER NODE TO INSPECT • PRESS &quot;/&quot; TO FOCUS TERMINAL
            </div>

            {/* Paused Overlay */}
            {isPaused && !hud.gameOver && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center z-20">
                <div
                  style={{
                    backgroundColor: theme.panel,
                    borderColor: theme.accent
                  }}
                  className="p-6 rounded-xl border text-center space-y-3 max-w-xs"
                >
                  <div className="text-base font-bold tracking-wider" style={{ color: theme.accent }}>
                    SIMULATION PAUSED
                  </div>
                  <p style={{ color: theme.muted }} className="text-xs">
                    Inspect network topology or resume live defense operations.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsPaused(false)}
                    style={{
                      backgroundColor: theme.accent,
                      color: theme.bg
                    }}
                    className="px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>RESUME DEFENSE</span>
                  </button>
                </div>
              </div>
            )}

            {/* Game Over / System Breached Overlay */}
            {hud.gameOver && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center z-30 p-4">
                <div
                  style={{
                    backgroundColor: theme.panel,
                    borderColor: theme.danger
                  }}
                  className="w-full max-w-md rounded-2xl border-2 p-6 space-y-4 shadow-2xl"
                >
                  <div className="flex items-center gap-3">
                    <div
                      style={{
                        backgroundColor: theme.dangerSoft,
                        color: theme.danger
                      }}
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    >
                      <ShieldAlert className="w-6 h-6" />
                    </div>
                    <div>
                      <div
                        style={{ color: theme.danger }}
                        className="text-lg font-bold tracking-wider"
                      >
                        SYSTEM BREACHED
                      </div>
                      <p style={{ color: theme.muted }} className="text-xs">
                        {hud.breachReason}
                      </p>
                    </div>
                  </div>

                  {/* Final Mission Debrief Stats */}
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    {[
                      { label: 'WAVES SURVIVED', val: hud.wave },
                      { label: 'THREATS BLOCKED', val: hud.threatsBlocked },
                      { label: 'FINAL SCORE', val: hud.score },
                      { label: 'ALL-TIME BEST', val: Math.max(highScore, hud.score) }
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        style={{
                          backgroundColor: theme.panelAlt,
                          borderColor: theme.border
                        }}
                        className="p-3 rounded-lg border"
                      >
                        <div style={{ color: theme.muted }} className="text-[10px]">
                          {stat.label}
                        </div>
                        <div
                          style={{ color: theme.text }}
                          className="text-lg font-bold tabular-nums mt-0.5"
                        >
                          {stat.val}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleReboot}
                    style={{
                      backgroundColor: theme.accent,
                      color: theme.bg
                    }}
                    className="w-full py-3 rounded-xl text-xs font-bold tracking-wider flex items-center justify-center gap-2 hover:opacity-95"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>REBOOT & PLAY AGAIN</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Bottom-Left: Interactive SOC Command Terminal */}
          <div
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border
            }}
            className="h-[215px] shrink-0 border-t flex flex-col overflow-hidden"
          >
            {/* Terminal Header + Clickable Quick-Command Chips */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="px-3 py-1.5 border-b flex items-center justify-between gap-2 shrink-0 overflow-hidden"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold shrink-0">
                <Terminal className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                <span>SOC TERMINAL</span>
              </div>

              <div className="flex items-center gap-1 overflow-hidden">
                {[
                  { label: 'scan', cmd: 'scan' },
                  { label: `trace ${hud.selectedNodeId}`, cmd: `trace ${hud.selectedNodeId}` },
                  {
                    label: hud.tracedIp ? `block ${hud.tracedIp}` : 'block',
                    cmd: hud.tracedIp ? `block ${hud.tracedIp}` : 'block'
                  },
                  { label: `patch ${hud.selectedNodeId}`, cmd: `patch ${hud.selectedNodeId}` },
                  {
                    label: selNode?.isolated
                      ? `restore ${hud.selectedNodeId}`
                      : `isolate ${hud.selectedNodeId}`,
                    cmd: selNode?.isolated
                      ? `restore ${hud.selectedNodeId}`
                      : `isolate ${hud.selectedNodeId}`
                  },
                  { label: 'purge', cmd: 'purge' }
                ].map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => executeSocCommand(chip.cmd)}
                    style={{
                      backgroundColor: theme.panel,
                      borderColor: theme.border,
                      color: theme.accent
                    }}
                    className="px-2 py-0.5 rounded border text-[10.5px] font-semibold hover:opacity-85 whitespace-nowrap"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Terminal Log Output */}
            <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 text-[11.5px] leading-snug select-text">
              {terminalLogs.map((entry) => {
                let textColor = theme.text;
                if (entry.type === 'SUCCESS') textColor = theme.secondary;
                else if (entry.type === 'WARN') textColor = theme.warning;
                else if (entry.type === 'CRIT') textColor = theme.danger;
                else if (entry.type === 'CMD') textColor = theme.accent;

                return (
                  <div key={entry.id} className="flex items-start gap-2">
                    <span style={{ color: theme.muted }} className="shrink-0 text-[10.5px]">
                      [{entry.time}]
                    </span>
                    <span style={{ color: textColor }} className="break-all">
                      {entry.text}
                    </span>
                  </div>
                );
              })}
              <div ref={terminalEndRef} />
            </div>

            {/* Command Line Input Bar */}
            <form
              onSubmit={handleTerminalSubmit}
              style={{
                backgroundColor: theme.bg,
                borderColor: theme.border
              }}
              className="px-3 py-1.5 border-t flex items-center gap-2 shrink-0"
            >
              <span style={{ color: theme.accent }} className="text-xs font-bold shrink-0">
                root@cybershield:~#
              </span>
              <input
                ref={terminalInputRef}
                type="text"
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                onKeyDown={handleTerminalKeyDown}
                placeholder='Enter command: help, scan, trace <node>, block <ip>, patch <node>, isolate <node>, purge...'
                style={{ color: theme.text }}
                className="flex-1 bg-transparent text-xs outline-none placeholder:opacity-40"
              />
              <button
                type="submit"
                style={{
                  backgroundColor: theme.accentSoft,
                  color: theme.accent,
                  borderColor: theme.accent
                }}
                className="px-2.5 py-0.5 rounded border text-[10.5px] font-bold"
              >
                EXEC
              </button>
            </form>
          </div>
        </div>

        {/* ==================================================================
            RIGHT TACTICAL INSPECTOR (32%): NODE TELEMETRY, DECK & THREAT FEED
        ================================================================== */}
        <aside
          style={{ backgroundColor: theme.panel }}
          className="hidden lg:flex w-[32%] flex-col overflow-hidden"
        >
          {/* 1. Selected Server Node Telemetry Card */}
          <div
            style={{ borderColor: theme.border }}
            className="p-3.5 border-b space-y-3 shrink-0"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4" style={{ color: theme.accent }} />
                <div>
                  <div className="text-xs font-bold tracking-wider">
                    {selNode ? selNode.id : 'EDGE-GW'}
                  </div>
                  <div style={{ color: theme.muted }} className="text-[10.5px]">
                    {selNode ? selNode.role : 'Perimeter Gateway'}
                  </div>
                </div>
              </div>

              {selNode && (
                <span
                  style={{
                    backgroundColor:
                      selNode.hp <= 0
                        ? theme.dangerSoft
                        : selNode.infected
                          ? 'rgba(245, 158, 11, 0.2)'
                          : selNode.isolated
                            ? 'rgba(245, 158, 11, 0.16)'
                            : theme.accentSoft,
                    color:
                      selNode.hp <= 0
                        ? theme.danger
                        : selNode.infected || selNode.isolated
                          ? theme.warning
                          : theme.accent
                  }}
                  className="px-2 py-0.5 rounded text-[10px] font-bold"
                >
                  {selNode.hp <= 0
                    ? 'OFFLINE'
                    : selNode.infected
                      ? 'INFECTED'
                      : selNode.isolated
                        ? 'ISOLATED'
                        : selNode.shieldTimer > 0
                          ? `ARMORED ${Math.ceil(selNode.shieldTimer)}s`
                          : 'ONLINE'}
                </span>
              )}
            </div>

            {/* Integrity Bar */}
            {selNode && (
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] tabular-nums">
                  <span style={{ color: theme.muted }}>NODE INTEGRITY</span>
                  <span
                    style={{
                      color:
                        selNode.hp > 60
                          ? theme.secondary
                          : selNode.hp > 30
                            ? theme.warning
                            : theme.danger
                    }}
                    className="font-bold"
                  >
                    {Math.round(selNode.hp)}%
                  </span>
                </div>
                <div
                  style={{ backgroundColor: theme.bg }}
                  className="w-full h-2 rounded-full overflow-hidden"
                >
                  <div
                    style={{
                      width: `${Math.round(selNode.hp)}%`,
                      backgroundColor:
                        selNode.hp > 60
                          ? theme.secondary
                          : selNode.hp > 30
                            ? theme.warning
                            : theme.danger
                    }}
                    className="h-full transition-all duration-150"
                  />
                </div>
              </div>
            )}

            {/* CPU / Memory / Last Attack IP */}
            {selNode && (
              <div className="grid grid-cols-3 gap-2 text-[11px] tabular-nums">
                <div
                  style={{
                    backgroundColor: theme.panelAlt,
                    borderColor: theme.border
                  }}
                  className="p-2 rounded border"
                >
                  <div style={{ color: theme.muted }} className="text-[9.5px] flex items-center gap-1">
                    <Cpu className="w-3 h-3" /> CPU
                  </div>
                  <div className="font-bold mt-0.5">{Math.round(selNode.cpu)}%</div>
                </div>
                <div
                  style={{
                    backgroundColor: theme.panelAlt,
                    borderColor: theme.border
                  }}
                  className="p-2 rounded border"
                >
                  <div style={{ color: theme.muted }} className="text-[9.5px] flex items-center gap-1">
                    <Wifi className="w-3 h-3" /> MEM
                  </div>
                  <div className="font-bold mt-0.5">{Math.round(selNode.mem)}%</div>
                </div>
                <div
                  style={{
                    backgroundColor: theme.panelAlt,
                    borderColor: theme.border
                  }}
                  className="p-2 rounded border overflow-hidden"
                >
                  <div style={{ color: theme.muted }} className="text-[9.5px]">
                    LAST SRC
                  </div>
                  <div
                    style={{ color: selNode.lastAttackIp ? theme.warning : theme.muted }}
                    className="font-bold mt-0.5 truncate text-[10px]"
                  >
                    {selNode.lastAttackIp || 'NONE'}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. One-Click Blue-Team Defense Action Deck */}
          <div
            style={{ borderColor: theme.border }}
            className="p-3.5 border-b space-y-2 shrink-0"
          >
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span style={{ color: theme.muted }}>1-CLICK TACTICAL DECK</span>
              <span style={{ color: theme.accent }}>TARGET: {hud.selectedNodeId}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {/* Scan Subnet */}
              <button
                type="button"
                onClick={() => executeSocCommand('scan')}
                style={{
                  backgroundColor: theme.panelAlt,
                  borderColor: theme.border,
                  color: theme.text
                }}
                className="p-2 rounded-lg border text-left hover:opacity-90 transition-opacity"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1">
                    <Radio className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                    Scan Subnet
                  </span>
                  <span style={{ color: theme.warning }} className="text-[10px]">
                    15 CR
                  </span>
                </div>
                <div style={{ color: theme.muted }} className="text-[10px] mt-0.5">
                  Reveal stealth Zero-Days
                </div>
              </button>

              {/* Trace Attack */}
              <button
                type="button"
                onClick={() => executeSocCommand(`trace ${hud.selectedNodeId}`)}
                style={{
                  backgroundColor: theme.panelAlt,
                  borderColor: theme.border,
                  color: theme.text
                }}
                className="p-2 rounded-lg border text-left hover:opacity-90 transition-opacity"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1">
                    <Crosshair className="w-3.5 h-3.5" style={{ color: theme.warning }} />
                    Trace Attack
                  </span>
                  <span style={{ color: theme.secondary }} className="text-[10px]">
                    FREE
                  </span>
                </div>
                <div style={{ color: theme.muted }} className="text-[10px] mt-0.5">
                  Lock origin attacker IP
                </div>
              </button>

              {/* Block Source IP */}
              <button
                type="button"
                onClick={() =>
                  executeSocCommand(hud.tracedIp ? `block ${hud.tracedIp}` : 'block')
                }
                style={{
                  backgroundColor: hud.tracedIp ? theme.dangerSoft : theme.panelAlt,
                  borderColor: hud.tracedIp ? theme.danger : theme.border,
                  color: theme.text
                }}
                className="p-2 rounded-lg border text-left hover:opacity-90 transition-opacity"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" style={{ color: theme.danger }} />
                    Block IP
                  </span>
                  <span style={{ color: theme.warning }} className="text-[10px]">
                    25 CR
                  </span>
                </div>
                <div style={{ color: theme.muted }} className="text-[10px] mt-0.5 truncate">
                  {hud.tracedIp ? hud.tracedIp : 'Null-route active IP'}
                </div>
              </button>

              {/* Patch Node +35% */}
              <button
                type="button"
                onClick={() => executeSocCommand(`patch ${hud.selectedNodeId}`)}
                style={{
                  backgroundColor: theme.panelAlt,
                  borderColor: theme.border,
                  color: theme.text
                }}
                className="p-2 rounded-lg border text-left hover:opacity-90 transition-opacity"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5" style={{ color: theme.secondary }} />
                    Patch +35%
                  </span>
                  <span style={{ color: theme.warning }} className="text-[10px]">
                    30 CR
                  </span>
                </div>
                <div style={{ color: theme.muted }} className="text-[10px] mt-0.5">
                  Repair & add 14s armor
                </div>
              </button>

              {/* Isolate / Restore */}
              <button
                type="button"
                onClick={() =>
                  executeSocCommand(
                    selNode?.isolated
                      ? `restore ${hud.selectedNodeId}`
                      : `isolate ${hud.selectedNodeId}`
                  )
                }
                style={{
                  backgroundColor: theme.panelAlt,
                  borderColor: selNode?.isolated ? theme.warning : theme.border,
                  color: theme.text
                }}
                className="p-2 rounded-lg border text-left hover:opacity-90 transition-opacity"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1">
                    {selNode?.isolated ? (
                      <Unlock className="w-3.5 h-3.5" style={{ color: theme.secondary }} />
                    ) : (
                      <Lock className="w-3.5 h-3.5" style={{ color: theme.warning }} />
                    )}
                    {selNode?.isolated ? 'Restore Node' : 'Isolate Node'}
                  </span>
                  <span style={{ color: theme.warning }} className="text-[10px]">
                    {selNode?.isolated ? 'FREE' : '10 CR'}
                  </span>
                </div>
                <div style={{ color: theme.muted }} className="text-[10px] mt-0.5">
                  {selNode?.isolated ? 'Reconnect to mesh' : 'Stop worm spread'}
                </div>
              </button>

              {/* EMP Firewall Scrub */}
              <button
                type="button"
                onClick={() => executeSocCommand('purge')}
                style={{
                  backgroundColor: theme.accentSoft,
                  borderColor: theme.accent,
                  color: theme.accent
                }}
                className="p-2 rounded-lg border text-left hover:opacity-90 transition-opacity"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" />
                    EMP Scrub
                  </span>
                  <span style={{ color: theme.warning }} className="text-[10px]">
                    60 CR
                  </span>
                </div>
                <div style={{ color: theme.text }} className="text-[10px] opacity-80 mt-0.5">
                  Wipe all hostile traffic
                </div>
              </button>
            </div>
          </div>

          {/* 3. Live Intrusion & Threat Telemetry Feed */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span style={{ color: theme.muted }} className="flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" style={{ color: theme.danger }} />
                LIVE INTRUSION FEED
              </span>
              <span style={{ color: theme.muted }}>{hud.blockedCount}/4 IPs BLOCKED</span>
            </div>

            {hud.liveThreats.length === 0 ? (
              <div
                style={{
                  backgroundColor: theme.panelAlt,
                  borderColor: theme.border,
                  color: theme.muted
                }}
                className="p-4 rounded-lg border text-center text-xs space-y-1"
              >
                <div>No unmasked hostile streams in flight.</div>
                <div className="text-[10.5px]">
                  Run <span style={{ color: theme.accent }}>scan</span> if stealth Zero-Days are suspected.
                </div>
              </div>
            ) : (
              hud.liveThreats.map((thr) => (
                <div
                  key={thr.key}
                  style={{
                    backgroundColor: theme.panelAlt,
                    borderColor: hud.tracedIp === thr.ip ? theme.warning : theme.border
                  }}
                  className="p-2.5 rounded-lg border flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        style={{ color: theme.danger }}
                        className="text-xs font-bold truncate"
                      >
                        {thr.attackName}
                      </span>
                      <span
                        style={{
                          backgroundColor: theme.dangerSoft,
                          color: theme.danger
                        }}
                        className="px-1.5 rounded text-[10px] font-bold"
                      >
                        ×{thr.count}
                      </span>
                    </div>
                    <div style={{ color: theme.muted }} className="text-[10.5px] truncate mt-0.5">
                      {thr.ip} → <span style={{ color: theme.text }}>{thr.targetId}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => executeSocCommand(`trace ${thr.targetId}`)}
                      style={{
                        backgroundColor: theme.panel,
                        borderColor: theme.border,
                        color: theme.warning
                      }}
                      className="px-2 py-1 rounded border text-[10px] font-bold"
                    >
                      TRACE
                    </button>
                    <button
                      type="button"
                      onClick={() => executeSocCommand(`block ${thr.ip}`)}
                      style={{
                        backgroundColor: theme.dangerSoft,
                        borderColor: theme.danger,
                        color: theme.danger
                      }}
                      className="px-2 py-1 rounded border text-[10px] font-bold"
                    >
                      BLOCK
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>
      </div>

      {/* ====================================================================
          EXPORT INCIDENT LOG / TELEMETRY MODAL
      ==================================================================== */}
      {exportModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border
            }}
            className="w-full max-w-xl rounded-2xl border p-5 space-y-3 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4" style={{ color: theme.accent }} />
                <span className="text-sm font-bold">
                  CYBERSHIELD SOC — LIVE TELEMETRY & INCIDENT REPORT
                </span>
              </div>
              <button
                type="button"
                onClick={() => setExportModalOpen(false)}
                style={{
                  backgroundColor: theme.panelAlt,
                  borderColor: theme.border,
                  color: theme.text
                }}
                className="px-2.5 py-1 rounded border text-xs font-bold"
              >
                CLOSE
              </button>
            </div>

            <p style={{ color: theme.muted }} className="text-xs">
              Copy live SOC session telemetry, active intrusion vectors, and terminal audit logs:
            </p>

            <pre
              style={{
                backgroundColor: theme.bg,
                borderColor: theme.border,
                color: theme.accent
              }}
              className="p-3 rounded-xl border text-[11px] max-h-72 overflow-y-auto select-text"
            >
              {incidentExportPayload}
            </pre>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleCopyExport}
                style={{
                  backgroundColor: theme.accent,
                  color: theme.bg
                }}
                className="px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? 'COPIED TO CLIPBOARD' : 'COPY INCIDENT JSON'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}