import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, AlertTriangle, Coffee, TrendingUp, ChevronRight,
  Terminal, CheckCircle, ArrowRight, Info, Star, Shield,
  BarChart3, Sparkles, RefreshCw, Brain
} from 'lucide-react';

// ─── Design Tokens ─────────────────────────────────────────────────────────────

const C = {
  navy: '#1A2A6C',
  navyDark: '#0D1A4A',
  navyLight: '#2B3E9E',
  gold: '#D4AF37',
  goldLight: '#F0D060',
  goldPale: '#FBF5DC',
  cream: '#FAF9F6',
  white: '#FFFFFF',
};

// ─── Types ────────────────────────────────────────────────────────────────────

type ScenarioId = 'despistado' | 'cafetero' | 'austero';
type AppState = 'selection' | 'injection' | 'processing' | 'dashboard';

interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  merchant_id: string;
}

interface ScenarioData {
  id: ScenarioId;
  label: string;
  tagline: string;
  icon: React.ReactNode;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  focus: string;
  transactions: Transaction[];
  dashboard: DashboardData;
}

interface DashboardData {
  headline: string;
  subheadline: string;
  alert: { title: string; body: string; severity: 'danger' | 'warning' | 'success' } | null;
  stats: { label: string; value: string; sub: string; trend: 'up' | 'down' | 'neutral' }[];
  narrative: string;
  insights: { title: string; body: string }[];
}

// ─── Scenario Data ─────────────────────────────────────────────────────────────

