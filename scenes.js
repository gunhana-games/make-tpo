"use strict";
/* ================= 場面とコスメのデータ =================
   知識の出どころは「メイク知識の確認.md」。ここを書きかえる時は、そちらも直す。
   hana = 華やかさ。場面ごとに「ここまで」の線(max)があり、こえるとアウト。
   min  = かかる時間（分）。全部は塗れないように、場面の time を少なめにしてある。 */

window.ITEMS = [
  { key:"base", name:"ファンデ", min:2, info:"下地とファンデーション。肌の色むらをととのえる", opts:[
    { name:"ぬる", hana:0, look:{base:true} } ]},
  { key:"conceal", name:"コンシーラー", min:1, info:"クマやニキビあとなど、気になる所だけをかくす", opts:[
    { name:"ぬる", hana:0, look:{conceal:true} } ]},
  { key:"powder", name:"パウダー", min:1, info:"テカリとくずれを防ぐ", opts:[
    { name:"のせる", hana:0, look:{powder:true}, tags:["powder"] } ]},
  { key:"brow", name:"まゆ", min:1, info:"顔の印象を大きく決める", opts:[
    { name:"ふんわり", hana:0, look:{brow:"#a98472",browA:0.5}, tags:["brow"] },
    { name:"くっきり太く", hana:2, look:{brow:"#8a6250",browA:0.62,browArch:true}, tags:["brow","browHeavy"] } ]},
  { key:"lens", name:"カラコン", min:1, info:"ひとみの色と大きさを変える。フチが太いほど、目が強く見える", opts:[
    { name:"ナチュラル", hana:0.5, look:{lens:["#a07a55",0.7,1.02,0.6,6,0.36]}, sw:"#a07a55", tags:["lens"] },
    { name:"グレー", hana:1.5, look:{lens:["#8d97a6",0.95,1.03,0.6,6,0.6]}, sw:"#8d97a6", tags:["lens","lensColor"] },
    { name:"ゴリゴリ", hana:3, look:{lens:["#2f7fe0",0.95,1.06,0.7,8,0.2]}, sw:"#2f7fe0", tags:["lens","lensColor","lensHeavy"] } ]},
  { key:"shadow", name:"アイシャドウ", min:2, info:"目もとに立体感を出す", opts:[
    { name:"ピンク", hana:2, look:{shadow:["#f6cdd2","#d9959f"]}, sw:"#eaa5b0", tags:["puffy","color"] },
    { name:"ブラウン", hana:1.5, look:{shadow:["#e2cbb9","#a07f6c"]}, sw:"#a07f6c", tags:["shBrown"] },
    { name:"ベージュ", hana:1, look:{shadow:["#ead9cc","#b89c8c"]}, sw:"#d9c2b0" },
    { name:"オレンジ", hana:2, look:{shadow:["#f6d3bb","#dd9a72"]}, sw:"#e9a57c", tags:["color"] } ]},
  { key:"glitter", name:"ラメ", min:1, info:"まぶたに光を足す", opts:[
    { name:"のせる", hana:2, look:{glitter:"#fffbe8"}, tags:["glitter"] } ]},
  { key:"liner", name:"アイライン", min:1, info:"まつ毛のすき間をうめて、目もとをはっきりさせる", opts:[
    { name:"細く", hana:1, look:{liner:0.4} },
    { name:"太く・はね上げ", hana:3, look:{liner:1.2,wing:true}, tags:["wing"] } ]},
  { key:"curl", name:"ビューラー", min:1, info:"まつ毛を根もとから上げる。マスカラの前に使う", opts:[
    { name:"上げる", hana:0.5, look:{curl:1} } ]},
  { key:"mascara", name:"マスカラ", min:1, info:"ナチュラルは1本ずつ細く長く。ボリュームは束にして太くこく", opts:[
    { name:"ナチュラル", hana:1, look:{mascara:1} },
    { name:"ボリューム", hana:2.5, look:{mascara:1,lashVol:true}, tags:["lashVol"] } ]},
  { key:"wp", name:"落ちにくいタイプ", min:1, info:"マスカラとアイラインを、涙や汗に強いタイプにする。そのぶん、ぬるのに時間がかかる", opts:[
    { name:"使う", hana:0, look:{}, tags:["wp"] } ]},
  { key:"namida", name:"涙袋", min:1, info:"下まぶたのすぐ下に、なじむ色と細かいラメ", opts:[
    { name:"入れる", hana:1, look:{namida:1}, tags:["namida"] } ]},
  { key:"cheek", name:"チーク", min:1, info:"血色を足して、顔を明るく見せる", opts:[
    { name:"のせる", hana:1.5, look:{}, sw:"#f58c96", tags:["cheek"] } ]},
  { key:"lip", name:"リップ", min:1, info:"くちびるに色を足す", opts:[
    { name:"ベージュ", hana:0.5, look:{lip:["#f0b4ac",0.5]}, sw:"#e2a79c", tags:["lipBeige"] },
    { name:"ピンク", hana:1.5, look:{lip:["#f2a0a8",0.7]}, sw:"#ee8fa0" },
    { name:"真っ赤", hana:4, look:{lip:["#c4002f",1]}, sw:"#c4002f", tags:["lipRed"] } ]},
  { key:"gloss", name:"グロス", min:1, info:"くちびるにツヤを足す", opts:[
    { name:"のせる", hana:1, look:{gloss:0.7}, tags:["gloss"] } ]},
  { key:"nose", name:"ノーズシャドウ", min:1, info:"眉頭の下から鼻の横へ、うすい影。鼻すじが通って見える", opts:[
    { name:"入れる", hana:0.5, look:{nose:1} } ]},
  { key:"shade", name:"シェーディング", min:1, info:"フェイスラインに影を入れて、顔を引きしめる", opts:[
    { name:"入れる", hana:0.5, look:{shade:0.9} } ]},
  { key:"hi", name:"ハイライト", min:1, info:"鼻すじやほおの高い所に、光を足す", opts:[
    { name:"入れる", hana:1, look:{hi:1}, tags:["hi"] } ]}
];

