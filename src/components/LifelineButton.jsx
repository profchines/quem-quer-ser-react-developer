import React from 'react';
export function LifelineButton({ icon: Icon, label, available, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!available}
      title={label}
      className={`flex min-h-16 items-center justify-center gap-2 rounded-lg border px-4 text-lg font-black transition ${
        available
          ? 'border-cyan-300/40 bg-cyan-300/10 text-cyan-50 hover:bg-cyan-300/20'
          : 'border-white/10 bg-white/[0.03] text-white/30'
      }`}
    >
      <Icon className="h-6 w-6" />
      <span>{label}</span>
    </button>
  );
}