const scenarios: ScenarioData[] = [
  {
    id: 'despistado',
    label: 'El Despistado',
    tagline: 'Errores y cargos duplicados',
    icon: <AlertTriangle className="w-5 h-5" />,
    accentColor: '#B91C1C',
    accentBg: '#FFF5F5',
    accentBorder: '#FED7D7',
    accentText: '#9B1C1C',
    focus: 'Detección de cargos duplicados y anomalías de facturación',
    transactions: [
      { id: 'txn_001', date: '2024-01-03', description: 'Netflix Premium', amount: -12.99, category: 'entertainment', merchant_id: 'NETFLIX_ES' },
      { id: 'txn_002', date: '2024-01-03', description: 'Netflix Premium', amount: -12.99, category: 'entertainment', merchant_id: 'NETFLIX_ES' },
      { id: 'txn_003', date: '2024-01-05', description: 'Mercadona', amount: -87.40, category: 'groceries', merchant_id: 'MERCADONA_001' },
      { id: 'txn_004', date: '2024-01-08', description: 'Nómina Enero', amount: 2400.00, category: 'income', merchant_id: 'EMPLOYER_XYZ' },
      { id: 'txn_005', date: '2024-01-10', description: 'Spotify', amount: -9.99, category: 'entertainment', merchant_id: 'SPOTIFY_ES' },
      { id: 'txn_006', date: '2024-01-12', description: 'Spotify', amount: -9.99, category: 'entertainment', merchant_id: 'SPOTIFY_ES' },
    ],
    dashboard: {
      headline: 'Te estamos ahorrando 25.98€ ahora mismo.',
      subheadline: 'OJO detectó 2 cargos duplicados antes de que lo notaras.',
      alert: {
        title: '2 Cargos Duplicados Detectados',
        body: 'Netflix y Spotify han cobrado dos veces en enero. OJO identificó las transacciones idénticas por fecha, importe y merchant_id. Puedes reclamar 25.98€ de vuelta.',
        severity: 'danger',
      },
      stats: [
        { label: 'Recuperable', value: '25.98€', sub: 'en cargos duplicados', trend: 'up' },
        { label: 'Anomalías', value: '2', sub: 'detectadas este mes', trend: 'down' },
        { label: 'Suscripciones activas', value: '2', sub: 'entertainment', trend: 'neutral' },
        { label: 'Saldo neto', value: '2,257€', sub: 'tras ajuste estimado', trend: 'up' },
      ],
      narrative: 'Este mes, la API bancaria reveló algo que normalmente pasa desapercibido: dos servicios cobraron dos veces en el mismo día. No es un fraude, pero sí un error que cuesta dinero real. OJO lo atrapó en segundos.',
      insights: [
        { title: '¿Por qué mostramos esto primero?', body: 'Los cargos duplicados son recuperables al 95% si se reportan dentro de los primeros 30 días. Priorizamos lo accionable.' },
        { title: 'Patrón detectado', body: 'Los duplicados ocurrieron el mismo día. Esto sugiere un error de reintentos del procesador de pagos, no una suscripción doble intencional.' },
      ],
    },
  },
  {
    id: 'cafetero',
    label: 'El Cafetero',
    tagline: 'Gasto hormiga acumulado',
    icon: <Coffee className="w-5 h-5" />,
    accentColor: '#92400E',
    accentBg: '#FFFBF0',
    accentBorder: '#FDE68A',
    accentText: '#78350F',
    focus: 'Visualización del gasto hormiga en café y su proyección anual',
    transactions: [
      { id: 'txn_101', date: '2024-01-02', description: 'Café Comercial', amount: -2.50, category: 'food_coffee', merchant_id: 'CAFE_001' },
      { id: 'txn_102', date: '2024-01-03', description: 'Starbucks', amount: -2.50, category: 'food_coffee', merchant_id: 'STARBUCKS_MAD' },
      { id: 'txn_103', date: '2024-01-04', description: 'Bar El Gato', amount: -2.50, category: 'food_coffee', merchant_id: 'BAR_GATO' },
      { id: 'txn_104', date: '2024-01-05', description: 'Café Comercial', amount: -2.50, category: 'food_coffee', merchant_id: 'CAFE_001' },
      { id: 'txn_105', date: '2024-01-06', description: 'Starbucks', amount: -2.50, category: 'food_coffee', merchant_id: 'STARBUCKS_MAD' },
      { id: 'txn_106', date: '2024-01-07', description: 'Café de Autor', amount: -2.50, category: 'food_coffee', merchant_id: 'CAFE_AUTOR' },
      { id: 'txn_107', date: '2024-01-08', description: 'Nómina Enero', amount: 1800.00, category: 'income', merchant_id: 'EMPLOYER_ABC' },
      { id: 'txn_108', date: '2024-01-09', description: 'Bar El Gato', amount: -2.50, category: 'food_coffee', merchant_id: 'BAR_GATO' },
      { id: 'txn_109', date: '2024-01-10', description: 'Café Comercial', amount: -2.50, category: 'food_coffee', merchant_id: 'CAFE_001' },
      { id: 'txn_110', date: '2024-01-11', description: 'Starbucks', amount: -2.50, category: 'food_coffee', merchant_id: 'STARBUCKS_MAD' },
      { id: 'txn_111', date: '2024-01-12', description: 'Bar Central', amount: -2.50, category: 'food_coffee', merchant_id: 'BAR_CENTRAL' },
      { id: 'txn_112', date: '2024-01-13', description: 'Café de Autor', amount: -2.50, category: 'food_coffee', merchant_id: 'CAFE_AUTOR' },
      { id: 'txn_113', date: '2024-01-14', description: 'Bar El Gato', amount: -2.50, category: 'food_coffee', merchant_id: 'BAR_GATO' },
      { id: 'txn_114', date: '2024-01-15', description: 'Café Comercial', amount: -2.50, category: 'food_coffee', merchant_id: 'CAFE_001' },
      { id: 'txn_115', date: '2024-01-16', description: 'Starbucks', amount: -2.50, category: 'food_coffee', merchant_id: 'STARBUCKS_MAD' },
    ],
    dashboard: {
      headline: 'Tu café diario vale 900€ al año.',
      subheadline: 'No es un gasto malo. Pero merece una decisión consciente.',
      alert: {
        title: 'Gasto Hormiga Detectado: Café',
        body: '15 transacciones en enero, todas de 2.50€ en cafeterías diferentes. Pequeños, invisibles, acumulados. OJO los vio antes que tú.',
        severity: 'warning',
      },
      stats: [
        { label: 'Gasto enero', value: '37.50€', sub: 'solo en café', trend: 'down' },
        { label: 'Proyección anual', value: '900€', sub: 'si el ritmo continúa', trend: 'down' },
        { label: 'Cafeterías distintas', value: '5', sub: 'locales visitados', trend: 'neutral' },
        { label: '% del salario', value: '2.1%', sub: 'de ingresos mensuales', trend: 'neutral' },
      ],
      narrative: 'Cada café de 2.50€ parece irrelevante. 15 al mes, tampoco. Pero OJO proyecta: si mantienes este ritmo, dedicarás 900€ este año a café. Eso es un vuelo a Nueva York, o 3 meses de gimnasio. ¿Sigue pareciendo pequeño?',
      insights: [
        { title: '¿Por qué es útil esta visión?', body: 'El cerebro humano no suma automáticamente transacciones pequeñas. OJO las agrupa para darte la cifra real, no la sensación difusa.' },
        { title: 'No te decimos que no tomes café', body: 'OJO no juzga. Solo hace visible lo invisible. Ahora puedes decidir con datos reales en lugar de intuición.' },
      ],
    },
  },
  {
    id: 'austero',
    label: 'El Austero',
    tagline: 'Optimización y ahorro récord',
    icon: <TrendingUp className="w-5 h-5" />,
    accentColor: '#065F46',
    accentBg: '#F0FDF8',
    accentBorder: '#A7F3D0',
    accentText: '#064E3B',
    focus: 'Reconocimiento de disciplina financiera y proyección de metas',
    transactions: [
      { id: 'txn_201', date: '2024-01-02', description: 'Nómina Enero', amount: 4500.00, category: 'income', merchant_id: 'EMPLOYER_TECH' },
      { id: 'txn_202', date: '2024-01-03', description: 'Mercadona', amount: -95.20, category: 'groceries', merchant_id: 'MERCADONA_003' },
      { id: 'txn_203', date: '2024-01-07', description: 'Alquiler', amount: -750.00, category: 'housing', merchant_id: 'ARRENDADOR_01' },
      { id: 'txn_204', date: '2024-01-10', description: 'Iberdrola', amount: -68.50, category: 'utilities', merchant_id: 'IBERDROLA_ES' },
      { id: 'txn_205', date: '2024-01-12', description: 'Transporte público', amount: -56.00, category: 'transport', merchant_id: 'METRO_MAD' },
      { id: 'txn_206', date: '2024-01-15', description: 'Netflix', amount: -12.99, category: 'entertainment', merchant_id: 'NETFLIX_ES' },
      { id: 'txn_207', date: '2024-01-18', description: 'Mercadona', amount: -87.30, category: 'groceries', merchant_id: 'MERCADONA_003' },
      { id: 'txn_208', date: '2024-01-20', description: 'Freelance extra', amount: 800.00, category: 'income', merchant_id: 'CLIENTE_EXTRA' },
    ],
    dashboard: {
      headline: 'Ahorro récord: 60% de tus ingresos este mes.',
      subheadline: 'Estás en el 5% superior de usuarios OJO. Tu disciplina tiene nombre.',
      alert: null,
      stats: [
        { label: 'Tasa de ahorro', value: '60%', sub: 'del ingreso total', trend: 'up' },
        { label: 'Ingresos', value: '5,300€', sub: 'nómina + freelance', trend: 'up' },
        { label: 'Gastos totales', value: '1,069.99€', sub: 'mes de enero', trend: 'up' },
        { label: 'Ahorro neto', value: '3,230€', sub: 'acumulado enero', trend: 'up' },
      ],
      narrative: 'Mes de enero completo analizado. 8 transacciones, cero anomalías, cero suscripciones duplicadas. Tu patrón de gasto muestra una disciplina inusual: el 60% de tus ingresos quedaron intactos. OJO no solo gestiona dinero; reconoce logros.',
      insights: [
        { title: '¿Por qué celebramos esto?', body: 'La finanza conductual demuestra que el refuerzo positivo aumenta la adherencia a buenos hábitos. OJO es tu espejo financiero, no solo tu auditor.' },
        { title: 'Proyección a 12 meses', body: 'Si mantienes este ritmo, acumularás ~38,760€ en 2024. Suficiente para entrada de piso, inversión inicial, o año sabático.' },
      ],
    },
  },
];

