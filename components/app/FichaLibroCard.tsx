'use client';

// "En este libro encontrarás": muestra los 3 primeros puntos y despliega el resto,
// para que la ficha no empuje la lista de capítulos demasiado abajo.

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, ChevronDown, Lightbulb } from 'lucide-react';
import type { FichaLibro } from '@/lib/fichas-libro';

const VISIBLES = 3;

export function FichaLibroCard({ ficha }: { ficha: FichaLibro }) {
  const reduce = useReducedMotion();
  const [abierta, setAbierta] = useState(false);
  const puntos = abierta ? ficha.encontraras : ficha.encontraras.slice(0, VISIBLES);

  return (
    <section aria-label="En este libro encontrarás" className="rounded-[var(--radius-card)] border border-[color-mix(in_oklab,var(--text-tertiary)_12%,transparent)] bg-[var(--surface)] p-4 shadow-[var(--shadow-card)]">
      <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--text-tertiary)]">En este libro encontrarás</h2>
      <span aria-hidden="true" className="mt-2 block h-px w-full" style={{ background: 'var(--hairline)' }} />

      <ul className="mt-3 space-y-3">
        {puntos.map((p, i) => (
          <motion.li
            key={p.texto}
            initial={{ opacity: 0, y: reduce ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: reduce ? 0 : (i < VISIBLES ? i : i - VISIBLES) * 0.05 }}
            className="flex items-start gap-3"
          >
            <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[color-mix(in_oklab,var(--accent)_12%,transparent)]">
              <Check size={12} color="var(--accent)" strokeWidth={3} />
            </span>
            <span className="min-w-0 flex-1 text-sm leading-snug">
              {p.texto}
              <span className="ml-1 whitespace-nowrap text-xs text-[var(--text-tertiary)]">{p.cita}</span>
            </span>
          </motion.li>
        ))}
      </ul>

      <motion.button
        type="button"
        whileTap={{ scale: reduce ? 1 : 0.97 }}
        onClick={() => setAbierta((v) => !v)}
        aria-expanded={abierta}
        className="mt-2 flex h-11 w-full items-center justify-center gap-1.5 text-sm font-semibold text-[var(--accent)] [touch-action:manipulation]"
      >
        {abierta ? 'Ver menos' : `Ver los ${ficha.encontraras.length} puntos`}
        <ChevronDown size={16} aria-hidden="true" className={abierta ? 'rotate-180' : ''} />
      </motion.button>

      <p className="mt-1 flex items-start gap-3 rounded-[var(--radius-button)] bg-[color-mix(in_oklab,var(--accent)_8%,transparent)] p-3 text-sm leading-snug">
        <Lightbulb size={18} color="var(--accent)" aria-hidden="true" className="shrink-0" />
        <span><span className="font-semibold">Para qué leerlo:</span> {ficha.paraQue.replace(/^Para /, 'para ')}</span>
      </p>
    </section>
  );
}
