import React from "react";

type AppShellProps = {
  topBar: React.ReactNode;
  bottomBar: React.ReactNode;
  children: React.ReactNode;
};

export default function AppShell({
  topBar,
  bottomBar,
  children,
}: AppShellProps) {
  return (
    <div className="app-shell-surface flex h-[900px] w-[430px] flex-col overflow-hidden rounded-[32px] border border-white/70">
      <div className="shrink-0 border-b border-[var(--app-border-soft)] bg-white/88 backdrop-blur">{topBar}</div>

      <div className="flex-1 overflow-y-auto bg-[linear-gradient(180deg,#fbfcff_0%,#f6f8fd_100%)]">
        {children}
      </div>

      <div className="shrink-0 border-t border-[var(--app-border-soft)] bg-white/94 backdrop-blur">
        {bottomBar}
      </div>
    </div>
  );
}