const appStates: AppState[] = ['selection', 'injection', 'processing', 'dashboard'];

function getInitialDemoState(): { state: AppState; scenario: ScenarioData | null } {
  const params = new URLSearchParams(window.location.search);
  const scenarioId = params.get('scenario') as ScenarioId | null;
  const view = params.get('view') as AppState | null;
  const scenario = scenarios.find((s) => s.id === scenarioId) ?? null;

  if (scenario && view && appStates.includes(view)) {
    return { state: view, scenario };
  }

  return { state: 'selection', scenario: null };
}

function useScreenshotMode() {
  useEffect(() => {
    const enabled = new URLSearchParams(window.location.search).has('screenshot');
    document.documentElement.classList.toggle('screenshot-mode', enabled);
    return () => document.documentElement.classList.remove('screenshot-mode');
  }, []);
}

// ─── Terminal Logs ─────────────────────────────────────────────────────────────

const getTerminalLogs = (scenario: ScenarioData) => [
  { delay: 0,    text: '> Iniciando OJO Narrative Engine v2.4.1...', type: 'system' },
  { delay: 400,  text: '> Conectando con API PSD2...', type: 'system' },
  { delay: 900,  text: '> [OK] Autenticación OAuth2 establecida.', type: 'success' },
  { delay: 1400, text: `> Descargando ${scenario.transactions.length} transacciones del período...`, type: 'system' },
  { delay: 1900, text: '> [OK] Payload recibido. Iniciando análisis semántico...', type: 'success' },
  { delay: 2400, text: '> Clasificando categorías con NLP...', type: 'system' },
  { delay: 2900, text: '> Detectando patrones temporales y anomalías...', type: 'system' },
  { delay: 3400, text: scenario.id === 'despistado'
      ? '> [ALERTA] 2 transacciones duplicadas detectadas. merchant_id: NETFLIX_ES, SPOTIFY_ES'
      : scenario.id === 'cafetero'
      ? '> [INFO] Cluster identificado: 15 micro-transacciones. Categoría: food_coffee'
      : '> [INFO] Ratio ahorro/gasto = 0.60. Umbral élite superado.',
    type: scenario.id === 'despistado' ? 'warn' : 'info' },
  { delay: 3900, text: '> Calculando proyecciones anuales...', type: 'system' },
  { delay: 4400, text: '> Generando narrativa empática personalizada...', type: 'system' },
  { delay: 4900, text: '> [OK] Narrative Engine completado. Índice de empatía: 94/100.', type: 'success' },
  { delay: 5300, text: '> Construyendo dashboard interactivo...', type: 'system' },
  { delay: 5700, text: '> [LISTO] Redirigiendo a vista de resultados.', type: 'success' },
];

// ─── OJO Logo ─────────────────────────────────────────────────────────────────

