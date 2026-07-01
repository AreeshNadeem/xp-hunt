import type { ReactNode } from 'react';

interface RetroTVProps {
  children: ReactNode;
  /** Small caption under the screen, e.g. "7 quests near you" */
  caption?: ReactNode;
}

/**
 * The recurring "screen" motif from the design brief — a chunky CRT/monitor
 * frame. Used three times in this app: idle on the hero, "AI is verifying…"
 * on the submission page, and the result state right after. Reusing the
 * same object for all three ties the gimmick to the actual product logic
 * instead of just decorating the homepage.
 */
export default function RetroTV({ children, caption }: RetroTVProps) {
  return (
    <div className="w-[230px]">
      <div className="pixel-border bg-blossom rounded-2xl p-3.5">
        <div className="crt-screen pixel-border bg-lavender rounded-lg min-h-[150px] px-3.5 py-4 flex flex-col justify-center">
          {children}
        </div>
        <div className="flex items-center gap-1.5 px-3 pt-2">
          <span className="w-3 h-3 rounded-full border-2 border-ink bg-ink-soft" />
          <span className="w-3 h-3 rounded-full border-2 border-ink bg-sky" />
          <span className="w-3 h-3 rounded-full border-2 border-ink bg-leaf" />
        </div>
      </div>
      <div className="w-10 h-3 bg-blossom border-3 border-ink mx-auto" style={{ borderWidth: 3 }} />
      <div className="w-20 h-2 bg-blossom border-3 border-ink mx-auto rounded-b-md" style={{ borderWidth: 3 }} />
      {caption && (
        <p className="font-pixel text-[8px] text-ink/70 text-center mt-3 leading-relaxed">{caption}</p>
      )}
    </div>
  );
}
