// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import type { V } from '../../app/viewTypes';
import { MachinePicker } from './MachinePicker';
import { BlindBox } from '../../games/blindbox/BlindBox';
import { ClassicMachine } from '../../games/classic/ClassicMachine';
import { Pachislot } from '../../games/pachislot/Pachislot';
import { PrizeWheel } from '../../games/prizewheel/PrizeWheel';
import { LootBox } from '../../games/lootbox/LootBox';
import { CardPack } from '../../games/packs/CardPack';
import { PullTab } from '../../games/pulltab/PullTab';
import { Roulette } from '../../games/roulette/Roulette';
import { ScratchCard } from '../../games/scratch/ScratchCard';
import { VideoSlot } from '../../games/video/VideoSlot';

export function MachineOverlay({ v }: { v: V }) {
  return (
    <>
      {v.showMachine ? (
        <>
          <div
            // A new key per step, so a scrolled picker never leaves the machine scrolled too.
            key={v.rollChoose ? 'pick' : 'play'}
            className="m-dialog m-machine"
            role="dialog"
            aria-modal="true"
            aria-label="Prize game"
            style={{
              position: 'fixed',
              inset: '0',
              zIndex: '50',
              background: v.T.overlay,
              display: 'flex',
              padding: '16px 8px',
              boxSizing: 'border-box',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', maxWidth: '100%', margin: 'auto' }}>
              <MachinePicker v={v} />
              <ScratchCard v={v} />
              <PullTab v={v} />
              <PrizeWheel v={v} />
              <Roulette v={v} />
              <LootBox v={v} />
              <CardPack v={v} />
              <BlindBox v={v} />
              <VideoSlot v={v} />
              <Pachislot v={v} />
              <ClassicMachine v={v} />
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
