# そのメイクで行くの？（TPOメイクゲーム）

行き先（出勤・就活の面接・初デート・結婚式のお呼ばれ・夏の野外フェス・お葬式・オンライン会議・浴衣で夏祭り・彼の実家へあいさつ の9場面。1周は3場面）に合うメイクを、出発までの時間内に仕上げるゲーム。
華やかにするほど良く見えるが、その場の線をこえるとアウト。

- 遊ぶ: https://gunhana.com/make-tpo/
- 遊び方: `index.html` をダブルクリックで開く。ビルドなし・外部ライブラリなし。

## ファイル

| ファイル | 中身 |
|---|---|
| `index.html` | 本体（絵の重ね描き・画面・判定） |
| `scenes.js` | 場面とコスメのデータ（華やかさ・かかる時間・NG・反応のせりふ）。濃さのスライダーで変わる見た目と点数は `AMT` |
| `bg_*.jpg` | 行き先の背景（フリー素材） |
| `audio.js` | 効果音を埋めこんだもの（フリー素材） |
| `bgm.mp3` | BGM（フリー素材） |
| `face.webp` / `face_close.webp` | すっぴんの顔の絵（目を開けた顔・閉じた顔）。軽い WebP 版で、ゲームはこちらを読む |
| `face.png` / `face_close.png` | 上の元の絵。WebP が読めない古いブラウザの時だけ読む |
| `wear/` | 行き先に着いた時の、髪型と服の絵（顔の中と背景がすけている）。`_m` は人の形。元の絵は ChatGPT の画像生成で作成。どの場面で使うかは `scenes.js` の `WEAR` |
| `fonts/` | 書体（使う文字だけを取り出した woff2 と、ライセンスの全文 `OFL.txt`） |
| `tools/` | 書体と結果の音を作り直す道具（**公開しない**） |
| `ogp.png` / `icon.png` | 共有用の画像・アイコン |
| `mihon.html` | メイクの見え方を確かめる見本（**公開しない**） |
| `メイク知識の確認.md` | メイクの知識と出どころのチェック表（**公開しない**） |
| `顔の絵のプロンプト.md` | 顔の絵を作った時のプロンプト（**公開しない**） |

## 素材

| 素材 | 作者 | ライセンス | 出どころ |
|---|---|---|---|
| 顔の絵（face.png, face_close.png） | このゲームの作者が ChatGPT の画像生成（gpt-image）で作成。画像の中に、AIで作ったことを示す情報（C2PA）が入っている | OpenAI の利用規約で、出力は利用者のもの（"own the Output"）。2026-12-07 に確認 | https://openai.com/policies/row-terms-of-use/ |
| 共有用の画像・アイコン（ogp.png, icon.png） | ゲームの画面（顔の絵＋メイク）から作成 | 上と同じ | ― |
| 背景9枚（bg_online.jpg＝「パソコン部屋２」、bg_matsuri.jpg＝「射的の屋台」、bg_parents.jpg＝「和風の家の玄関ホール」、bg_office.jpg＝「会社のオフィス」、bg_interview.jpg＝「何かの施設２」、bg_date.jpg＝「飲食店の店内」、bg_wedding.jpg＝「レストラン」、bg_fes.jpg＝「夏のビーチ」、bg_funeral.jpg＝「和風な廊下」。1280×720に縮小） | みんちりえ | 商用利用OK・利用報告不要・加工OK・クレジット表記は不要（任意。書くなら「みんちりえ（ https://min-chi.material.jp/ ）」）。素材そのものの再配布・販売は不可（2026-12-07 に各素材ページで確認） | https://min-chi.material.jp/fm/bg_c/medium_office/ ／ https://min-chi.material.jp/fm/bg_c/facility2/ ／ https://min-chi.material.jp/fm/bg_c/casual_restaurant/ ／ https://min-chi.material.jp/fm/bg_c/restaurant/ ／ https://min-chi.material.jp/fm/bg_c/summer_beach/ ／ https://min-chi.material.jp/fm/bg_c/jp_passage_way/ ／ https://min-chi.material.jp/fm/bg_c/pc_room2/ ／ https://min-chi.material.jp/fm/bg_c/shooting_stall/ ／ https://min-chi.material.jp/fm/bg_c/jp_entrance_hall/ |
| BGM「Apple Cider」（bgm.mp3。96kbps に変換。iPhone では再生の音量を変えられないので、ファイルそのものを約 -29 LUFS の小さめの音にしてある） | Zane Little Music | CC0（表示は不要） | https://opengameart.org/content/apple-cider |
| 効果音「Interface Sounds」から4個（audio.js。select_002／drop_002／error_005／bong_001） | Kenney（www.kenney.nl） | CC0（表示は不要） | https://kenney.nl/assets/interface-sounds （[Godot用にまとめた物](https://github.com/Calinou/kenney-interface-sounds)から取得） |

