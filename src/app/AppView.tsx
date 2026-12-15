// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import type { V } from './viewTypes';
import { BreakBanner } from '../features/banners/BreakBanner';
import { BreakScreen } from '../features/breaks/BreakScreen';
import { HappyHourBanner } from '../features/banners/HappyHourBanner';
import { StreakBanner } from '../features/banners/StreakBanner';
import { Celebrations } from '../features/effects/Celebrations';
import { Flash } from '../features/effects/Flash';
import { Snow } from '../features/effects/Snow';
import { Toasts } from '../features/effects/Toasts';
import { Header } from '../features/header/Header';
import { NavTabs } from '../features/header/NavTabs';
import { MachineOverlay } from '../features/machine/MachineOverlay';
import { RewardsPage } from '../features/rewards/RewardsPage';
import { TasksPage } from '../features/tasks/TasksPage';
import { ResetDialog } from '../features/vault/ResetDialog';
import { VaultPage } from '../features/vault/VaultPage';

export function AppView({ v }: { v: V }) {
  return (
    <div
      className={`m-page ${v.themeCls}`}
      style={{
        minHeight: '100vh',
        boxSizing: 'border-box',
        background: v.T.bg,
        color: v.T.text,
        fontFamily: 'Inter, system-ui, sans-serif',
        padding: '24px 20px 56px',
      }}
    >
      {/* A full-screen break hides the page, so nothing behind it can be seen, clicked or tabbed to. */}
      <div inert={v.brkFull} style={{ visibility: v.brkFull ? 'hidden' : undefined }}>
        <div className="m-stack" style={{ maxWidth: '1240px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <Header v={v} />
          <NavTabs v={v} />
          <HappyHourBanner v={v} />
          <BreakBanner v={v} />
          <StreakBanner v={v} />
          <TasksPage v={v} />
          <RewardsPage v={v} />
          <VaultPage v={v} />
        </div>
        <MachineOverlay v={v} />
      </div>
      <BreakScreen v={v} />
      <Snow v={v} />
      <Celebrations v={v} />
      <Flash v={v} />
      <ResetDialog v={v} />
      <Toasts v={v} />
    </div>
  );
}