function OjoLogo({ size = 'md', onClick }: { size?: 'sm' | 'md' | 'lg'; onClick?: () => void }) {
  const sizes = {
    sm: { text: 'text-lg', dot: 6, ring: 18, letterSpacing: '0.08em' },
    md: { text: 'text-xl', dot: 7, ring: 22, letterSpacing: '0.08em' },
    lg: { text: 'text-4xl', dot: 11, ring: 36, letterSpacing: '0.1em' },
  };
  const s = sizes[size];

  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-0 font-black ${s.text} select-none group`}
      style={{ fontFamily: "'Inter', 'Montserrat', sans-serif", letterSpacing: s.letterSpacing, color: C.white }}
    >
      {/* First O — eye mark */}
      <span className="relative inline-flex items-center justify-center" style={{ width: s.ring, height: s.ring }}>
        <svg width={s.ring} height={s.ring} viewBox="0 0 36 36" fill="none">
          {/* Outer letter form — just the ring overlay */}
          <circle cx="18" cy="18" r="16" stroke={C.gold} strokeWidth="1.5" fill="none" opacity="0.5" />
          {/* Inner gold dot — pupil */}
          <circle cx="18" cy="18" r={s.dot * 0.52} fill={C.gold} />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-black"
          style={{ fontSize: s.ring * 0.72, color: C.white, lineHeight: 1 }}>
          O
        </span>
      </span>
      <span style={{ color: C.white }}>J</span>
      {/* Last O — subtle */}
      <span style={{ color: C.white }}>O</span>
    </button>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────

function Header({ onReset }: { onReset: () => void }) {
  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        background: `rgba(13, 26, 74, 0.88)`,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderColor: 'rgba(212,175,55,0.18)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <OjoLogo size="md" onClick={onReset} />
        <div className="flex items-center gap-3">
          <span
            className="hidden sm:flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full"
            style={{ background: 'rgba(212,175,55,0.12)', color: C.gold, border: '1px solid rgba(212,175,55,0.2)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            PSD2 Live Feed
          </span>
        </div>
      </div>
    </header>
  );
}

// ─── Selection View ────────────────────────────────────────────────────────────

function ScenarioCard({ scenario, onSelect, index }: { scenario: ScenarioData; onSelect: () => void; index: number }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.18 + index * 0.1, type: 'spring', stiffness: 220, damping: 24 }}
      whileHover={{ y: -5, boxShadow: '0 16px 40px rgba(26,42,108,0.13)' }}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className="w-full text-left p-6 sm:p-8 rounded-2xl border relative overflow-hidden group transition-shadow duration-300"
      style={{
        background: C.white,
        borderColor: scenario.accentBorder,
        boxShadow: '0 2px 8px rgba(26,42,108,0.06)',
      }}
    >
      {/* Subtle background glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 80% 20%, ${scenario.accentBg} 0%, transparent 70%)` }}
      />

      <div className="relative z-10">
        {/* Icon */}
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
          style={{ background: scenario.accentBg, color: scenario.accentColor, border: `1.5px solid ${scenario.accentBorder}` }}
        >
          {scenario.icon}
        </div>

        {/* Title */}
        <h3 className="text-lg font-black mb-1" style={{ color: C.navy, letterSpacing: '-0.01em' }}>
          {scenario.label}
        </h3>
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: scenario.accentColor }}>
          {scenario.tagline}
        </p>
        <p className="text-sm leading-relaxed text-gray-500">{scenario.focus}</p>

        {/* CTA row */}
        <div className="flex items-center gap-1.5 mt-5 text-xs font-semibold" style={{ color: C.navy }}>
          Explorar escenario
          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
        </div>
      </div>
    </motion.button>
  );
}

function SelectionView({ onSelect }: { onSelect: (s: ScenarioData) => void }) {
  return (
    <motion.div
      key="selection"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-16"
      style={{ background: C.cream }}
    >
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.5 }}
        className="text-center mb-14 max-w-2xl"
      >
        {/* Large logo treatment */}
        <div className="flex justify-center mb-8">
          <div
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-0"
            style={{ background: `linear-gradient(140deg, ${C.navyDark} 0%, ${C.navy} 100%)`, boxShadow: `0 12px 40px rgba(26,42,108,0.25)` }}
          >
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
              <circle cx="22" cy="22" r="19" stroke={C.gold} strokeWidth="1.5" fill="none" opacity="0.6" />
              <circle cx="22" cy="22" r="7.5" fill={C.gold} opacity="0.92" />
              <circle cx="22" cy="22" r="3.5" fill={C.navyDark} />
            </svg>
          </div>
        </div>

        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-5"
          style={{ background: `rgba(26,42,108,0.07)`, color: C.navy, border: `1px solid rgba(26,42,108,0.1)` }}
        >
          <Brain className="w-3.5 h-3.5" />
          Narrative Engine Laboratory
        </div>

        <h1
          className="text-4xl sm:text-5xl font-black mb-2 leading-none"
          style={{ color: C.navy, letterSpacing: '-0.03em' }}
        >
          OJO AI: Sandbox
        </h1>
        <p
          className="text-xl sm:text-2xl font-light mb-5"
          style={{ color: `${C.navy}70`, letterSpacing: '-0.01em' }}
        >
          Narrative Engine
        </p>
        <p className="text-base text-gray-500 leading-relaxed max-w-lg mx-auto">
          Selecciona un escenario para inyectar datos de la API bancaria y observar cómo OJO transforma transacciones en narrativa humana.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full max-w-5xl">
        {scenarios.map((s, i) => (
          <ScenarioCard key={s.id} scenario={s} onSelect={() => onSelect(s)} index={i} />
        ))}
      </div>

      {/* Footer badge */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-12 text-xs text-gray-400 flex items-center gap-2"
      >
        <Shield className="w-3.5 h-3.5" />
        Entorno demo — datos ficticios · Encriptación E2E en producción
      </motion.p>
    </motion.div>
  );
}

// ─── JSON Viewer ──────────────────────────────────────────────────────────────

