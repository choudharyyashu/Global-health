import React, { useState, useEffect, useMemo } from 'react';
import { translateData, useTx } from '../../i18n/useTx';
import {
  Heart,
  Users,
  Baby,
  Apple,
  Brain,
  Bed,
  Sparkles,
  FlaskConical,
  Pill,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Play,
  Pause,
  RotateCcw,
  Droplets,
  Clock,
  Send,
  ShieldCheck,
  Thermometer
} from 'lucide-react';
import HealthCardShowcase from '../HealthCardShowcase';
import { TOPIC_GUIDES } from '../../data/topicGuides';
import {
  LAB_PANELS,
  MEDICINE_GUIDE_LIST,
  NUTRITION_PLANS,
  FAMILY_PROFILES,
  BEAUTY_CONCERNS
} from '../../data/categoryMicroApps';

function AskAIButton({ label, onClick }) {
  const tx = useTx();
  return (
    <button
      type="button"
      onClick={onClick}
      className="landing-cta-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white text-xs sm:text-sm font-bold cursor-pointer"
    >
      <Send className="w-3.5 h-3.5" />
      <span>{label || tx('Ask Health2App AI')}</span>
    </button>
  );
}

/* 1. MY SYMPTOMS MICRO-APP */
function SymptomsMicroApp({ onAskAI, onNavigateHome }) {
  const tx = useTx();
  return (
    <div className="space-y-3">
      <div
        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-3 border"
        style={{
          backgroundColor: 'var(--landing-secondary, #FCE8EE)',
          borderColor: 'var(--landing-border, #F5C4D0)',
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--landing-primary, #B5123B)' }}
          />
          <span
            className="text-xs sm:text-sm font-black"
            style={{ color: 'var(--landing-primary, #B5123B)' }}
          >
            {tx("Symptom education cards")}
          </span>
        </div>
        <span className="text-[11px] font-bold text-slate-600">
          {tx("Pick a card, read it, and prepare notes for your doctor")}
        </span>
      </div>

      <HealthCardShowcase
        showCardSelector={true}
        onNavigateHome={onNavigateHome}
        onPrepareVisit={(symptomSummary) =>
          onAskAI(tx('Explain this health topic in general terms and list questions I can ask my doctor: {x}', { x: symptomSummary }))
        }
      />
    </div>
  );
}

/* 2. MY PERSONAL HEALTH MICRO-APP (Live Vitals, BP, Sugar, BMI Checker) */
function PersonalHealthMicroApp({ onAskAI }) {
  const tx = useTx();
  const [sys, setSys] = useState('');
  const [dia, setDia] = useState('');
  const [fbs, setFbs] = useState('');
  const [hba1c, setHba1c] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');

  const ABOVE = { label: tx("Above the general reference range. Discuss it with your doctor."), tone: 'amber' };
  const BELOW = { label: tx("Below the general reference range. Discuss it with your doctor."), tone: 'amber' };
  const WITHIN = { label: tx("Within the general adult reference range."), tone: 'green' };
  const EMPTY = { label: tx("Enter your reading to compare it with a general range."), tone: 'none' };

  const bpStatus = useMemo(() => {
    const s = Number(sys) || 0;
    const d = Number(dia) || 0;
    if (s >= 180 || d >= 120) {
      return {
        label: tx("Very high reading. With chest pain, breathlessness, weakness, confusion or vision changes, call 112 now. Without symptoms, contact a doctor today."),
        tone: 'red',
      };
    }
    if (!s || !d) return EMPTY;
    if (s >= 130 || d >= 80) return ABOVE;
    if (s < 90 || d < 60) return BELOW;
    return WITHIN;
  }, [sys, dia]);

  const sugarStatus = useMemo(() => {
    const f = Number(fbs) || 0;
    const a = Number(hba1c) || 0;
    if (f > 0 && f < 70) {
      return { label: tx("Low reading. If you feel shaky, confused or drowsy, get medical help now. Call 112."), tone: 'red' };
    }
    if (!f && !a) return EMPTY;
    if (f >= 100 || a >= 5.7) return ABOVE;
    return WITHIN;
  }, [fbs, hba1c]);

  const bmiInfo = useMemo(() => {
    const hM = (Number(heightCm) || 0) / 100;
    const w = Number(weightKg) || 0;
    if (!hM || !w) return { val: '–', ...EMPTY, label: tx("Enter height and weight.") };
    const val = +(w / (hM * hM)).toFixed(1);
    const status = val < 18.5 ? BELOW : val >= 25 ? ABOVE : WITHIN;
    return { val, ...status };
  }, [heightCm, weightKg]);

  const badgeClass = (tone) =>
    tone === 'red'
      ? 'bg-rose-50 text-rose-700 border-rose-200'
      : tone === 'amber'
      ? 'bg-amber-50 text-amber-900 border-amber-200'
      : tone === 'none'
      ? 'bg-white text-slate-600 border-slate-200'
      : 'bg-emerald-50 text-emerald-800 border-emerald-200';

  return (
    <div className="bg-white dark:bg-[#0F1C36] rounded-3xl border dark:border-slate-800 p-4 sm:p-6 shadow-sm space-y-5" style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-[#059669]" />
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {tx("Understand common readings")}
          </h3>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-[#059669] border border-emerald-200">
          {tx("General reference only")}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Blood Pressure Box */}
        <div className="p-4 rounded-2xl bg-[#F4F9F6] dark:bg-slate-900/60 border border-emerald-100 dark:border-slate-700 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-[#059669] uppercase">{tx("Blood Pressure")}</span>
            <span className="text-xs font-bold text-slate-500">mmHg</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {tx("Systolic (Top)")}
              <input
                type="number"
                value={sys}
                min="0"
                inputMode="decimal"
                placeholder="e.g. 120"
                onChange={(e) => setSys(e.target.value)}
                className="mt-1 w-full px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-900"
              />
            </label>
            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {tx("Diastolic (Bottom)")}
              <input
                type="number"
                value={dia}
                min="0"
                inputMode="decimal"
                placeholder="e.g. 80"
                onChange={(e) => setDia(e.target.value)}
                className="mt-1 w-full px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-900"
              />
            </label>
          </div>
          <div className={`px-3 py-2 rounded-xl border text-xs font-bold ${badgeClass(bpStatus.tone)}`}>
            {bpStatus.label}
          </div>
        </div>

        {/* Blood Sugar / HbA1c Box */}
        <div className="p-4 rounded-2xl bg-[#F4F9F6] dark:bg-slate-900/60 border border-emerald-100 dark:border-slate-700 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-[#059669] uppercase">{tx("Sugar & HbA1c")}</span>
            <span className="text-xs font-bold text-slate-500">{tx("Blood test")}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {tx("Fasting (mg/dL)")}
              <input
                type="number"
                value={fbs}
                min="0"
                inputMode="decimal"
                placeholder="e.g. 95"
                onChange={(e) => setFbs(e.target.value)}
                className="mt-1 w-full px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-900"
              />
            </label>
            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              HbA1c (%)
              <input
                type="number"
                step="0.1"
                value={hba1c}
                min="0"
                inputMode="decimal"
                placeholder="e.g. 5.4"
                onChange={(e) => setHba1c(e.target.value)}
                className="mt-1 w-full px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-900"
              />
            </label>
          </div>
          <div className={`px-3 py-2 rounded-xl border text-xs font-bold ${badgeClass(sugarStatus.tone)}`}>
            {sugarStatus.label}
          </div>
        </div>

        {/* BMI Box */}
        <div className="p-4 rounded-2xl bg-[#F4F9F6] dark:bg-slate-900/60 border border-emerald-100 dark:border-slate-700 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-[#059669] uppercase">{tx("Body Mass Index")}</span>
            <span className="text-xs font-bold text-slate-500">BMI: {bmiInfo.val}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {tx("Height (cm)")}
              <input
                type="number"
                value={heightCm}
                min="0"
                inputMode="decimal"
                placeholder="e.g. 170"
                onChange={(e) => setHeightCm(e.target.value)}
                className="mt-1 w-full px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-900"
              />
            </label>
            <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {tx("Weight (kg)")}
              <input
                type="number"
                value={weightKg}
                min="0"
                inputMode="decimal"
                placeholder="e.g. 68"
                onChange={(e) => setWeightKg(e.target.value)}
                className="mt-1 w-full px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-900"
              />
            </label>
          </div>
          <div className={`px-3 py-2 rounded-xl border text-xs font-bold ${badgeClass(bmiInfo.tone)}`}>
            {bmiInfo.label}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {tx("Your numbers stay on this screen. They are not saved or sent. Ranges can differ with age, pregnancy and health conditions.")}
        </p>
        <AskAIButton
          label={tx("Learn what these readings mean")}
          onClick={() =>
            onAskAI('What do blood pressure, fasting blood sugar, HbA1c and BMI measure, and what can I ask my doctor about them?')
          }
        />
      </div>
    </div>
  );
}

/* 3. MY FAMILY MICRO-APP */
function FamilyMicroApp({ onAskAI }) {
  const tx = useTx();
  const [profileKey, setProfileKey] = useState('senior');
  const [checked, setChecked] = useState({});
  const profiles = translateData(tx, FAMILY_PROFILES);
  const active = profiles[profileKey];

  const completedCount = active.checklist.filter((c) => checked[`${profileKey}_${c.id}`]).length;

  return (
    <div className="bg-white dark:bg-[#0F1C36] rounded-3xl border border-emerald-200/90 dark:border-slate-800 p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[#059669]" />
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {tx("Family care checklists")}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(profiles).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => setProfileKey(key)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                profileKey === key
                  ? 'landing-nav-pill-active text-white'
                  : 'bg-[#F2F8F5] text-slate-700 hover:bg-emerald-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3.5 rounded-2xl bg-[#F4F9F6] dark:bg-slate-900/60 border border-emerald-100 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-black text-[#059669] uppercase">{tx("Focus Area")}</div>
          <div className="text-sm font-bold text-slate-800 dark:text-slate-100">{active.focus}</div>
        </div>
        <span className="px-3 py-1 rounded-full bg-white text-[#059669] border border-emerald-200 text-xs font-black">
          {completedCount} / {active.checklist.length} {tx("Checked")}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {active.checklist.map((item) => {
          const k = `${profileKey}_${item.id}`;
          const isDone = Boolean(checked[k]);
          return (
            <label
              key={k}
              className={`flex items-start gap-2.5 p-3 rounded-2xl border cursor-pointer transition-all ${
                isDone
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:border-emerald-300'
              }`}
            >
              <input
                type="checkbox"
                checked={isDone}
                onChange={() => setChecked((prev) => ({ ...prev, [k]: !prev[k] }))}
                className="mt-0.5 w-4 h-4 rounded text-[#059669]"
              />
              <span className="text-xs sm:text-sm font-semibold leading-snug">{item.text}</span>
            </label>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
        <span className="text-xs text-slate-500">
          {tx("General checklist:")} {active.label}
        </span>
        <AskAIButton
          label={tx("Ask Health2App AI")}
          onClick={() => onAskAI(active.prompt)}
        />
      </div>
    </div>
  );
}

/* 4. MY PARENTING MICRO-APP (Pediatric Fever & Red-Flag Guidance) */
function ParentingMicroApp({ onAskAI }) {
  const tx = useTx();
  const [ageGroup, setAgeGroup] = useState('1-5y');
  const [tempF, setTempF] = useState(98.6);
  const [flags, setFlags] = useState({
    lethargy: false,
    breathing: false,
    rash: false,
    dehydration: false
  });

  const tempC = (((Number(tempF) || 98.6) - 32) * (5 / 9)).toFixed(1);
  const hasAnyFlag = Object.values(flags).some(Boolean);

  const triage = useMemo(() => {
    const t = Number(tempF) || 98.6;
    if (hasAnyFlag || (ageGroup === 'under3m' && t >= 100.4) || t >= 104) {
      return {
        level: tx('Get medical help now. Call 112 or go to the nearest emergency department.'),
        box: 'bg-rose-50 border-rose-300 text-rose-800',
        note:
          ageGroup === 'under3m' && t >= 100.4
            ? tx("Any fever ≥100.4°F (38°C) in an infant under 3 months needs urgent medical assessment.")
            : tx("These warning signs or a very high fever need urgent medical assessment.")
      };
    }
    if (t >= 102 || (ageGroup === '3-12m' && t >= 99.5)) {
      return {
        level: tx('Speak to a children’s doctor today'),
        box: 'bg-amber-50 border-amber-300 text-amber-900',
        note: tx("Keep offering usual feeds or fluids and watch how alert your child is.")
      };
    }
    if (t >= 99.5) {
      return {
        level: tx('Keep watching your child'),
        box: 'bg-emerald-50 border-emerald-300 text-emerald-900',
        note: tx("Watch alertness, wet nappies and fluids. Speak to a doctor if the fever lasts, or if you are worried.")
      };
    }
    return {
      level: tx('Not in the usual fever range'),
      box: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      note: tx("A normal temperature does not rule out illness. If your child looks unwell, speak to a doctor.")
    };
  }, [ageGroup, tempF, hasAnyFlag]);

  return (
    <div className="bg-white dark:bg-[#0F1C36] rounded-3xl border dark:border-slate-800 p-4 sm:p-6 shadow-sm space-y-4" style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Baby className="w-5 h-5 text-[#059669]" />
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {tx("Child fever: general warning signs")}
          </h3>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-[#059669] border border-emerald-200">
          {tx("General information")}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-[#F4F9F6] space-y-3 border border-emerald-100">
          <div className="text-xs font-black text-[#059669] uppercase">{tx("1. Child Age Group")}</div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'under3m', label: tx("Under 3 Months") },
              { id: '3-12m', label: tx("3–12 Months") },
              { id: '1-5y', label: tx("1–5 Years") },
              { id: '5y+', label: tx("5+ Years") }
            ].map((ag) => (
              <button
                key={ag.id}
                type="button"
                onClick={() => setAgeGroup(ag.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  ageGroup === ag.id
                    ? 'landing-nav-pill-active text-white border-transparent'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {ag.label}
              </button>
            ))}
          </div>

          <div className="pt-1">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
              <span className="flex items-center gap-1"><Thermometer className="w-3.5 h-3.5 text-[#059669]" /> {tx("Temperature")}</span>
              <span className="text-[#059669] font-black">{tempF}°F ({tempC}°C)</span>
            </div>
            <input aria-label={tx("Temperature")}
              type="range"
              min="97.5"
              max="105.0"
              step="0.2"
              value={tempF}
              onChange={(e) => setTempF(e.target.value)}
              className="w-full accent-[#059669] cursor-pointer"
            />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#F4F9F6] space-y-2.5 border border-emerald-100">
          <div className="text-xs font-black text-[#059669] uppercase">{tx("2. Warning signs")}</div>
          {[
            { key: 'lethargy', label: tx("Very sleepy, limp, or crying that will not stop") },
            { key: 'breathing', label: tx("Fast or difficult breathing, or grunting") },
            { key: 'rash', label: tx("Purple or red spots that do not fade when pressed") },
            { key: 'dehydration', label: tx("Refusing all fluids, or no wet nappy for 6 hours") }
          ].map((f) => (
            <label key={f.key} className="flex items-start gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={flags[f.key]}
                onChange={() => setFlags((prev) => ({ ...prev, [f.key]: !prev[f.key] }))}
                className="mt-0.5 w-4 h-4 rounded text-rose-700"
              />
              <span>{f.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className={`p-4 rounded-2xl border ${triage.box} space-y-1`}>
        <div className="text-xs sm:text-sm font-black">{triage.level}</div>
        <p className="text-xs font-medium leading-relaxed">{triage.note}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="text-xs text-slate-500">{tx("Do not give aspirin to a child unless a doctor has told you to.")}</span>
        <AskAIButton
          label={tx("Ask about child fever")}
          onClick={() => onAskAI('What general warning signs should parents know about when a child has a fever, and what can I ask the doctor?')}
        />
      </div>
    </div>
  );
}

/* 5. MY FOOD MICRO-APP */
function FoodMicroApp({ onAskAI }) {
  const tx = useTx();
  const [goal, setGoal] = useState('diabetic');
  const [glasses, setGlasses] = useState(0);
  const plans = translateData(tx, NUTRITION_PLANS);
  const plan = plans[goal];

  return (
    <div className="bg-white dark:bg-[#0F1C36] rounded-3xl border border-emerald-200/90 dark:border-slate-800 p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Apple className="w-5 h-5 text-[#059669]" />
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {tx("Food and nutrition basics")}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(plans).map(([k, v]) => (
            <button
              key={k}
              type="button"
              onClick={() => setGoal(k)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                goal === k ? 'landing-nav-pill-active text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-[#F4F9F6] border border-emerald-100 space-y-1.5">
        <div className="text-xs font-black text-[#059669] uppercase">{plan.badge}{tx(": general idea")}</div>
        <div className="text-sm font-bold text-slate-800">{plan.plateRule}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {plan.swaps.map((s, idx) => (
          <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="text-[11px] font-bold text-rose-700 line-through">{s.from}</div>
            <div className="text-xs font-extrabold text-[#059669]">→ {s.to}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-sky-50/70 border border-sky-200">
        <div className="flex items-center gap-2">
          <Droplets className="w-4 h-4 text-sky-600" />
          <span className="text-xs font-bold text-slate-800">{tx("Glasses of water today:")} {glasses}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setGlasses((g) => Math.max(0, g - 1))}
            aria-label={tx("Remove one glass")}
            className="w-10 h-10 rounded-lg bg-white border border-sky-200 font-black text-slate-700 cursor-pointer"
          >
            -
          </button>
          <button
            type="button"
            onClick={() => setGlasses((g) => Math.min(12, g + 1))}
            aria-label={tx("Add one glass")}
            className="w-10 h-10 rounded-lg bg-sky-700 text-white font-black cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="text-xs text-slate-600 font-medium max-w-xl">{plan.tip} {tx("If you have diabetes, kidney or heart disease, or are pregnant, ask your doctor or dietitian before changing your diet.")}</span>
        <AskAIButton
          label={tx("Ask Health2App AI")}
          onClick={() =>
            onAskAI(tx('Explain general food ideas often discussed for: {x}. What should I ask a dietitian or doctor?', { x: plan.label }))
          }
        />
      </div>
    </div>
  );
}

/* 6. MY MIND MICRO-APP (Interactive 4-7-8 Breathing Timer + Stress Check) */
function MindMicroApp({ onAskAI }) {
  const tx = useTx();
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [stressScore, setStressScore] = useState({ sleep: 0, worry: 0, focus: 0 });

  const phases = [
    { name: tx("Inhale Gently"), duration: 4, color: 'bg-emerald-700' },
    { name: tx("Hold Softly"), duration: 7, color: 'bg-teal-600' },
    { name: tx("Exhale Slowly"), duration: 8, color: 'bg-indigo-600' }
  ];

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setElapsed((n) => n + 1), 1000);
    return () => clearInterval(timer);
  }, [running]);

  const totalCheck = stressScore.sleep + stressScore.worry + stressScore.focus;
  const pos = elapsed % 19;
  const phaseIdx = pos < 4 ? 0 : pos < 11 ? 1 : 2;
  const currentPhase = phases[phaseIdx];
  const secondsLeft = [4, 11, 19][phaseIdx] - pos;

  return (
    <div className="bg-white dark:bg-[#0F1C36] rounded-3xl border border-emerald-200/90 dark:border-slate-800 p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-[#059669]" />
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {tx("Breathing exercise and check-in")}
          </h3>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-[#059669] border border-emerald-200">
          {tx("4-7-8 breathing")}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Breathing Timer */}
        <div className="p-4 rounded-2xl bg-[#F4F9F6] border border-emerald-100 flex flex-col items-center justify-center text-center space-y-3">
          <div className={`w-28 h-28 rounded-full ${currentPhase.color} text-white flex flex-col items-center justify-center shadow-md transition-colors duration-500`}>
            <span className="text-2xl font-black">{secondsLeft}s</span>
            <span className="text-[11px] font-bold uppercase tracking-wide">{currentPhase.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#059669] text-white text-xs font-bold cursor-pointer"
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{running ? tx("Pause") : tx("Start 4-7-8")}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setElapsed(0);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{tx("Reset")}</span>
            </button>
          </div>
        </div>

        {/* Stress Check-in */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="text-xs font-black text-slate-800 uppercase">{tx("How have you been feeling? (0–3)")}</div>
          {[
            { key: 'worry', label: tx("Feeling overwhelmed or racing thoughts") },
            { key: 'sleep', label: tx("Restlessness or waking up tense") },
            { key: 'focus', label: tx("Mental fatigue / difficulty focusing") }
          ].map((q) => (
            <div key={q.key} className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>{q.label}</span>
                <span className="font-black text-[#059669]">{stressScore[q.key]}/3</span>
              </div>
              <input aria-label={q.label}
                type="range"
                min="0"
                max="3"
                value={stressScore[q.key]}
                onChange={(e) => setStressScore((p) => ({ ...p, [q.key]: Number(e.target.value) }))}
                className="w-full accent-[#059669] cursor-pointer"
              />
            </div>
          ))}
          <div className="p-2.5 rounded-xl bg-white border border-emerald-200 text-xs font-bold text-[#059669]">
            {totalCheck >= 7 ? tx("You rated several things high. Consider talking to a doctor or counsellor.") : totalCheck >= 4 ? tx("Some strain. Rest and talking to someone you trust may help.") : tx("Low ratings. Check in again if things change.")}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="text-xs text-slate-500">{tx("This is not a medical test. Stop the breathing exercise if you feel dizzy. If you might harm yourself, call 112 now.")}</span>
        <AskAIButton
          label={tx("Ask about stress")}
          onClick={() =>
            onAskAI(
              'What are general ways people cope with stress, and when should someone speak to a doctor or counsellor?'
            )
          }
        />
      </div>
    </div>
  );
}

/* 7. MY SLEEP MICRO-APP (Circadian 90-min Cycle Calculator & Apnea Check) */
function SleepMicroApp({ onAskAI }) {
  const tx = useTx();
  const [wakeTime, setWakeTime] = useState('06:30');
  const [apneaFlags, setApneaFlags] = useState({ snoring: false, tired: false, gasp: false });

  const bedtimes = useMemo(() => {
    const [hh, mm] = (wakeTime || '06:30').split(':').map(Number);
    const wakeMins = (hh || 0) * 60 + (mm || 0);
    return [6, 5, 4].map((cycles) => {
      const fallAsleepBuffer = 15;
      let bedMins = wakeMins - cycles * 90 - fallAsleepBuffer;
      while (bedMins < 0) bedMins += 1440;
      const bH = Math.floor(bedMins / 60) % 24;
      const bM = bedMins % 60;
      const ampm = bH >= 12 ? 'PM' : 'AM';
      const dispH = bH % 12 === 0 ? 12 : bH % 12;
      return {
        cycles,
        hours: (cycles * 1.5).toFixed(1),
        time: `${dispH}:${String(bM).padStart(2, '0')} ${ampm}`
      };
    });
  }, [wakeTime]);

  const apneaCount = Object.values(apneaFlags).filter(Boolean).length;

  return (
    <div className="bg-white dark:bg-[#0F1C36] rounded-3xl border dark:border-slate-800 p-4 sm:p-6 shadow-sm space-y-4" style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Bed className="w-5 h-5 text-[#059669]" />
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {tx("Bedtime planner")}
          </h3>
        </div>
        <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
          <Clock className="w-4 h-4 text-[#059669]" />
          <span>{tx("Wake-up Time:")}</span>
          <input
            type="time"
            value={wakeTime}
            onChange={(e) => setWakeTime(e.target.value)}
            className="px-2.5 py-1 rounded-xl border border-slate-200 bg-white font-bold text-slate-900"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {bedtimes.map((b) => (
          <div
            key={b.cycles}
            className={`p-4 rounded-2xl border text-center ${
              b.cycles === 5 ? 'bg-slate-50 border-slate-200' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="text-[11px] font-black text-[#059669] uppercase">
              {tx("About")} {b.hours} {tx("hours of sleep")}
            </div>
            <div className="text-xl font-black text-slate-900 mt-1">{b.time}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">{tx("Includes 15 minutes to fall asleep")}</div>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-[#F4F9F6] border border-emerald-100 space-y-2">
        <div className="text-xs font-black text-[#059669] uppercase">{tx("Snoring and tiredness")}</div>
        <div className="flex flex-wrap gap-3">
          {[
            { k: 'snoring', l: tx('Loud snoring on most nights') },
            { k: 'tired', l: tx('Tired in the day even after 7 hours in bed') },
            { k: 'gasp', l: tx('Waking up gasping or with a headache') }
          ].map((item) => (
            <label key={item.k} className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={apneaFlags[item.k]}
                onChange={() => setApneaFlags((p) => ({ ...p, [item.k]: !p[item.k] }))}
                className="w-4 h-4 rounded text-[#059669]"
              />
              <span>{item.l}</span>
            </label>
          ))}
        </div>
        {apneaCount >= 2 && (
          <div className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl">
            {tx("These can have several causes. It is worth telling your doctor about them.")}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="text-xs text-slate-500">{tx("Sleep needs vary. Most adults need at least 7 hours.")}</span>
        <AskAIButton
          label={tx("Ask about sleep")}
          onClick={() =>
            onAskAI(
              'What are general good sleep habits, and when should snoring or tiredness be discussed with a doctor?'
            )
          }
        />
      </div>
    </div>
  );
}

/* 8. MY BEAUTY MICRO-APP (Dermatology & Barrier Routine Builder) */
function BeautyMicroApp({ onAskAI }) {
  const tx = useTx();
  const [concernKey, setConcernKey] = useState('acne');
  const concerns = translateData(tx, BEAUTY_CONCERNS);
  const data = concerns[concernKey];

  return (
    <div className="bg-white dark:bg-[#0F1C36] rounded-3xl border border-pink-200/80 dark:border-slate-800 p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#059669]" />
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {tx("Skin and hair care basics")}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(concerns).map(([k, v]) => (
            <button
              key={k}
              type="button"
              onClick={() => setConcernKey(k)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                concernKey === k ? 'landing-nav-pill-active text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-emerald-200 space-y-2">
          <div className="text-xs font-black text-[#059669] uppercase">{tx("Commonly discussed ingredients")}</div>
          <ul className="space-y-1 text-xs font-semibold text-slate-700">
            {data.safeIngredients.map((i) => (
              <li key={i} className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />{i}</li>
            ))}
          </ul>
          <div className="pt-2 border-t border-emerald-200/70 text-xs text-slate-700">
            <span className="font-black text-[#059669]">{tx("Morning:")}</span> {data.amRoutine}
          </div>
          <div className="text-xs text-slate-700">
            <span className="font-black text-[#059669]">{tx("Night:")}</span> {data.pmRoutine}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#FFF1F2] border border-rose-200 space-y-2">
          <div className="text-xs font-black text-rose-800 uppercase">{tx("Often best avoided")}</div>
          <ul className="space-y-1 text-xs font-semibold text-slate-700">
            {data.avoid.map((i) => (
              <li key={i} className="flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 text-rose-700 shrink-0" />{i}</li>
            ))}
          </ul>
          <div className="mt-2 p-2.5 rounded-xl bg-white border border-rose-200 text-[11.5px] font-bold text-rose-800">
            {tx("When to see a skin doctor:")} {data.redFlag}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="text-xs text-slate-500">{tx("Patch-test new products first. Ask a doctor before use if you are pregnant or have a skin condition.")}</span>
        <AskAIButton
          label={tx("Ask Health2App AI")}
          onClick={() => onAskAI(tx('Explain common causes of: {x}. What can I ask a skin doctor?', { x: data.label }))}
        />
      </div>
    </div>
  );
}

/* 9. MY LAB TESTS MICRO-APP (Interactive Biomarker Decoder) */
function LabTestsMicroApp({ onAskAI }) {
  const tx = useTx();
  const [panelId, setPanelId] = useState('cbc');
  const [values, setValues] = useState(() => {
    const map = {};
    LAB_PANELS.forEach((p) => {
      p.markers.forEach((m) => {
        map[m.key] = '';
      });
    });
    return map;
  });

  const panels = translateData(tx, LAB_PANELS);
  const activePanel = panels.find((p) => p.id === panelId) || panels[0];

  const getStatus = (marker, val) => {
    const num = Number(val);
    if (val === '' || Number.isNaN(num)) return { tag: tx('Not entered'), cls: 'bg-white text-slate-600 border-slate-200', note: '' };
    if (num < marker.min) return { tag: tx('Below range'), cls: 'bg-amber-100 text-amber-900 border-amber-300', note: marker.lowNote };
    if (num > marker.max) return { tag: tx('Above range'), cls: 'bg-amber-100 text-amber-900 border-amber-300', note: marker.highNote };
    return { tag: tx('Within range'), cls: 'bg-emerald-100 text-emerald-900 border-emerald-300', note: tx("Within this general adult range.") };
  };

  return (
    <div className="bg-white dark:bg-[#0F1C36] rounded-3xl border border-emerald-200/90 dark:border-slate-800 p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-5 h-5 text-[#059669]" />
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {tx("Understand lab test ranges")}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {panels.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPanelId(p.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                panelId === p.id ? 'landing-nav-pill-active text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {activePanel.markers.map((m) => {
          const val = values[m.key];
          const status = getStatus(m, val);
          return (
            <div key={m.key} className="p-3.5 rounded-2xl bg-[#F4F9F6] border border-emerald-100 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black text-slate-800">{m.label}</span>
                <span className={`text-[11px] font-black px-2 py-0.5 rounded-full border ${status.cls}`}>
                  {status.tag}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="any"
                  value={val}
                  min="0"
                  placeholder={`${m.defaultVal}`}
                  aria-label={m.label}
                  onChange={(e) => setValues((prev) => ({ ...prev, [m.key]: e.target.value }))}
                  className="w-32 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-900"
                />
                <span className="text-[11px] font-semibold text-slate-500">
                  {tx("General range:")} {m.min}–{m.max} {m.unit}
                </span>
              </div>
              <p className="text-[11.5px] text-slate-600 leading-snug">{status.note}</p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="text-xs text-slate-500">{tx("Use the range printed on your own report. A result outside a range is not a diagnosis. Your numbers stay on this screen.")}</span>
        <AskAIButton
          label={tx('Learn about {x}', { x: activePanel.name })}
          onClick={() => onAskAI(tx('What does the {x} test measure, and what questions can I ask my doctor about my report?', { x: activePanel.name }))}
        />
      </div>
    </div>
  );
}

/* 10. MY MEDICINES MICRO-APP (Drug Safety, Timing & Interaction Guide) */
function MedicinesMicroApp({ onAskAI }) {
  const tx = useTx();
  const [medId, setMedId] = useState(MEDICINE_GUIDE_LIST[0].id);
  const medicines = translateData(tx, MEDICINE_GUIDE_LIST);
  const med = medicines.find((m) => m.id === medId) || medicines[0];

  return (
    <div className="bg-white dark:bg-[#0F1C36] rounded-3xl border border-emerald-200/90 dark:border-slate-800 p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Pill className="w-5 h-5 text-[#059669]" />
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {tx("Medicine overviews")}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {medicines.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMedId(m.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                medId === m.id ? 'landing-nav-pill-active text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {m.name.split('(')[0].trim()}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-[#F4F9F6] border border-emerald-100 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-black text-[#059669] uppercase">{med.category}</div>
            <div className="text-base font-black text-slate-900">{med.name}</div>
          </div>
          <ShieldCheck className="w-5 h-5 text-[#059669]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white border border-emerald-100">
            <span className="font-black text-[#059669] block mb-0.5">{tx("Timing")}</span>
            <span className="text-slate-700 font-medium">{med.timing}</span>
          </div>
          <div className="p-3 rounded-xl bg-white border border-emerald-100">
            <span className="font-black text-[#059669] block mb-0.5">{tx("How much?")}</span>
            <span className="text-slate-700 font-medium">{med.maxDaily}</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          <span className="font-black block mb-0.5">{tx("Good to know")}</span>
          {med.caution}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-black text-rose-700 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {tx("Check with a doctor first if:")}
          </span>
          {med.avoidIf.map((a) => (
            <span key={a} className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200 font-semibold">
              {a}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="text-xs text-slate-500">{tx("Do not start, stop or change a medicine without speaking to your doctor or pharmacist.")}</span>
        <AskAIButton
          label={tx("Ask Health2App AI")}
          onClick={() =>
            onAskAI(tx('What is {x} generally used for, what are common side effects, and what should I ask my doctor or pharmacist?', { x: med.name }))
          }
        />
      </div>
    </div>
  );
}

/* GENERAL GUIDE for topics without an interactive tool */
function TopicGuide({ guide, onAskAI }) {
  const tx = useTx();
  return (
    <div className="bg-white rounded-3xl border p-4 sm:p-6 shadow-sm space-y-4" style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
        <div className="md:col-span-3">
          <h3 className="text-base sm:text-lg font-black text-slate-900">{tx("Good to know")}</h3>
          <ul className="mt-2 space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
            {guide.learn.map((text) => <li key={text}>{text}</li>)}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="text-base sm:text-lg font-black text-slate-900">{tx("Questions to ask")}</h3>
          <ul className="mt-2 space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
            {guide.ask.map((text) => <li key={text}>{text}</li>)}
          </ul>
        </div>
      </div>
      <p className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950">
        <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
        {guide.caution}
      </p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-slate-500">{tx("General education")}</span>
        <AskAIButton onClick={() => onAskAI(guide.prompt)} />
      </div>
    </div>
  );
}

const TOOLS = {
  symptoms: SymptomsMicroApp,
  'personal-health': PersonalHealthMicroApp,
  'chronic-conditions': PersonalHealthMicroApp,
  family: FamilyMicroApp,
  'special-care': FamilyMicroApp,
  parenting: ParentingMicroApp,
  'food-nutrition': FoodMicroApp,
  'mind-emotions': MindMicroApp,
  sleep: SleepMicroApp,
  beauty: BeautyMicroApp,
  'medicine-tests': LabTestsMicroApp,
  'medicines-tests': LabTestsMicroApp,
  medicines: MedicinesMicroApp,
};

export default function CategoryMicroApp({ categoryId, onAskAI, onNavigateHome }) {
  const tx = useTx();
  const id = (categoryId || '').toLowerCase();
  const Tool = TOOLS[id];
  const guide = translateData(tx, TOPIC_GUIDES[id]);
  if (!Tool && !guide) return null;

  return (
    <div className="space-y-2">
      {Tool ? <Tool onAskAI={onAskAI} onNavigateHome={onNavigateHome} /> : <TopicGuide guide={guide} onAskAI={onAskAI} />}
      <p className="px-1 text-xs font-medium text-slate-500">
        {tx("Review pending: this content has not yet been medically reviewed. For health education, not for diagnosis or treatment.")}
      </p>
    </div>
  );
}
