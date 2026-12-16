# 次のキャラクターを追加する手順

キャラクターはデータ駆動です。コードの変更が必要なのは「新しい能力の挙動」だけです。

## 1. データを追加する — `src/data/characters.ts`

`HEROES` 配列に1件追加します。

```ts
{
  id: 'sora', name: 'ソラ', nameEn: 'SORA', role: '索敵', tagline: '…',
  bio: '…', personality: '…', age: '20', difficulty: 2, hp: 100, speedMul: 1.0,
  palette: { primary: 0x…, secondary: 0x…, accent: 0x…, skin: 0x…, glow: 0x… },
  build: { height: 1.0, shoulder: 1.0, torso: 1.0, legs: 1.0, head: 'round', features: ['antenna', 'scarf'] },
  passive: { name: '…', desc: '…' },
  active:  { id: 'newActive', name: '…', desc: '…', cooldown: 18, duration: 5, color: '#38e8ff', aiHint: 'scout', icon: '◎' },
  ult:     { id: 'newUlt',    name: '…', desc: '…', cooldown: 100, duration: 10, color: '#ff4fd8', aiHint: 'engage', icon: '✦' },
}
```

- `build.head`: `round | helm | hood | visor | mask`
- `build.features`: `ponytail antenna shieldplates pack cross spikes rings horns cloak scarf visorWide jets headphones tail`
  (新しい飾りは `src/render/models.ts` の `buildHeroModel` の `switch (f)` に追加)
- 既存の組み合わせとシルエットが重ならないようにしてください（色違いだけにしない）。

## 2. 能力の挙動を実装する — `src/sim/abilities.ts`

`Abilities.use()` の `switch (def.id)` に `case 'newActive': …` を追加します。
- 即時効果: `actor.vx/vy/vz` や `status.*` を直接変更 / 範囲内の `m.actors` に効果
- 設置物: `this.add('wall'|'dome'|'pod'|…, owner, x, y, z, ttl, color, {data})`（新しい種類は `DepType` と
  `update()` の `switch (d.type)`、描画は `src/render/deployView.ts` の `make()` に追加）
- パッシブ: `Actor` (`speedMul` / `update` / `combat.damage` など) の `heroId` 分岐に追加
  （既存例: `garo`=被ダメ軽減, `vera`=落下無効, `kiri`=足音なし, `noa`=回復/蘇生短縮, `bolt`=HP120）

## 3. AI の使用条件 — `src/sim/ai.ts`

`tryAbilities()` 内の `each()` の `switch (id)` に、発動条件(交戦中/退避中/負傷時など)を追加します。

## 4. 音 — `src/audio/audio.ts`

`ability(id, opts)` の `switch (id)` に効果音の合成を追加します（未追加でも既定の音が鳴ります）。

## 5. ロビー表示・資料・テスト

- ロビー/キャラ選択はデータから自動生成されます（8人を超えても一覧に並びます）。
- 報酬スキンは `src/data/rewards.ts` が全ヒーロー分を自動生成します。
- `npm run docs` で設定資料を再生成、`tests/abilities.test.ts` が全ヒーローの能力を自動で実行検証します（追加すると自動で対象になります）。
