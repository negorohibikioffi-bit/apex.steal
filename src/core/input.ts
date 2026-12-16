import { ACTION_ORDER, type Action, type Settings } from './settings';

/**
 * 入力管理: キー/マウスボタン/ホイールをアクションにマップする。
 * 1フレームの「押した瞬間」「離した瞬間」と、マウス移動量を提供する。
 */
export class Input {
  private down = new Set<string>();
  private pressedFrame = new Set<string>();
  private releasedFrame = new Set<string>();
  mouseDX = 0;
  mouseDY = 0;
  wheel = 0;
  locked = false;
  enabled = false; // ゲームプレイ入力を受け付けるか(メニュー中は false)
  /** インベントリ/マップ表示中でも開閉キーだけは受け付ける */
  uiKeys = false;
  settings: Settings;
  onPause?: () => void;
  onLockChange?: (locked: boolean) => void;
  onDevKey?: () => void;
  onRawKey?: (e: KeyboardEvent) => boolean; // true を返すと処理済み
  private canvas: HTMLElement;

  constructor(canvas: HTMLElement, settings: Settings) {
    this.canvas = canvas;
    this.settings = settings;
    window.addEventListener('keydown', e => this.onKey(e, true), true);
    window.addEventListener('keyup', e => this.onKey(e, false), true);
    window.addEventListener('mousedown', e => this.onMouse(e, true), true);
    window.addEventListener('mouseup', e => this.onMouse(e, false), true);
    window.addEventListener('mousemove', e => {
      if (this.locked || this.enabled) { this.mouseDX += e.movementX; this.mouseDY += e.movementY; }
    }, true);
    window.addEventListener('wheel', e => { if (this.enabled) { this.wheel += Math.sign(e.deltaY); } }, { passive: true, capture: true });
    window.addEventListener('contextmenu', e => { if (this.enabled) e.preventDefault(); });
    window.addEventListener('blur', () => this.clear());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.clear(); });
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === this.canvas;
      if (!this.locked) this.clear();
      this.onLockChange?.(this.locked);
    });
  }
  clear(): void {
    this.down.clear();
    this.pressedFrame.clear();
    this.releasedFrame.clear();
  }
  requestLock(): void {
    try {
      const p = (this.canvas as HTMLCanvasElement).requestPointerLock() as unknown;
      if (p && typeof (p as Promise<void>).catch === 'function') (p as Promise<void>).catch(() => {});
    } catch { /* 失敗しても続行(クリックで再試行) */ }
  }
  exitLock(): void { if (document.pointerLockElement) document.exitPointerLock(); }

  private onKey(e: KeyboardEvent, isDown: boolean): void {
    if (isDown && e.code === 'Backquote') { this.onDevKey?.(); e.preventDefault(); return; }
    if (this.onRawKey && isDown && this.onRawKey(e)) { e.preventDefault(); return; }
    if (isDown && e.code === 'Escape' && !e.repeat) { this.onPause?.(); return; }
    if (!this.enabled) {
      if (this.uiKeys && isDown && !e.repeat && (e.code === this.settings.bindings.inventory || e.code === this.settings.bindings.map)) { this.pressedFrame.add(e.code); e.preventDefault(); }
      return;
    }
    if (['Tab', 'Space', 'F1', 'F3'].includes(e.code) || e.code.startsWith('Arrow')) e.preventDefault();
    if (isDown) { if (!this.down.has(e.code)) this.pressedFrame.add(e.code); this.down.add(e.code); }
    else if (this.down.delete(e.code)) this.releasedFrame.add(e.code);
  }
  private onMouse(e: MouseEvent, isDown: boolean): void {
    if (!this.enabled) return;
    const code = 'Mouse' + e.button;
    if (isDown) {
      if (!this.locked && (e.target as HTMLElement) === this.canvas) this.requestLock();
      if (!this.down.has(code)) this.pressedFrame.add(code);
      this.down.add(code);
    } else if (this.down.delete(code)) this.releasedFrame.add(code);
  }
  isDown(a: Action): boolean { const c = this.settings.bindings[a]; return !!c && this.down.has(c); }
  pressed(a: Action): boolean { const c = this.settings.bindings[a]; return !!c && this.pressedFrame.has(c); }
  released(a: Action): boolean { const c = this.settings.bindings[a]; return !!c && this.releasedFrame.has(c); }
  /** 任意のコードの押下(デバッグ/UI用) */
  codeDown(c: string): boolean { return this.down.has(c); }
  endFrame(): void {
    this.pressedFrame.clear();
    this.releasedFrame.clear();
    this.mouseDX = 0;
    this.mouseDY = 0;
    this.wheel = 0;
  }
  /** テスト・自動操作用: 仮想的にキーを押す */
  inject(code: string, isDown: boolean): void {
    if (isDown) { if (!this.down.has(code)) this.pressedFrame.add(code); this.down.add(code); }
    else if (this.down.delete(code)) this.releasedFrame.add(code);
  }
  get allActions(): Action[] { return ACTION_ORDER; }
}