/* ================= 濃さ（スライダー）=================
   a = 0〜1。のせた時は 0.5 から始まる。0.5 が ITEMS に書いた見た目・華やかさと同じになるようにしてある。
   look = 絵に渡す形／hana = 華やかさ／tags = 濃さで変わるしるし（うすければ、赤いリップも「真っ赤」にならない）
   over = [これより濃いと, その理由]（◎にならない）／skip = over を見ない場面／lab = スライダーの左右の字 */
const mixHex=(a,b,t)=>{ const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), x=p(a), y=p(b); return "#"+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,"0")).join(""); };
const half=a=>a<0.5?2*a:a+0.5;                                       // 0→0、0.5→1、1→1.5
const much=a=>2*a+Math.max(0,a-0.6)*5;                              // こすぎる所は、見た目ではっきり分かるように、急にこくする
const keep=(o,f)=>(o.tags||[]).filter(f);
window.AMT = {
  base:   { color:"#eec3a6", look:(o,a)=>({base:a}), hana:(o,a)=>a>0.7?(a-0.7)*5:0, tags:()=>[] },
  brow:   { color:"#8a6250", look:(o,a)=>({...o.look,browA:Math.min(1,o.look.browA*(0.2+1.6*a))}), hana:(o,a)=>o.hana*half(a)+Math.max(0,a-0.6)*2.5,
            tags:(o,a)=>a>(o.look.browArch?0.3:0.8)?["brow","browHeavy"]:["brow"] },
  lens:   { look:(o,a)=>{ const l=o.look.lens.slice(), k=Math.min(1,0.1+a*1.1); l[1]*=k/0.65>1?1:k/0.65; l[3]*=Math.min(1.3,half(a)); l[5]*=half(a); return {lens:l}; }, hana:(o,a)=>o.hana*half(a), tags:(o,a)=>keep(o,t=>t==="lens"||(t==="lensColor"?a>0.15:a>0.4)) },
  shadow: { look:(o,a)=>({shadow:o.look.shadow,shadowA:2*a}), hana:(o,a)=>o.hana*half(a), tags:(o,a)=>keep(o,()=>a>0.15) },
  glitter:{ color:"#e8c27a", lab:["少し","たっぷり"], look:(o,a)=>({glitter:a>0.6?"#ffffff":"#fffbe8",glitterN:a}), hana:(o,a)=>4*a, tags:(o,a)=>a>0.65?["glitter","glitterMany"]:["glitter"] },
  namida: { color:"#e0a48f", look:(o,a)=>({namida:much(a)}), hana:(o,a)=>2*a, tags:o=>o.tags, over:[0.85,"涙袋がこすぎて、目の下がくすんで見えた"], skip:["fes"] },
  cheek:  { look:(o,a)=>({cheek:[mixHex("#f7b3a6","#ff4f7d",Math.min(1,a*1.1)),0.08+0.82*Math.pow(a,1.6)]}), hana:(o,a)=>3*a, tags:(o,a)=>[a>0.62?"cheekHeavy":"cheek"] },
  lip:    { look:(o,a)=>{ const c=o.look.lip, red=c[1]>0.9; return {lip:[c[0],Math.min(1,(red?1:c[1]*1.5)*Math.pow(a,red?1.5:1.1))]}; }, hana:(o,a)=>o.look.lip[1]>0.9?4.8*Math.pow(a,1.5):o.hana*half(a), tags:(o,a)=>keep(o,t=>t!=="lipRed"||a>0.6) },
  gloss:  { color:"#f3a3b4", lab:["少し","たっぷり"], look:(o,a)=>({gloss:1.4*a}), hana:(o,a)=>2*a, tags:o=>o.tags },
  nose:   { color:"#c79a82", look:(o,a)=>({nose:1.1*much(a)}), hana:(o,a)=>a, tags:()=>[], over:[0.8,"ノーズシャドウがこすぎて、鼻の影がめだった"] },
  shade:  { color:"#c79a82", look:(o,a)=>({shade:much(a)}), hana:(o,a)=>a, tags:()=>[], over:[0.8,"シェーディングがこすぎて、顔がよごれて見えた"] },
  hi:     { color:"#ffe9b8", lab:["少し","たっぷり"], look:(o,a)=>({hi:much(a)}), hana:(o,a)=>2*a, tags:o=>o.tags, over:[0.85,"ハイライトが強すぎて、テカって見えた"], skip:["fes"] }
};

