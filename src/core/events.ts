type Handler<T> = (e: T) => void;
/** 型付きの簡易イベントバス */
export class Bus<M extends Record<string, unknown>> {
  private h = new Map<keyof M, Set<Handler<never>>>();
  on<K extends keyof M>(k: K, fn: Handler<M[K]>): () => void {
    let s = this.h.get(k);
    if (!s) this.h.set(k, (s = new Set()));
    s.add(fn as Handler<never>);
    return () => s!.delete(fn as Handler<never>);
  }
  emit<K extends keyof M>(k: K, e: M[K]): void {
    const s = this.h.get(k);
    if (!s) return;
    for (const fn of [...s]) (fn as Handler<M[K]>)(e);
  }
  clear(): void { this.h.clear(); }
}
