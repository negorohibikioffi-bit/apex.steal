# 武器・アタッチメント一覧

> `scripts/gen-docs.ts` により自動生成されます。

## 武器

| 武器 | 種別 | 弾薬 | 発射 | RPM | 装弾 | リロード | ダメージ | 頭倍率 | 減衰(開始→終了) | ADS倍率 | スロット |
|---|---|---|---|---|---|---|---|---|---|---|---|
| アルペジオ (ARPEGGIO AR-12) | アサルトライフル | ライトマグ | auto | 640 | 28 | 2.2s | 16 | ×1.75 | 45→120m | 1.35x | scope,barrel,mag,stock |
| スタッカート (STACCATO SMG) | サブマシンガン | ライトマグ | auto | 900 | 24 | 1.8s | 10.5 | ×1.6 | 18→60m | 1.25x | scope,barrel,mag,stock |
| バスドラム (BASS DRUM LMG) | ライトマシンガン | ヘビーマグ | auto | 560 | 55 | 4s | 14.5 | ×1.6 | 55→140m | 1.5x | scope,barrel,mag,stock |
| シンバル (CYMBAL SG) | ショットガン | シェル | semi ×9 | 78 | 6 | 2.6s | 9 | ×1.4 | 7→24m | 1.2x | barrel,mag,stock |
| フルート (FLUTE DMR) | マークスマン | ヘビーマグ | semi | 210 | 12 | 2.5s | 36 | ×2 | 80→220m | 2x | scope,barrel,mag,stock |
| ロングノート (LONGNOTE SR) | スナイパー | ロングマグ | semi | 48 | 5 | 3.1s | 88 | ×2.2 | 200→500m | 4x | scope,barrel,mag,stock |
| メトロノーム (METRONOME PS) | ハンドガン | ライトマグ | semi | 420 | 14 | 1.4s | 19 | ×1.8 | 22→70m | 1.2x | scope,barrel,mag |
| ハープ (HARP ARC) | エネルギー | エネルギーセル | charge | 120 | 18 | 2.4s | 34 | ×1.7 | 70→180m | 1.5x | scope,barrel,mag |

## アタッチメント対応表

| 名称 | スロット | レア | 対応武器種 | 効果 |
|---|---|---|---|---|
| ホロサイト 1x | scope | コモン | ar, smg, lmg, pistol, energy, dmr | 見やすいドット照準。 |
| コンパクト 2x | scope | レア | ar, smg, lmg, dmr, energy | 2倍の光学照準。 |
| ズーム 3x | scope | エピック | ar, lmg, dmr, energy | 3倍の光学照準。 |
| スナイプ 4x | scope | エピック | dmr, sniper | 4倍の長距離照準。 |
| ロングレンズ 6x | scope | レジェンド | sniper | 6倍の超長距離照準。 |
| スタビライザー Ⅰ | barrel | コモン | ar, smg, lmg, dmr, pistol, energy | 反動を少し抑える。 |
| スタビライザー Ⅱ | barrel | エピック | ar, smg, lmg, dmr, pistol, energy | 反動を大きく抑える。 |
| サプレッサー | barrel | レア | ar, smg, dmr, sniper, pistol | 発砲音と弾道を抑える。わずかに威力低下。 |
| チョーク | barrel | レア | sg | 散弾の広がりを絞る。 |
| リコイルブレーキ | barrel | レア | lmg, sniper, sg | 大口径向けの反動軽減。 |
| 共鳴レンズ | barrel | エピック | energy | 貫通数が増える。威力はやや低下。 |
| エクステンド Ⅰ | mag | コモン | ar, smg, lmg, sg, dmr, sniper, pistol, energy | 装弾数 +25%。 |
| エクステンド Ⅱ | mag | レア | ar, smg, lmg, sg, dmr, sniper, pistol, energy | 装弾数 +45%。 |
| エクステンド Ⅲ | mag | エピック | ar, smg, lmg, sg, dmr, sniper, pistol, energy | 装弾数 +65%、リロードも速い。 |
| クイックマグ | mag | レジェンド | ar, smg, lmg, dmr, pistol, energy | 装弾数 +30%、リロード大幅短縮。 |
| スタンダードストック | stock | コモン | ar, smg, lmg, dmr, sniper, sg | ADSと持ち替えが速くなる。 |
| スナイパーストック | stock | エピック | dmr, sniper, lmg | ADSが速く、拡散も小さい。 |