/* コスメのならび（上の段=はだ・口、下の段=目もと）と、ごくうすくなら見のがしてもらえる物 */
window.ROWS = [["base","conceal","powder","cheek","lip","gloss","hi","shade","nose"],["brow","shadow","mascara","curl","liner","lens","namida","glitter","wp"]];
window.FAINT = ["namida","gloss","glitter"];

/* 着いた時の髪型と服。場面: wear/ の絵の名前。ない場面は、丸い鏡に顔がうつる */
window.WEAR = { office:"office", interview:"interview", date:"date", wedding:"wedding", fes:"fes", funeral:"funeral", online:"office", matsuri:"matsuri", parents:"date" };

window.SCENES = [
  { key:"office", name:"出勤", bg:"#dfeaf5", img:"bg_office.jpg", arrive:"会社に着いた。朝のあいさつ。", time:12, good:4.5, max:7.5,
    ask:"今日はふつうに会社。きちんとして見えれば十分かな。会議があるから、テカるのはいやだなあ。",
    ng:[
      { tag:"lensHeavy", why:"色もフチも強いカラコンは、職場では不自然" },
      { tag:"wing", why:"目じりのはね上げは、職場では強すぎる" },
      { tag:"namida", why:"涙袋メイクは、仕事の場ではたよりなく見えやすい" },
      { tag:"gloss", why:"グロスのツヤは、オフィスでは避けたい" },
      { tag:"glitter", why:"まぶたのラメは、仕事の場には光りすぎ" },
      { tag:"lipRed", why:"真っ赤なリップは、職場では強すぎる" },
      { tag:"cheekHeavy", why:"チークがこすぎる" },
      { tag:"browHeavy", why:"まゆが強すぎて、こわく見える" } ],
    plus:[ { tag:"powder", why:"パウダーでテカリをおさえたので、清潔感がある" } ],
    need:[ { tag:"powder", why:"会議中におでこがテカってしまった" } ],
    people:[
      { who:"上司", best:"今日もきちんとしてるね。安心して任せられるよ。", ok:"おはよう。うん、いつもどおりだね。", weak:"…体調わるい？ 顔色がよくないよ。", out:"ええと…今日は取引先も来るんだけどね…。" },
      { who:"同期", best:"なんか今日、感じいいね！", ok:"おはよー。", weak:"寝ぼう？", out:"え、このあと何かあるの？" },
      { who:"後輩", best:"先輩、いつもきれいで、あこがれます！", ok:"おはようございます！", weak:"先輩、おつかれですか…？", out:"（先輩、今日すごいな…）" } ] },

  { key:"interview", name:"就活の面接", bg:"#e3ecf3", img:"bg_interview.jpg", arrive:"面接を受ける会社に着いた。深呼吸して、受付へ。", time:9, good:3.5, max:6,
    ask:"今日は第一志望の面接…！ おしゃれより、身だしなみ。しっかりした人に見えたいな。",
    ng:[
      { tag:"lens", why:"カラコンは、面接では避けるのが基本" },
      { tag:"wing", why:"はね上げラインは、面接ではきつく見える" },
      { tag:"glitter", why:"ラメは、面接には光りすぎ" },
      { tag:"namida", why:"涙袋メイクは、面接ではたよりなく見えやすい" },
      { tag:"lipRed", why:"真っ赤なリップは、面接では強すぎる" },
      { tag:"cheekHeavy", why:"チークがこすぎる" },
      { tag:"lashVol", why:"ボリュームまつ毛は、面接では盛りすぎに見える" } ],
    plus:[ { tag:"browHeavy", why:"まゆをはっきり描いたので、しっかりした印象" } ],
    need:[],
    people:[
      { who:"面接官", best:"はきはきして、感じのいい方ですね。", ok:"では、志望動機をどうぞ。", weak:"…少し、元気がないように見えますが。", out:"（今日は面接だと、伝えてあったはずだが…）" },
      { who:"人事の人", best:"第一印象、とてもいいですよ。", ok:"どうぞ、おかけください。", weak:"緊張していますか？ 顔色が…。", out:"ええと…会場、まちがえていませんか？" },
      { who:"となりの学生", best:"（この人、できそう…）", ok:"（がんばろう）", weak:"（だいじょうぶかな、この人）", out:"（え、そのメイクで来たの…？）" } ] },

  { key:"date", name:"初デート", bg:"#fde9e4", img:"bg_date.jpg", arrive:"待ち合わせのお店に着いた。先に来て、待っていてくれた。", time:13, good:6, max:9.5,
    ask:"今日は、はじめてのデート。いつもより少しだけ、かわいくしたい。でも、がんばりすぎは見せたくない…！",
    ng:[
      { tag:"lensHeavy", why:"色もフチも強いカラコンは、不自然に見える" },
      { tag:"wing", why:"太いはね上げラインは、初デートにはこすぎる" },
      { tag:"glitterMany", why:"ラメがたっぷりすぎて、ギラギラして見える" },
      { tag:"lipRed", why:"真っ赤なリップは、色の主張が強すぎる" },
      { tag:"cheekHeavy", why:"チークがこすぎて、不自然に見える" },
      { tag:"browHeavy", why:"まゆが強すぎる" } ],
    plus:[
      { tag:"cheek", why:"ほんのりチークで、血色がよく見える" },
      { tag:"gloss", why:"くちびるのツヤが、かわいい" },
      { tag:"glitter", why:"細かいラメが、目もとをきれいに見せた" } ],
    need:[],
    people:[
      { who:"相手", best:"…今日、なんかすごく、かわいいね。", ok:"来てくれてありがとう。何たのむ？", weak:"つかれてる？ 無理しないでね。", out:"あ、うん…（いつもと、ふんいきがちがう…）" },
      { who:"店員さん", best:"（すてきな二人だなあ）", ok:"ご注文は、お決まりですか？", weak:"ご注文は、お決まりですか？", out:"（お、おう…）ご注文は…？" },
      { who:"親友（あとで報告）", best:"え、最高じゃん！ 次の約束もしたの！？", ok:"ふつうに楽しかったなら、よかったよ。", weak:"もうちょっと気合い入れてもよかったのに〜。", out:"だから、盛りすぎはだめって言ったのに…。" } ] },

  { key:"wedding", name:"結婚式のお呼ばれ", bg:"#fbe6ee", img:"bg_wedding.jpg", arrive:"披露宴の会場に着いた。もう、みんな集まっている。", time:13, good:7.5, max:11,
    ask:"友だちの結婚式！ 華やかにしたいけど、主役は花嫁さんだからね。たぶん泣いちゃうなあ。",
    wet:{ bad:"感動して泣いたら、目もとがにじんでしまった", good:"泣いても、目もとがくずれなかった" },
    ng:[
      { tag:"wing", why:"はね上げラインは、主役より目立ってしまう" },
      { tag:"glitterMany", why:"ラメがたっぷりすぎて、花嫁より光っている" },
      { tag:"cheekHeavy", why:"チークがこすぎる" },
      { tag:"browHeavy", why:"まゆが強すぎる" } ],
    plus:[
      { tag:"glitter", why:"ラメを少し足して、お祝いらしい華やかさが出た" },
      { tag:"gloss", why:"くちびるのツヤが、上品に華やか" },
      { tag:"hi", why:"ハイライトのツヤで、写真うつりがいい" } ],
    need:[],
    people:[
      { who:"花嫁", best:"来てくれてありがとう！ 今日すごくきれい！", ok:"来てくれてありがとう！", weak:"来てくれてありがとう！ …いそがしかった？", out:"あ、ありがとう…（わたしより目立ってない？）" },
      { who:"友だち", best:"そのメイクいい！ あとで写真とろう！", ok:"ひさしぶり！ 元気だった？", weak:"もうちょっと、おしゃれしてきてもよかったのに。", out:"ちょっと、今日の主役だれだっけ…？" },
      { who:"親せきのおばさま", best:"まあ、上品なおじょうさんね。", ok:"あら、こんにちは。", weak:"お祝いの席なのに、少しさびしいわねえ。", out:"まあ…最近の若い人は…。" } ] },

  { key:"fes", name:"夏の野外フェス", bg:"#dff3f6", img:"bg_fes.jpg", arrive:"海辺の会場に着いた。もう、音が聞こえてくる！", time:13, good:8, max:13,
    ask:"今日は夏フェス！ 思いきり盛っていい日。でも、汗でくずれるのだけは、いやだなあ。",
    wet:{ bad:"汗で、目もとがにじんでしまった", good:"汗をかいても、目もとがくずれなかった" },
    ng:[],
    plus:[
      { tag:"lensColor", why:"カラコンの色が、フェスらしくて楽しい" },
      { tag:"glitter", why:"ラメが日ざしにきらきらして、フェスらしい" },
      { tag:"color", why:"まぶたの色が、夏らしくて楽しい" },
      { tag:"wing", why:"はね上げラインも、フェスならかっこいい" } ],
    need:[ { tag:"powder", why:"汗とテカリで、メイクがくずれてしまった" } ],
    people:[
      { who:"いっしょに来た友だち", best:"今日のメイク最高！ いっしょに写真とろ！", ok:"よし、前の方行こう！", weak:"え、ふだんと同じ？ せっかくのフェスなのに〜。", out:"ちょっと…ステージに立つ人より、すごいよ…。" },
      { who:"となりの人", best:"そのメイクかわいいですね！", ok:"（のりのりだ）", weak:"（のりのりだ）", out:"（…出演する人かな？）" },
      { who:"売店の人", best:"おねえさん、きまってるね！ ひとつおまけ！", ok:"はい、かき氷おまち！", weak:"はい、かき氷おまち！", out:"は、はい、かき氷…（すごいな）" } ] },

  { key:"funeral", name:"お葬式", quiet:true, bg:"#e6e6ea", img:"bg_funeral.jpg", arrive:"式場に着いた。しずかに、受付へ向かう。", time:9, good:1, max:3.5,
    ask:"今日は、お世話になった方のお葬式なの。失礼のないようにしたい…。",
    ng:[
      { tag:"lensColor", why:"色のついたカラコンは、お葬式では避ける" },
      { tag:"glitter", why:"光るラメは、お葬式では避ける" },
      { tag:"gloss", why:"グロスのツヤは、お葬式では避ける" },
      { tag:"hi", why:"ハイライトのツヤは、お葬式では避ける" },
      { tag:"color", why:"まぶたに色をのせるのは、お葬式では避ける" },
      { tag:"wing", why:"はね上げラインは、お葬式では強すぎる" },
      { tag:"lipRed", why:"真っ赤なリップは、お葬式では避ける" },
      { tag:"cheekHeavy", why:"こいチークは、お葬式では避ける" },
      { tag:"browHeavy", why:"まゆが強すぎる" },
      { tag:"lashVol", why:"ボリュームのあるまつ毛は、お葬式では強すぎる" } ],
    plus:[],
    need:[],
    people:[
      { who:"受付の人", best:"本日は、ありがとうございます。", ok:"本日は、ありがとうございます。", weak:"本日は…（少しおつかれのようだ）", out:"……（目をそらす）" },
      { who:"親せき", best:"来てくれて、ありがとうね。", ok:"来てくれて、ありがとうね。", weak:"急だったものね…。", out:"ちょっと…場所を考えなさい。" },
      { who:"お母さん", best:"うん、それでいいのよ。ひかえめで、きちんとしてる。", ok:"うん、だいじょうぶよ。", weak:"もう少しだけ、ととのえてもよかったかもね。", out:"ちょっと！ 今すぐ落としてきなさい！" } ] },
  { key:"online", name:"オンライン会議", bg:"#e4e9f2", img:"bg_online.jpg", arrive:"カメラをオン。画面に、自分の顔がうつった。", time:10, good:5, max:8, noPuffy:true,
    ask:"今日は家から、取引先とオンライン会議。画面ごしだと、顔色が悪く見えるんだよね…。",
    ng:[
      { tag:"wing", why:"はね上げラインは、仕事の会議には強すぎる" },
      { tag:"glitterMany", why:"ラメがたっぷりすぎて、画面でギラギラした" },
      { tag:"lensHeavy", why:"色もフチも強いカラコンは、仕事の場では不自然" } ],
    soft:[
      { tag:"lipBeige", why:"ベージュのリップは、画面ごしだと色が伝わらなかった" },
      { tag:"shBrown", why:"ブラウンのかげは、画面ごしだと、くすみに見えた" } ],
    plus:[
      { tag:"cheekHeavy", why:"こいめのチークが、画面ごしだと、ちょうどいい血色に見えた" },
      { tag:"browHeavy", why:"まゆを太めに描いたので、画面ごしでも顔がしまって見えた" } ],
    need:[ { tag:"powder", why:"肌のツヤが、画面ごしだとテカリに見えた" } ],
    people:[
      { who:"取引先の人", best:"今日はよろしくお願いします。お元気そうですね！", ok:"今日はよろしくお願いします。", weak:"…あの、体調はだいじょうぶですか？", out:"（画面が、なんだかまぶしいな…）" },
      { who:"上司", best:"うん、画面でも、きちんと見えてるよ。", ok:"じゃあ、始めようか。", weak:"カメラ、暗くない？ 顔色がよくないよ。", out:"ちょっと…今日は取引先だよ…。" },
      { who:"同期", best:"（チャット）今日、顔色いいね！", ok:"（チャット）おつかれー。", weak:"（チャット）寝てないの？", out:"（チャット）どうしたの、そのメイク！？" } ] },

  { key:"matsuri", name:"浴衣で夏祭り", bg:"#f6e7d6", img:"bg_matsuri.jpg", arrive:"お祭りの会場に着いた。屋台のあかりが、きれい。", time:9, good:4.5, max:7,
    ask:"今日は浴衣で夏祭り！ 浴衣に合う、すっきりしたメイクにしたい。暑いから、くずれるのはいやだなあ。",
    wet:{ bad:"汗で、目もとがにじんでしまった", good:"汗をかいても、目もとがくずれなかった" },
    ng:[
      { tag:"wing", why:"くっきりしたはね上げラインは、浴衣には強すぎる" },
      { tag:"cheekHeavy", why:"チークがこすぎる。浴衣には、ほんのりが合う" },
      { tag:"glitterMany", why:"ラメがたっぷりすぎて、浴衣に合わない" },
      { tag:"lensHeavy", why:"色もフチも強いカラコンは、浴衣に合わない" } ],
    plus:[
      { tag:"lipRed", why:"赤いリップが、浴衣によく合う" },
      { tag:"cheek", why:"ほんのりチークで、上気したような血色に見えた" } ],
    need:[ { tag:"powder", why:"暑さで、メイクがくずれてしまった" } ],
    people:[
      { who:"いっしょに来た人", best:"浴衣、すごく似合ってる。…きれいだね。", ok:"浴衣、いいね。何から食べる？", weak:"あれ、つかれてる？ 人が多いもんね。", out:"お、おう…（浴衣とメイクが、けんかしてる…）" },
      { who:"屋台のおじさん", best:"おっ、べっぴんさん！ ひとつおまけだ！", ok:"はい、いらっしゃい！", weak:"はい、いらっしゃい！", out:"は、はい、いらっしゃい…。" },
      { who:"すれちがった子ども", best:"おねえさん、きれい！", ok:"（わたあめに夢中）", weak:"（わたあめに夢中）", out:"ママ、あのおねえさん、すごいよ。" } ] },

  { key:"parents", name:"彼の実家へあいさつ", bg:"#efe6da", img:"bg_parents.jpg", arrive:"彼の実家に着いた。玄関で、ご両親がむかえてくれた。", time:11, good:4, max:7,
    ask:"今日は、はじめて彼のご両親に会う日…！ 遊んでいるようには見られたくない。でも、地味すぎるのもいや。",
    ng:[
      { tag:"wing", why:"はね上げラインは、きつく見える" },
      { tag:"glitter", why:"ラメは、この場には華やかすぎる" },
      { tag:"lipRed", why:"真っ赤なリップは、派手に見える" },
      { tag:"cheekHeavy", why:"チークがこすぎる" },
      { tag:"lashVol", why:"ボリュームまつ毛は、派手に見える" },
      { tag:"lensColor", why:"色のついたカラコンは、派手に見える" } ],
    plus:[ { tag:"cheek", why:"ほんのりチークで、やさしい印象になった" } ],
    need:[],
    people:[
      { who:"彼のお母さん", best:"まあ、感じのいいおじょうさんね。さあ、上がって。", ok:"いらっしゃい。さあ、どうぞ。", weak:"あら…つかれているの？ 遠かったものね。", out:"あら…（ずいぶん、派手な子ねえ…）" },
      { who:"彼のお父さん", best:"よく来てくれたね。", ok:"うん、いらっしゃい。", weak:"うん、いらっしゃい。", out:"……（せきばらい）" },
      { who:"彼", best:"（小声）ありがとう。今日、すごくいい。", ok:"（小声）だいじょうぶ、いつもどおりで。", weak:"（小声）緊張してる？ 顔色が…。", out:"（小声）ごめん、言っておけばよかった…。" } ] }
];

