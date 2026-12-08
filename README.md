# そのメイクで行くの？（TPOメイクゲーム）

行き先（出勤・就活の面接・初デート・結婚式のお呼ばれ・夏の野外フェス・お葬式・オンライン会議・浴衣で夏祭り・彼の実家へあいさつ の9場面。1周は3場面）に合うメイクを、出発までの時間内に仕上げるゲーム。
華やかにするほど良く見えるが、その場の線をこえるとアウト。

- 遊ぶ: https://gunhana.com/make-tpo/
- 遊び方: `index.html` をダブルクリックで開く。ビルドなし・外部ライブラリなし。

## ファイル

| ファイル | 中身 |
|---|---|
| `index.html` | 本体（絵の重ね描き・画面・判定） |
| `scenes.js` | 場面とコスメのデータ（華やかさ・かかる時間・NG・反応のせりふ） |
| `bg_*.jpg` | 行き先の背景（フリー素材） |
| `audio.js` | 効果音を埋めこんだもの（フリー素材） |
| `bgm.mp3` | BGM（フリー素材） |
| `face.png` / `face_close.png` | すっぴんの顔の絵（目を開けた顔・閉じた顔） |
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
| BGM「Apple Cider」（bgm.mp3。音量を -20 LUFS にそろえ、96kbps に変換） | Zane Little Music | CC0（表示は不要） | https://opengameart.org/content/apple-cider |
| 効果音「Interface Sounds」から4個（audio.js。select_002／drop_002／error_005／bong_001） | Kenney（www.kenney.nl） | CC0（表示は不要） | https://kenney.nl/assets/interface-sounds （[Godot用にまとめた物](https://github.com/Calinou/kenney-interface-sounds)から取得） |

- コスメをのせる音と、結果の音（◎○×のジングル）は、ブラウザの音源でコードから鳴らしている。
- **作者名の表示が必要な素材（CC-BY など）は使っていない。** みんちりえの表記は任意だが、入口サイトのクレジットに載せてもらっている。

- 反応する人の顔は、絵文字（端末の書体で出る。素材ファイルはなし）。
- 場面ごとの最高評価と「一度遊んだ」しるしは、ブラウザの localStorage（`make-tpo-save`）に残す。音のオン・オフは `make-tpo-mute`。
- 成績の画像保存は、公開したページ（http/https）でだけ動く。ファイルを直接開いた時は、ブラウザの決まりで保存できない。

## 公開

- 2026-12-08 公開の準備。公開しないファイルは `.gitignore` に書いてある。
- 公開したら、セッション「入口サイト（gunhana.com）の運営」に知らせる（みんちりえのクレジットを、公開に合わせてサイトの使用素材ページに載せてもらうため）