function JsonViewer({ data }: { data: object }) {
  const formatted = JSON.stringify(data, null, 2);
  const lines = formatted.split('\n');

  const colorLine = (line: string, i: number) => {
    const colonIdx = line.indexOf('":');
    if (colonIdx > -1) {
      const key = line.slice(0, colonIdx + 1);
      const val = line.slice(colonIdx + 1);
      const isNegative = val.trim().startsWith('-');
      const isString = val.trim().startsWith('"');
      return (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.008 }}
        >
          <span style={{ color: '#7DD3FC' }}>{key}</span>
          <span style={{ color: 'rgba(255,255,255,0.3)' }}>:</span>
          <span style={{ color: isNegative ? '#FCA5A5' : isString ? '#86EFAC' : C.gold }}>{val}</span>
        </motion.span>
      );
    }
    return (
      <motion.span
        key={i}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: i * 0.008 }}
        style={{ color: 'rgba(255,255,255,0.3)' }}
      >
        {line}
      </motion.span>
    );
  };

  return (
    <pre className="text-xs sm:text-sm font-mono leading-relaxed overflow-auto max-h-[58vh] lg:max-h-[62vh]">
      {lines.map((line, i) => (
        <div key={i} className="flex">
          <span className="select-none w-8 text-right mr-4 flex-shrink-0" style={{ color: 'rgba(255,255,255,0.15)' }}>{i + 1}</span>
          {colorLine(line, i)}
        </div>
      ))}
    </pre>
  );
}

// ─── Injection View ────────────────────────────────────────────────────────────

function PrimaryButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, boxShadow: `0 12px 36px rgba(26,42,108,0.35)` }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-bold text-base transition-all duration-200"
      style={{
        background: `linear-gradient(135deg, ${C.navyDark} 0%, ${C.navy} 60%, ${C.navyLight} 100%)`,
        boxShadow: `0 8px 28px rgba(26,42,108,0.28)`,
      }}
    >
      {children}
    </motion.button>
  );
}