window.RANKS = {
  best:{ mark:"◎", word:"ぴったり！", star:3 },
  ok:  { mark:"○", word:"まあまあ", star:2 },
  weak:{ mark:"△", word:"ものたりない", star:1 },
  out: { mark:"×", word:"アウト…", star:0 }
};

/* ================= ハプニング（2回目から、場面にランダムで1つ付く）=================
   dt=持ち時間の増減／look=絵に足すもの／must=これをしないとアウト／need=ないと◎にならない／wet=落ちにくいタイプが要る／skip=付けない場面 */
window.EVENTS = [
  { key:"late",  name:"寝坊した！", note:"出発までの時間が、2分短い", dt:-2 },
  { key:"early", name:"早起きできた", note:"出発までの時間が、2分長い", dt:2 },
  { key:"kuma",  name:"寝不足で、クマがひどい", note:"コンシーラーでかくさないと、つかれて見える", look:{kumaBad:1}, must:{ key:"conceal", why:"クマがひどくて、とてもつかれて見えた" } },
  { key:"rain",  name:"今日は雨", note:"マスカラやアイラインは、落ちにくいタイプでないと、にじむ", wet:{ bad:"雨で、目もとがにじんでしまった", good:"雨でも、目もとがくずれなかった" }, skip:s=>!!s.wet },
  { key:"hot",   name:"今日は、とても暑い", note:"パウダーでおさえないと、テカってしまう", need:{ tag:"powder", why:"暑さで、顔がテカってしまった" }, skip:s=>s.need.some(n=>n.tag==="powder") }
];

