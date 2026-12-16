/**
 * データ定義 (src/data) から設定資料を自動生成する。
 *   npx vite-node scripts/gen-docs.ts
 */
import { writeFileSync } from 'node:fs';
import { HEROES } from '../src/data/characters';
import { WEAPON_LIST, AMMO_INFO } from '../src/data/weapons';
import { ATTACHMENTS } from '../src/data/attachments';
import { RARITY_INFO } from '../src/data/items';
import { REWARDS } from '../src/data/rewards';

const hex = (n: number) => '#' + n.toString(16).padStart(6, '0');
let md = '# キャラクター設定資料\n\n> `scripts/gen-docs.ts` により `src/data/characters.ts` から自動生成されています。直接編集せず、データ側を編集してください。\n\n';
md += '| 名前 | 役割 | HP | 速度 | 能力の組み合わせ |\n|---|---|---|---|---|\n';
for (const h of HEROES) md += `| ${h.name} (${h.nameEn}) | ${h.role} | ${h.hp} | ×${h.speedMul} | ${h.passive.name} / ${h.active.name} / ${h.ult.name} |\n`;
md += '\n';
for (const h of HEROES) {
  md += `## ${h.name} (${h.nameEn}) — ${h.role}\n\n*${h.tagline}*\n\n`;
  md += `- 年齢: ${h.age} ／ 難易度: ${'★'.repeat(h.difficulty)}${'☆'.repeat(3 - h.difficulty)} ／ 最大体力 ${h.hp}\n`;
  md += `- 設定: ${h.bio}\n- 性格: ${h.personality}\n`;
  md += `- 配色: primary ${hex(h.palette.primary)} / secondary ${hex(h.palette.secondary)} / accent ${hex(h.palette.accent)} / glow ${hex(h.palette.glow)}\n`;
  md += `- シルエット: 身長×${h.build.height} 肩幅×${h.build.shoulder} 胴×${h.build.torso} 脚×${h.build.legs} / 頭部 \`${h.build.head}\` / 特徴 ${h.build.features.map(f => '`' + f + '`').join(' ')}\n\n`;
  md += `| 種別 | 名称 | 効果 | CT | 持続 |\n|---|---|---|---|---|\n`;
  md += `| パッシブ | ${h.passive.name} | ${h.passive.desc} | - | - |\n`;
  md += `| アクティブ | ${h.active.name} | ${h.active.desc} | ${h.active.cooldown}s | ${h.active.duration}s |\n`;
  md += `| アルティメット | ${h.ult.name} | ${h.ult.desc} | ${h.ult.cooldown}s | ${h.ult.duration}s |\n\n`;
  md += `AIの使用方針: アクティブ=\`${h.active.aiHint}\` / アルティメット=\`${h.ult.aiHint}\`\n\n`;
}
writeFileSync('docs/CHARACTERS.md', md);

let w = '# 武器・アタッチメント一覧\n\n> `scripts/gen-docs.ts` により自動生成されます。\n\n## 武器\n\n';
w += '| 武器 | 種別 | 弾薬 | 発射 | RPM | 装弾 | リロード | ダメージ | 頭倍率 | 減衰(開始→終了) | ADS倍率 | スロット |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n';
for (const x of WEAPON_LIST) w += `| ${x.name} (${x.nameEn}) | ${x.clsName} | ${AMMO_INFO[x.ammo].name} | ${x.fireMode}${x.pellets > 1 ? ` ×${x.pellets}` : ''} | ${x.rpm} | ${x.mag} | ${x.reload}s | ${x.damage} | ×${x.headMul} | ${x.falloffStart}→${x.falloffEnd}m | ${x.adsZoom}x | ${x.slots.join(',')} |\n`;
w += '\n## アタッチメント対応表\n\n| 名称 | スロット | レア | 対応武器種 | 効果 |\n|---|---|---|---|---|\n';
for (const a of ATTACHMENTS) w += `| ${a.name} | ${a.slot} | ${RARITY_INFO[a.tier].name} | ${a.compat.join(', ')} | ${a.desc} |\n`;
writeFileSync('docs/WEAPONS.md', w);

let r = '# 報酬アイテム一覧\n\n> 自動生成。外見要素のみで、戦闘力には影響しません。\n\n| ID | 種別 | 名称 | レア |\n|---|---|---|---|\n';
for (const x of REWARDS) r += `| ${x.id} | ${x.type} | ${x.name} | ${RARITY_INFO[x.rarity].name} |\n`;
writeFileSync('docs/REWARDS.md', r);
console.log('docs generated:', HEROES.length, 'heroes,', WEAPON_LIST.length, 'weapons,', ATTACHMENTS.length, 'attachments,', REWARDS.length, 'rewards');
