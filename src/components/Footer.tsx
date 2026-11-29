import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-n-200 bg-n-100/50 py-6 px-4 sm:px-6 lg:px-12 text-center text-xs text-n-500 mt-12 transition-colors">
      <div className="max-w-[1920px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>
          © 2026 TRAZA Agro Precision Tech. Todos los derechos reservados.
        </p>
        <div className="flex items-center gap-2 text-[11px] font-medium text-n-400">
          <span className="w-2 h-2 rounded-full bg-y-400 inline-block"></span>
          <span>Interfaces diseñadas bajo criterios WCAG 2.1 AA</span>
        </div>
      </div>
    </footer>
  );
};