/* 結果に出す「ひとことメモ」。出どころのある知識だけ（メイク知識の確認.md） */
window.TIPS = {
  office:    ["オフィスのメイクは、清潔感と信頼感。ツヤが気になる時は、パウダーでおさえる。", "目じりの強調や涙袋メイクは、仕事の場では、たよりない印象になりやすい。"],
  interview: ["面接のまゆは、ペンシルではっきりと。ふんわりだけだと、たよりない印象になりやすい。", "面接のグロスは、下くちびるの中央に少しだけ。たっぷりぬると、だらしなく見える。"],
  date:      ["初デートは、こいメイクより「いつもより少しだけ」が好印象。", "目もとを盛る日は、まゆを淡くすると、全体のバランスがいい。"],
  wedding:   ["お呼ばれは、全体は上品に。ラメやツヤを、部分的に足すと華やか。", "式では涙が出やすい。アイライナーなどは、落ちにくいタイプを。"],
  fes:       ["汗をかく日は、くずれにくい下地を。メイクはしぼって、主役を1つに。"],
  online:    ["画面ごしだと、血色は弱く見える。チークとリップは、いつもより少しこいめが、ちょうどいい。", "画面ごしでは、ブラウンのかげは「くすみ」に、肌のツヤは「テカリ」に見えやすい。"],
  matsuri:   ["浴衣のメイクは、清潔感。肌はくずれにくく仕上げて、赤みでポイントを作る。", "浴衣の日は、色をのせすぎず、目もとは自然なかげで軽く。"],
  parents:   ["ご両親に会う日は、コーラル系のやさしい色でまとめると、きちんと見えて地味にもならない。"],
  funeral:   ["お葬式は、うすい化粧が基本。ノーメイクは、今はかえって失礼とされる。", "お葬式の口紅は、色がうすく付くくらいか、リップクリームで。"]
};

