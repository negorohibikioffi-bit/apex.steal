type Child = Node | string | null | undefined | false;
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...kids: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = String(v);
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v as EventListener);
    else if (k === 'html') el.innerHTML = String(v);
    else el.setAttribute(k, String(v));
  }
  for (const c of kids) if (c !== null && c !== undefined && c !== false) el.append(c as Node | string);
  return el;
}
export function setText(el: HTMLElement, t: string): void { if (el.textContent !== t) el.textContent = t; }
export function setStyle(el: HTMLElement, prop: 'width' | 'height' | 'left' | 'top' | 'opacity' | 'transform' | 'display' | 'background' | 'color' | 'bottom', v: string): void {
  if (el.style[prop] !== v) el.style[prop] = v;
}
export function toggle(el: HTMLElement, cls: string, on: boolean): void { if (el.classList.contains(cls) !== on) el.classList.toggle(cls, on); }
export function clear(el: HTMLElement): void { while (el.firstChild) el.removeChild(el.firstChild); }
export const hex = (n: number) => '#' + n.toString(16).padStart(6, '0');
