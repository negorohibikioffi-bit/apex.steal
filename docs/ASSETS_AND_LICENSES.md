# 素材とライセンス一覧

## 結論
- **画像・3Dモデル・音声ファイル・外部フォントの“素材ファイル”は、フォントを除き一切使用していません。**
  テクスチャ(Canvas描画)、3Dモデル(プリミティブ組み合わせ)、効果音/BGM(Web Audio合成)、UIの意匠、マップ、キャラクター、武器はすべて本プロジェクトで制作しています。
- 既存ゲームのデータ解析・アセット抽出・非公式配布素材は使用していません。

## 使用ライブラリ・フォント（実行時に同梱されるもの）

| 名称 | 作者/入手元 | バージョン | ライセンス | 用途 | 必要なクレジット |
|---|---|---|---|---|---|
| three | mrdoob ほか / npm `three` | 0.187.0 | MIT | 3D描画 | ライセンス文の同梱(下記) |
| Noto Sans JP | Google Inc. / npm `@fontsource/noto-sans-jp` | 5.3.2 | SIL Open Font License 1.1 | UIの日本語フォント(woff を同梱) | 著作権表示とOFLの同梱。フォント単体の販売は不可 |

## 開発時のみ使用（成果物に含まれない）
vite 8.4.4 (MIT) / vitest 5.1.2 (MIT) / typescript 5.9.3 (Apache-2.0) / vite-node 6.0.0 (MIT) / @types/three 0.187.0 (MIT)

## ライセンス文
- three.js: MIT License — Copyright © 2010-2025 three.js authors. 全文: `node_modules/three/LICENSE`
- Noto Sans JP: Copyright 2014-2021 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'. Noto is a trademark of Google LLC.
  SIL OFL 1.1 全文: `node_modules/@fontsource/noto-sans-jp/LICENSE`（ビルド成果物の `dist/assets/` に woff として含まれます）

## 命名・意匠について（確認のための記録）
- 作品名/キャラクター名/武器名/地名/能力名はすべて独自に付けた名称です。
- 武器名は音楽用語(アルペジオ、スタッカート、バスドラム、シンバル、フルート、ロングノート、メトロノーム、ハープ)で、
  ゲーム内の形状・性能・音は独自設計です。
- 報酬カプセルの開封演出は「共鳴コアを長押しで励起 → 殻が割れて光が溢れ、カードが並ぶ」という独自のものです。
- 公開前には、固有名詞(特に「ECHO RIFT」)の商標・既存作品との類似を、人の目で最終確認してください。
