// Vault actions: fresh-start reset, save backup and import.
import { backupText, parseBackup } from '../../core/save';
import { gemZero, money, statsZero } from '../../core/util';

export const vaultMethods = {
  resetOk() {
    return this.state.resetTxt.trim().toUpperCase() === 'RESET';
  },
  openReset() {
    if (this.state.spinning || this.state.wheelSpinning || this.state.roll) return;
    this.setState({ resetStep: 1, resetTxt: '' });
    this.sfx('tap');
  },
  closeReset() {
    this.setState({ resetStep: 0, resetTxt: '' });
  },
  doReset() {
    const s = this.state;
    if (s.resetStep !== 2 || !this.resetOk() || s.spinning || s.wheelSpinning || s.roll) return;
    this.setState({
      xp: 0,
      level: 1,
      coins: 0,
      totalEarned: 0,
      vipPaid: 0,
      streak: 0,
      lastDay: null,
      today: 0,
      todayKey: null,
      combo: 0,
      lastDoneAt: 0,
      jackpot: 0,
      chestPts: 0,
      shields: 0,
      totalDone: 0,
      gems: gemZero(),
      setsPaid: 0,
      chips: 0,
      stats: statsZero(),
      achieved: {},
      wins: [],
      ledger: [],
      earnedBy: {},
      ledFilter: 'all',
      cashShown: 0,
      resetStep: 0,
      resetTxt: '',
    });
    this.pushToasts([['All-time stats reset. Fresh start. Go finish something.', '#4FC3FF']]);
  },
  backupJson() {
    return backupText(this.state);
  },
  toggleBackup() {
    if (this.state.backupOpen) {
      this.setState({ backupOpen: false, backupTxt: '', backupMsg: '' });
      return;
    }
    this.setState({ backupOpen: true, backupTxt: this.backupJson(), backupMsg: '', backupOk: true });
    this.sfx('tap');
  },
  copyBackup() {
    const txt = this.backupJson();
    this.setState({ backupTxt: txt });
    const fallback = () => {
      try {
        const el = document.getElementById('backupText');
        if (el) {
          el.focus();
          (el as any).select();
        }
      } catch (e) {}
      this.setState({ backupMsg: 'Copy was blocked here. The text is selected: press Ctrl+C (or Cmd+C).', backupOk: false });
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => {
          this.setState({ backupMsg: 'Copied. Keep it somewhere safe.', backupOk: true });
          this.sfx('collect');
        }, fallback);
      } else fallback();
    } catch (e) {
      fallback();
    }
  },
  // ---------- import (new in the repo version)
  checkImport() {
    const r = parseBackup(this.state.importTxt);
    if (r.ok === false) {
      this.setState({ importMsg: (r as any).error, importOk: false, importPending: null });
      return;
    }
    const d = r.data;
    const open = (d.tasks || []).filter((t) => !t.done).length;
    const when = r.exportedAt
      ? ' from ' + new Date(r.exportedAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
      : '';
    this.setState({
      importPending: d,
      importOk: true,
      importMsg:
        'Backup' +
        when +
        ': ' +
        money(d.coins || 0) +
        ' cash, level ' +
        (d.level || 1) +
        ', ' +
        open +
        ' open task' +
        (open === 1 ? '' : 's') +
        ', ' +
        (d.chips || 0) +
        ' chips. Importing replaces everything here.',
    });
    this.sfx('tap');
  },
  doImport() {
    const s = this.state;
    const d = s.importPending;
    if (!d || s.roll || s.spinning || s.wheelSpinning) return;
    clearInterval(this.spin);
    clearInterval(this.cu);
    this.setState(
      Object.assign({}, d, {
        importTxt: '',
        importPending: null,
        importMsg: 'Imported. Welcome back.',
        importOk: true,
        view: 'tasks',
        result: null,
        cashShown: 0,
        ledFilter: 'all',
      }),
    );
    this.pushToasts([['Save imported: ' + money(d.coins || 0) + ' cash, level ' + (d.level || 1) + '.', '#4FC3FF']]);
    this.sfx('collect');
  },
  cancelImport() {
    this.setState({ importPending: null, importMsg: '' });
  },
  importFile(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      this.setState({ importTxt: String(rd.result || '') }, () => this.checkImport());
    };
    rd.readAsText(f);
    try {
      e.target.value = '';
    } catch (x) {}
  },
};