| 結果の音「Music Jingles」のピチカートから4個（audio.js。PIZZI02＝◎／PIZZI08＝○／PIZZI09＝△／PIZZI01＝×。音量をそろえて mp3 に変換） | Kenney（www.kenney.nl） | CC0（表示は不要） | https://kenney.nl/assets/music-jingles |
| 書体「Zen Maru Gothic」Medium・Bold・Black（fonts/maru-*.woff2。使う文字だけを取り出し、名前を TpoMaru に変えた物） | The Zen Maru Gothic Project Authors | SIL Open Font License 1.1（全文は `fonts/OFL.txt`。書体だけを売るのは不可。作りかえた物は元の名前を名のらない） | https://github.com/googlefonts/zen-marugothic （Google Fonts の配布物から取得） |

- コスメをのせる音（ぽふ）は、ブラウザの音源でコードから鳴らしている。
- `index.html` か `scenes.js` の文字を変えたら、`tools/build_font.py` で書体を作り直す（新しい漢字が、端末の書体で出てしまうため）。
- **作者名の表示が必要な素材（CC-BY など）は使っていない。** みんちりえの表記は任意だが、入口サイトのクレジットに載せてもらっている。

- 反応する人の顔は、絵文字（端末の書体で出る。素材ファイルはなし）。
- 場面ごとの最高評価と「一度遊んだ」しるしは、ブラウザの localStorage（`make-tpo-save`）に残す。音のオン・オフは `make-tpo-mute`。
- 成績の画像保存は、公開したページ（http/https）でだけ動く。ファイルを直接開いた時は、ブラウザの決まりで保存できない。

## 公開

- 2026-12-08 公開の準備。公開しないファイルは `.gitignore` に書いてある。
- 公開したら、セッション「入口サイト（gunhana.com）の運営」に知らせる（みんちりえのクレジットを、公開に合わせてサイトの使用素材ページに載せてもらうため）


## 月額メンバーのおまけ（2026-12-20）

- おやつ（段1〜）：わざとやらかすモード（出発まで6分で、アウトの理由をいくつ重ねられるか。記録は `make-tpo-member` の `yb`）／成績の画像とまとめに「★ サポーター」
- ごはん（段2〜）：限定の行き先3つ（同窓会・免許の写真・健康診断。`scenes.js` で `m:2` の場面）。記録は `make-tpo-member`（無料の `make-tpo-save` とは別）。無料の「n / 9」・1周・全部◎のお祝いには入らない
- 合言葉の入口は最初の画面（`data-gh-member`）。段は `gunhana-support.js` の `ghMember.level()`
- 素材：`bg_reunion.jpg`・`bg_license.jpg`・`bg_checkup.jpg` と `wear/reunion`・`license`・`checkup` は、ChatGPT の画像生成（Codex）で作成（`tools/codex_bg.py`・`tools/codex_image.py`）。作者名の表示が必要な素材は足していない
- 書体：字を足したので `fonts/maru-*.woff2` を作り直した（`?v=4`）