/* 反応する人の顔（絵文字） */
window.FACES = { "上司":"👨‍💼", "同期":"👩‍💼", "後輩":"🙋‍♀️", "面接官":"👨‍💼", "人事の人":"👩‍💼", "となりの学生":"🧑‍🎓", "相手":"🧑", "店員さん":"🧑‍🍳", "親友（あとで報告）":"👩",
  "花嫁":"👰", "友だち":"👩", "親せきのおばさま":"👵", "いっしょに来た友だち":"👩‍🎤", "となりの人":"🧑", "売店の人":"🧑‍🍳", "受付の人":"🧑‍💼", "親せき":"👴", "お母さん":"👩‍🦳",
  "取引先の人":"🧑‍💼", "いっしょに来た人":"🧑", "屋台のおじさん":"👨‍🍳", "すれちがった子ども":"🧒", "彼のお母さん":"👩‍🦳", "彼のお父さん":"👨‍🦳", "彼":"🧑" };

/* コスメをのせる時の道具と、なでる道すじ（絵のピクセル。x1,y1 → x2,y2 を順に）。道具の出どころは「メイク知識の確認.md」
   sponge=スポンジ／bigbrush=大きいブラシ／smallbrush=小さいブラシ／pencil=ペンシル／tip=チップ／lipstick=口紅の直ぬり／wand=マスカラのブラシ／curler=ビューラー／none=きらめきだけ */
