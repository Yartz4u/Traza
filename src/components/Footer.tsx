import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-[#181b19]/50 py-6 px-4 sm:px-6 lg:px-12 text-center text-xs text-neutral-500 dark:text-neutral-400 mt-12 transition-colors">
      <div className="max-w-[1920px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>
          © 2026 TRAZA Agro Precision Tech. Todos los derechos reservados.
        </p>
        <div className="flex items-center gap-2 text-[11px] font-medium text-neutral-400 dark:text-neutral-500">
          <span className="w-2 h-2 rounded-full bg-y-green-500 inline-block"></span>
          <span>Interfaces diseñadas bajo criterios WCAG 2.1 AA</span>
        </div>
      </div>
    </footer>
  );
};
