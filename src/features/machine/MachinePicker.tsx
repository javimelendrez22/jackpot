// Converted from the Design canvas file Main.dc.html. Edit freely: this is now the source.
import { Fragment } from 'react';
import type { V } from '../../app/viewTypes';
import { BlindBoxPickerCard } from '../../games/blindbox/BlindBoxPickerCard';
import { ClassicPickerCard } from '../../games/classic/ClassicPickerCard';
import { LootBoxPickerCard } from '../../games/lootbox/LootBoxPickerCard';
import { PachislotPickerCard } from '../../games/pachislot/PachislotPickerCard';
import { CardPackPickerCard } from '../../games/packs/CardPackPickerCard';
import { PrizeWheelPickerCard } from '../../games/prizewheel/PrizeWheelPickerCard';
import { PullTabPickerCard } from '../../games/pulltab/PullTabPickerCard';
import { RoulettePickerCard } from '../../games/roulette/RoulettePickerCard';
import { ScratchPickerCard } from '../../games/scratch/ScratchPickerCard';
import { VideoPickerCard } from '../../games/video/VideoPickerCard';

export function MachinePicker({ v }: { v: V }) {
  return (
    <>
      {v.rollChoose ? (
        <>
          <div
            className="pop m-picker"
            style={{
              width: '1010px',
              maxWidth: 'calc(100vw - 24px)',
              background: v.T.panel,
              border: `1px solid ${v.T.line}`,
              borderRadius: '24px',
              padding: '22px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              boxShadow: '0 30px 60px rgba(0,0,0,.6)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', textAlign: 'center' }}>
              <div style={{ fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase', color: v.rollKickerCol }}>
                {v.rollKicker}
              </div>
              <div style={{ fontSize: '18px', fontWeight: '600', color: v.T.text, overflowWrap: 'anywhere' }}>{v.rollTask}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px' }}>
                {(v.rollChips || []).map((k: any, $index: number) => (
                  <Fragment key={$index}>
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: '700',
                        color: k.color,
                        border: `1px solid ${k.color}`,
                        borderRadius: '99px',
                        padding: '3px 10px',
                      }}
                    >
                      {k.text}
                    </span>
                  </Fragment>
                ))}
              </div>
            </div>
            <h2 style={{ margin: '0', textAlign: 'center', fontFamily: 'Bungee, sans-serif', fontSize: '24px', color: v.T.text }}>
              Choose your game
            </h2>
            <div
              className="m-picks"
              style={{ alignSelf: 'center', maxWidth: '940px', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px' }}
            >
              <ClassicPickerCard v={v} />
              <VideoPickerCard v={v} />
              <PachislotPickerCard v={v} />
              <ScratchPickerCard v={v} />
              <PullTabPickerCard v={v} />
              <PrizeWheelPickerCard v={v} />
              <RoulettePickerCard v={v} />
              <LootBoxPickerCard v={v} />
              <CardPackPickerCard v={v} />
              <BlindBoxPickerCard v={v} />
            </div>
            <p style={{ margin: '0', textAlign: 'center', fontSize: '12px', color: v.T.muted }}>Same odds and payouts on every game.</p>
            <div style={{ display: v.fpCancelDisp, justifyContent: 'center' }}>
              <button
                onClick={v.cancelFree}
                style={{
                  minHeight: '44px',
                  padding: '0 20px',
                  borderRadius: '10px',
                  border: `1px solid ${v.T.line2}`,
                  background: 'transparent',
                  color: v.T.text,
                  fontWeight: '700',
                  fontSize: '13px',
                }}
              >
                Not now, keep my chip
              </button>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