window.FX = {
  base:   { tool:"sponge",     segs:[[330,760,290,640],[694,760,734,640]] },
  conceal:{ tool:"sponge",     segs:[[350,742,410,738],[674,742,614,738]] },
  powder: { tool:"bigbrush",   segs:[[420,460,604,460],[512,640,512,780]] },
  brow:   { tool:"pencil",     segs:[[452,548,292,572],[572,548,732,572]] },
  lens:   { tool:"none",       segs:[[385,668,385,668],[639,668,639,668]] },
  shadow: { tool:"tip",        segs:[[430,618,305,640],[594,618,719,640]] },
  glitter:{ tool:"tip",        segs:[[420,605,330,618],[604,605,694,618]] },
  liner:  { tool:"pencil",     segs:[[440,640,292,668],[584,640,732,668]] },
  curl:   { tool:"curler",     segs:[[375,626,375,606],[649,626,649,606]] },
  mascara:{ tool:"wand",       segs:[[430,622,310,640],[594,622,714,640]] },
  wp:     { tool:"none",       segs:[[375,625,375,625],[649,625,649,625]] },
  namida: { tool:"smallbrush", segs:[[420,730,345,728],[604,730,679,728]] },
  cheek:  { tool:"bigbrush",   segs:[[370,790,300,760],[654,790,724,760]] },
  lip:    { tool:"lipstick",   segs:[[472,850,552,850]] },
  gloss:  { tool:"tip",        segs:[[480,860,544,860]] },
  nose:   { tool:"smallbrush", segs:[[474,598,490,760],[550,598,534,760]] },
  shade:  { tool:"bigbrush",   segs:[[285,720,400,915],[739,720,624,915]] },
  hi:     { tool:"smallbrush", segs:[[512,600,512,740]] }
};