function InjectionView({ scenario, onExecute }: { scenario: ScenarioData; onExecute: () => void }) {
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 500); return () => clearTimeout(t); }, []);

  const payload = {
    api_version: 'PSD2_v2',
    timestamp: '2024-01-16T09:42:31Z',
    account_id: 'ES9121000418450200051332',
    currency: 'EUR',
    transactions: scenario.transactions,
  };

  return (
    <motion.div
      key="injection"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4 }}
      className="min-h-[calc(100vh-4rem)]"
      style={{ background: C.cream }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Title */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <div className="flex items-center gap-2.5 mb-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: scenario.accentBg, color: scenario.accentColor, border: `1.5px solid ${scenario.accentBorder}` }}
            >
              {scenario.icon}
            </div>
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: scenario.accentColor }}>
              {scenario.label}
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black mb-1.5" style={{ color: C.navy, letterSpacing: '-0.02em' }}>
            Payload PSD2 Listo
          </h2>
          <p className="text-gray-400 text-sm mb-8">Revisa los datos crudos antes de ejecutar el motor de narrativa.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* JSON Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12 }}
            className="rounded-2xl overflow-hidden"
            style={{ boxShadow: '0 4px 24px rgba(13,26,74,0.18)', border: `1px solid rgba(212,175,55,0.15)` }}
          >
            {/* Title bar */}
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ background: C.navyDark, borderBottom: '1px solid rgba(212,175,55,0.12)' }}
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                </div>
                <span className="text-xs font-mono" style={{ color: `${C.gold}70` }}>psd2_payload.json</span>
              </div>
              <span className="text-xs font-mono" style={{ color: `${C.gold}40` }}>{scenario.transactions.length} txns</span>
            </div>
            {/* Body */}
            <div className="p-5" style={{ background: '#071020' }}>
              <JsonViewer data={payload} />
            </div>
          </motion.div>

          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.18 }}
            className="flex flex-col gap-4"
          >
            {/* What is this */}
            <div
              className="rounded-2xl p-6 bg-white border"
              style={{ borderColor: '#E5E0D8', boxShadow: '0 2px 8px rgba(26,42,108,0.05)' }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Info className="w-4.5 h-4.5" style={{ color: C.navy }} />
                <h3 className="font-bold text-sm" style={{ color: C.navy }}>¿Qué contiene este JSON?</h3>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                Este es el payload obtenido vía <strong className="text-gray-700">PSD2 Open Banking API</strong>. Contiene metadatos crudos de transacciones: fechas, importes, merchant IDs y categorías sin procesar.
              </p>
              <div className="grid grid-cols-2 gap-2.5 text-sm">
                {[['Protocolo', 'PSD2 v2'], ['Transacciones', `${scenario.transactions.length}`], ['Formato', 'JSON/REST'], ['Autenticación', 'OAuth2']].map(([k, v]) => (
                  <div key={k} className="rounded-xl p-3" style={{ background: C.cream }}>
                    <p className="text-xs text-gray-400 mb-0.5">{k}</p>
                    <p className="font-bold text-xs" style={{ color: C.navy }}>{v}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* What OJO will detect */}
            <div
              className="rounded-2xl p-5 border"
              style={{ background: scenario.accentBg, borderColor: scenario.accentBorder }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4" style={{ color: scenario.accentColor }} />
                <h3 className="font-bold text-sm" style={{ color: scenario.accentColor }}>Motor OJO detectará:</h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: scenario.accentText }}>{scenario.focus}</p>
            </div>

            {/* Security note */}
            <div
              className="rounded-2xl p-4 border bg-white flex items-start gap-3"
              style={{ borderColor: '#E5E0D8' }}
            >
              <Shield className="w-4 h-4 text-gray-300 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-gray-400 leading-relaxed">
                Datos demo en entorno controlado. En producción, los datos reales se procesan con encriptación end-to-end y no abandonan el dispositivo del usuario.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Execute CTA */}
        <AnimatePresence>
          {ready && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex justify-center"
            >
              <PrimaryButton onClick={onExecute}>
                <Zap className="w-4.5 h-4.5" />
                Ejecutar Motor OJO AI
                <ArrowRight className="w-4.5 h-4.5" />
              </PrimaryButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ─── Processing View ───────────────────────────────────────────────────────────

function ProcessingView({ scenario, onComplete }: { scenario: ScenarioData; onComplete: () => void }) {
  const [logs, setLogs] = useState<{ text: string; type: string }[]>([]);
  const [progress, setProgress] = useState(0);
  const terminalRef = useRef<HTMLDivElement>(null);
  const allLogs = useMemo(() => getTerminalLogs(scenario), [scenario]);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    allLogs.forEach((log, i) => {
      timers.push(setTimeout(() => {
        setLogs(prev => [...prev, { text: log.text, type: log.type }]);
        setProgress(Math.round(((i + 1) / allLogs.length) * 100));
        if (terminalRef.current) terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
      }, log.delay));
    });
    timers.push(setTimeout(onComplete, 6400));
    return () => timers.forEach(clearTimeout);
  }, [allLogs, onComplete]);

  const logStyle: Record<string, React.CSSProperties> = {
    system: { color: 'rgba(212,175,55,0.75)' },
    success: { color: '#6EE7B7' },
    warn:    { color: '#FCA5A5' },
    info:    { color: '#93C5FD' },
  };

  return (
    <motion.div
      key="processing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 sm:px-6 py-12"
      style={{ background: C.navyDark }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 70% 50% at 50% 60%, rgba(212,175,55,0.05) 0%, transparent 70%)` }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="w-full max-w-3xl relative z-10"
      >
        {/* Label */}
        <div className="flex items-center gap-2 mb-4 justify-center">
          <div
            className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium"
            style={{ background: 'rgba(212,175,55,0.1)', color: C.gold, border: '1px solid rgba(212,175,55,0.2)' }}
          >
            <Brain className="w-3.5 h-3.5" />
            Procesando: {scenario.label}
          </div>
        </div>

        {/* Terminal Window */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ border: '1px solid rgba(212,175,55,0.15)', boxShadow: '0 24px 80px rgba(0,0,0,0.5)' }}
        >
          {/* Title bar */}
          <div
            className="flex items-center justify-between px-5 py-3"
            style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(212,175,55,0.1)' }}
          >
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }} />
              </div>
              <Terminal className="w-4 h-4 ml-1" style={{ color: `${C.gold}50` }} />
              <span className="text-xs font-mono" style={{ color: `${C.gold}50` }}>ojo-narrative-engine — bash</span>
            </div>
            <span className="text-xs font-mono tabular-nums" style={{ color: `${C.gold}50` }}>{progress}%</span>
          </div>

          {/* Progress bar */}
          <div className="h-0.5" style={{ background: 'rgba(255,255,255,0.05)' }}>
            <motion.div
              className="h-full"
              style={{ background: `linear-gradient(90deg, ${C.navy}, ${C.gold})` }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>

          {/* Terminal body */}
          <div
            ref={terminalRef}
            className="p-5 sm:p-6 font-mono text-xs sm:text-sm leading-7 overflow-y-auto"
            style={{ background: '#060E1C', minHeight: '360px', maxHeight: '58vh' }}
          >
            {logs.map((log, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.18 }}
                style={logStyle[log.type] || { color: 'rgba(255,255,255,0.55)' }}
              >
                {log.text}
                {i === logs.length - 1 && progress < 100 && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.9 }}
                    className="inline-block w-1.5 h-4 ml-1 align-text-bottom rounded-sm"
                    style={{ background: C.gold }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Status */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-5 flex items-center justify-center gap-2 text-xs"
          style={{ color: 'rgba(212,175,55,0.5)' }}
        >
          {progress < 100 ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              Analizando datos bancarios con IA…
            </>
          ) : (
            <>
              <CheckCircle className="w-3.5 h-3.5" style={{ color: '#6EE7B7' }} />
              <span style={{ color: '#6EE7B7' }}>Análisis completado — cargando dashboard…</span>
            </>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// ─── UX Insight Bubble ─────────────────────────────────────────────────────────

function UxInsightBubble({ insight, index }: { insight: { title: string; body: string }; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 + index * 0.15, duration: 0.4 }}
    >
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200"
        style={{
          background: open ? `rgba(26,42,108,0.12)` : `rgba(26,42,108,0.06)`,
          color: C.navy,
          border: `1.5px solid rgba(26,42,108,0.14)`,
          boxShadow: open ? '0 4px 16px rgba(26,42,108,0.1)' : 'none',
        }}
      >
        <Sparkles className="w-3.5 h-3.5" style={{ color: C.gold }} />
        UX Insight {index + 1}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="absolute bottom-full mb-2.5 left-0 z-50 w-72 rounded-2xl p-5"
            style={{
              background: 'rgba(13,26,74,0.92)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: `1px solid rgba(212,175,55,0.22)`,
              boxShadow: '0 16px 48px rgba(13,26,74,0.35)',
            }}
          >
            <div className="flex items-start gap-2.5 mb-2">
              <Star className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: C.gold }} />
              <p className="font-bold text-sm leading-snug" style={{ color: C.gold }}>{insight.title}</p>
            </div>
            <p className="text-xs leading-relaxed pl-6.5" style={{ color: 'rgba(255,255,255,0.65)' }}>{insight.body}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({ stat, index }: { stat: DashboardData['stats'][0]; index: number }) {
  const trendMap = {
    up:      { color: '#065F46', bg: '#F0FDF8', border: '#A7F3D0', symbol: '↑' },
    down:    { color: '#9B1C1C', bg: '#FFF5F5', border: '#FED7D7', symbol: '↓' },
    neutral: { color: '#6B7280', bg: '#F9FAFB', border: '#E5E7EB', symbol: '→' },
  };
  const t = trendMap[stat.trend];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.07, type: 'spring', stiffness: 200, damping: 20 }}
      whileHover={{ y: -2, boxShadow: '0 8px 28px rgba(26,42,108,0.09)' }}
      className="rounded-2xl p-5 sm:p-6 bg-white border transition-shadow duration-200"
      style={{ borderColor: '#EDE9E3', boxShadow: '0 2px 8px rgba(26,42,108,0.05)' }}
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">{stat.label}</p>
      <p className="text-3xl sm:text-4xl font-black mb-2" style={{ color: C.navy, letterSpacing: '-0.03em' }}>
        {stat.value}
      </p>
      <span
        className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-semibold"
        style={{ color: t.color, background: t.bg, border: `1px solid ${t.border}` }}
      >
        {t.symbol} {stat.sub}
      </span>
    </motion.div>
  );
}

// ─── Alert Banner ──────────────────────────────────────────────────────────────

function AlertBanner({ alert }: { alert: NonNullable<DashboardData['alert']> }) {
  const styles = {
    danger:  { bg: '#FFF5F5', border: '#FCA5A5', icon: '#DC2626', text: '#9B1C1C', sub: '#B91C1C' },
    warning: { bg: '#FFFBF0', border: '#FDE68A', icon: '#D97706', text: '#78350F', sub: '#92400E' },
    success: { bg: '#F0FDF8', border: '#A7F3D0', icon: '#059669', text: '#064E3B', sub: '#065F46' },
  };
  const s = styles[alert.severity];

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.14, type: 'spring', stiffness: 180, damping: 20 }}
      className="mb-7 rounded-2xl p-5 border-2 flex items-start gap-4"
      style={{ background: s.bg, borderColor: s.border }}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: `${s.bg}`, border: `1.5px solid ${s.border}` }}
      >
        <AlertTriangle className="w-4.5 h-4.5" style={{ color: s.icon }} />
      </div>
      <div>
        <p className="font-bold text-sm mb-1" style={{ color: s.text }}>{alert.title}</p>
        <p className="text-sm leading-relaxed" style={{ color: s.sub }}>{alert.body}</p>
      </div>
    </motion.div>
  );
}

// ─── Dashboard View ────────────────────────────────────────────────────────────

function DashboardView({ scenario, onReset }: { scenario: ScenarioData; onReset: () => void }) {
  const { dashboard } = scenario;

  return (
    <motion.div
      key="dashboard"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="min-h-[calc(100vh-4rem)]"
      style={{ background: C.cream }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-7">
          <div className="flex items-center gap-2.5 mb-3">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: scenario.accentBg, color: scenario.accentColor, border: `1.5px solid ${scenario.accentBorder}` }}
            >
              {scenario.icon}
            </div>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: scenario.accentColor }}>
              {scenario.label}
            </span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span className="text-xs text-gray-400">Análisis completado</span>
          </div>
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-2"
            style={{ color: C.navy, letterSpacing: '-0.03em' }}
          >
            {dashboard.headline}
          </h1>
          <p className="text-base sm:text-lg text-gray-500">{dashboard.subheadline}</p>
        </motion.div>

        {/* Alert */}
        {dashboard.alert && <AlertBanner alert={dashboard.alert} />}

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
          {dashboard.stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* Narrative + Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-7">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
            className="lg:col-span-3 rounded-2xl bg-white border p-7 sm:p-8"
            style={{ borderColor: '#EDE9E3', boxShadow: '0 2px 8px rgba(26,42,108,0.05)' }}
          >
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-1 h-5 rounded-full" style={{ background: `linear-gradient(180deg, ${C.gold}, ${C.goldLight})` }} />
              <h3 className="font-bold text-sm" style={{ color: C.navy }}>Narrativa OJO</h3>
            </div>
            <p className="text-gray-600 leading-8 text-sm sm:text-base italic">
              "{dashboard.narrative}"
            </p>
            <div className="mt-6 pt-5 border-t border-gray-100 flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${C.navyDark}, ${C.navy})` }}
              >
                <Brain className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold" style={{ color: C.navy }}>OJO Narrative Engine</p>
                <p className="text-xs text-gray-400">Índice de empatía: 94/100</p>
              </div>
              <div
                className="ml-auto text-xs px-2.5 py-1 rounded-full font-semibold"
                style={{ background: C.goldPale, color: '#92740A', border: `1px solid rgba(212,175,55,0.3)` }}
              >
                IA
              </div>
            </div>
          </motion.div>

          {/* Transaction List */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.33 }}
            className="lg:col-span-2 rounded-2xl bg-white border p-5 sm:p-6"
            style={{ borderColor: '#EDE9E3', boxShadow: '0 2px 8px rgba(26,42,108,0.05)' }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm flex items-center gap-2" style={{ color: C.navy }}>
                <BarChart3 className="w-4 h-4" style={{ color: C.navy }} />
                Transacciones
              </h3>
              <span className="text-xs text-gray-400 font-mono">{scenario.transactions.length} total</span>
            </div>
            <div className="space-y-2 overflow-y-auto max-h-64">
              {scenario.transactions.map((txn, i) => {
                const isDuplicate = scenario.id === 'despistado' &&
                  (txn.description === 'Netflix Premium' || txn.description === 'Spotify') &&
                  scenario.transactions.filter(t => t.description === txn.description).length > 1;
                return (
                  <motion.div
                    key={txn.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.36 + i * 0.035 }}
                    className="flex items-center justify-between p-2.5 rounded-xl"
                    style={{
                      background: isDuplicate ? '#FFF5F5' : C.cream,
                      border: isDuplicate ? '1px solid #FED7D7' : '1px solid transparent',
                    }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {isDuplicate && <AlertTriangle className="w-3 h-3 text-red-400 flex-shrink-0" />}
                      <div className="min-w-0">
                        <p className="font-semibold text-xs truncate" style={{ color: C.navy }}>{txn.description}</p>
                        <p className="text-gray-400 text-xs">{txn.date}</p>
                      </div>
                    </div>
                    <span
                      className="font-bold text-xs flex-shrink-0 ml-2 tabular-nums"
                      style={{ color: txn.amount < 0 ? '#B91C1C' : '#065F46' }}
                    >
                      {txn.amount > 0 ? '+' : ''}{txn.amount.toFixed(2)}€
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* UX Insights + Reset */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42 }}
          className="rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          style={{
            background: `linear-gradient(135deg, rgba(26,42,108,0.04) 0%, rgba(212,175,55,0.04) 100%)`,
            border: `1.5px solid rgba(212,175,55,0.18)`,
          }}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-1 flex items-center gap-2" style={{ color: C.navy }}>
              <Sparkles className="w-3.5 h-3.5" style={{ color: C.gold }} />
              Burbujas de UX Insight
            </p>
            <p className="text-xs text-gray-400 mb-4">Exploran el por qué detrás de cada decisión de diseño.</p>
            <div className="flex flex-wrap gap-2">
              {dashboard.insights.map((ins, i) => (
                <UxInsightBubble key={i} insight={ins} index={i} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:items-end flex-shrink-0">
            <PrimaryButton onClick={onReset}>
              <RefreshCw className="w-4 h-4" />
              Probar otro escenario
            </PrimaryButton>
            <p className="text-xs text-gray-400 text-center sm:text-right">OJO AI · Narrative Engine v2.4.1</p>
          </div>
        </motion.div>

        {/* Gold rule footer */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
          className="mt-10 h-px origin-left"
          style={{ background: `linear-gradient(90deg, ${C.gold}60, transparent)` }}
        />
        <div className="mt-4 flex items-center justify-between text-xs" style={{ color: 'rgba(26,42,108,0.3)' }}>
          <span>OJO — Transformando datos en decisiones humanas.</span>
          <span className="font-mono">Demo v1.0</span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── App Root ──────────────────────────────────────────────────────────────────

export default function App() {
  useScreenshotMode();
  const initialDemoState = useMemo(() => getInitialDemoState(), []);
  const [appState, setAppState] = useState<AppState>(initialDemoState.state);
  const [activeScenario, setActiveScenario] = useState<ScenarioData | null>(initialDemoState.scenario);

  const handleSelect = useCallback((s: ScenarioData) => { setActiveScenario(s); setAppState('injection'); }, []);
  const handleExecute = useCallback(() => setAppState('processing'), []);
  const handleComplete = useCallback(() => setAppState('dashboard'), []);
  const handleReset = useCallback(() => { setAppState('selection'); setActiveScenario(null); }, []);

  return (
    <div className="min-h-screen" style={{ background: C.cream }}>
      <Header onReset={handleReset} />
      <AnimatePresence mode="wait">
        {appState === 'selection' && <SelectionView key="sel" onSelect={handleSelect} />}
        {appState === 'injection' && activeScenario && (
          <InjectionView key="inj" scenario={activeScenario} onExecute={handleExecute} />
        )}
        {appState === 'processing' && activeScenario && (
          <ProcessingView key="proc" scenario={activeScenario} onComplete={handleComplete} />
        )}
        {appState === 'dashboard' && activeScenario && (
          <DashboardView key="dash" scenario={activeScenario} onReset={handleReset} />
        )}
      </AnimatePresence>
    </div>
  );
}
