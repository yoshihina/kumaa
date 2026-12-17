(() => {
  "use strict";

  /**
   * ページ全体の最終更新日時（システムトップ・フッター表示用）
   */
  const LAST_UPDATED_TEXT = "2026-12-04 16:15";

  /**
   * 冷静度100%到達に必要な解説トピック数
   */
  const CALM_TARGET_TOPICS = 4;

  /**
   * 公式FAQデータ（全10問：よくあるクレーム口調×本音の正論回答）
   */
  const FAQ_DATA = [
    {
      id: "faq-1",
      category: "麻酔銃・放獣",
      question: "Q1. なんで麻酔銃で眠らせて山に返さないの？ すぐできるでしょ？",
      lead: "映画やアニメの見すぎです。現実の麻酔銃は撃った瞬間に眠る魔法の道具ではなく、使えば周囲の住民が食い殺されるリスクが跳ね上がります。",
      paragraphs: [
        "動物用麻酔銃は撃ち込んでから効き始めるまでに数分〜十数分かかります。その間、針の痛みと驚きでブチギレた体重100kg超のクマが住宅地や通学路へ猛スピードで暴走します。",
        "しかも通常の猟銃より初速が遅く射程は数十メートルしかありません。動いている猛獣の急所に近づいて撃ち、効くまでの数分間を誰が止めるのでしょうか？ それを現場の職員やハンターに命がけでやれとおっしゃるのですか。"
      ],
      bullets: [
        "効くまでの数分〜十数分間、パニックで暴走したクマが住民を襲う重大リスク",
        "射程が短く風や体毛の影響を受けやすいため、動く大型獣への命中は至難の業",
        "国（環境省）の指針でもクマ類への麻酔銃使用は原則として極めて困難と明記"
      ],
      tags: ["麻酔", "眠らせる", "生け捕り", "山に返す", "暴走"]
    },
    {
      id: "faq-2",
      category: "麻酔銃・放獣",
      question: "Q2. 市街地なんだから猟銃じゃなくて麻酔銃なら撃っていいのでは？",
      lead: "法律をご存知ですか？ 住宅地では鳥獣保護管理法・銃刀法により、麻酔銃であっても発砲は原則禁止です。",
      paragraphs: [
        "半径200m以内に約10軒以上の人家がある住居集合地域や公道等では、麻酔銃を含む銃器の発砲そのものが法令で原則禁止されています。",
        "また環境省の運用指針でも、住居集合地域での麻酔銃は原則としてニホンザル等を想定しており、攻撃性の高いクマへの使用は安全確保の観点から認められていません。"
      ],
      bullets: [
        "跳弾や誤射による周辺住民の死傷を絶対に防ぐ法的義務がある",
        "建物が密集する市街地で十分な射界と安全距離を確保するのは物理的に不可能"
      ],
      tags: ["法律", "鳥獣保護管理法", "銃刀法", "住宅地", "市街地", "環境省"]
    },
    {
      id: "faq-3",
      category: "餌やり・環境",
      question: "Q3. 山にドングリとか餌を撒いてあげれば人里に下りてこないでしょ？",
      lead: "一番やってはいけない最悪の悪手です。その『善意』がクマを人里に定着させ、数年後の駆除数を倍増させます。",
      paragraphs: [
        "山や山際に食べ物を撒けば、クマは『人間の近くに行けば楽に美味いものが食える』と学習（条件付け）します。結果、今まで以上にしつこく民家や通学路へ下りてくるようになります。",
        "さらに人工的な餌やりで栄養状態が良くなると出生率が跳ね上がり、数年後には増えすぎたクマが山から溢れて結局さらに大量駆除を招きます。これがあなたの望む結果ですか？"
      ],
      bullets: [
        "人慣れ・餌付けが進み、人間を恐れなくなるため人身事故リスクが激増",
        "個体数の不自然な増加により、数年後にさらなる大量出没・大量駆除を招く",
        "対策の基本は餌を与えることではなく、生ごみや放置果樹を徹底的に断つこと"
      ],
      tags: ["ドングリ", "餌", "給餌", "餌付け", "食料不足"]
    },
    {
      id: "faq-4",
      category: "保護・子グマ",
      question: "Q4. 殺さないで動物園や保護施設で引き取ってよ！",
      lead: "全国の動物園はとっくに満員です。そこまでおっしゃるなら、ご自宅の敷地に強化檻を自費で建てて20年間飼育していただけますか？",
      paragraphs: [
        "クマは寿命20〜30年の特定動物に準じる猛獣です。脱走すれば即死亡事故につながるため、分厚い鉄格子と専門飼育員、莫大な食費・医療費が何十年もかかります。",
        "全国で毎年何千頭も捕獲される野生個体をすべて収容する施設も予算も、日本中のどこにも存在しません。現場に無理難題を押し付ける前に現実を見てください。"
      ],
      bullets: [
        "既存の動物園・保護施設に受け入れ余力はほぼゼロ",
        "1頭あたり数十年間の飼育・安全管理コストを公費で無限に背負うことは不可能"
      ],
      tags: ["動物園", "保護施設", "終生飼育", "引き取り", "シェルター"]
    },
    {
      id: "faq-5",
      category: "麻酔銃・放獣",
      question: "Q5. 捕獲したなら、どこか遠い別の山に逃がしてあげればいいじゃん？",
      lead: "クマはカーナビ並みに帰ってきます。それに『人の味を覚えた猛獣』を隣の町に押し付けていい理由がどこにありますか？",
      paragraphs: [
        "研究でも、何十キロ離れた奥山に放したクマが元の人里へ平気で戻ってくる事例が多数確認されています。",
        "仮に戻らなくても、移送先の別の集落で同じように民家や子どもを襲うだけです。『自分の住む山にその問題グマを放していいですか？』と聞かれて、首を縦に振る自治体は一つもありません。"
      ],
      bullets: [
        "強い帰巣本能により、高い確率で元の出没地へ舞い戻る",
        "問題の解決ではなく、他の地域に人身被害の爆弾を押し付ける無責任な行為になる"
      ],
      tags: ["放獣", "移送", "別の山", "山奥", "帰巣本能"]
    },
    {
      id: "faq-6",
      category: "保護・子グマ",
      question: "Q6. 親は仕方ないとしても、子グマまで殺すなんて残酷すぎるでしょ！",
      lead: "誰が好き好んで子グマに引き金を引くと思っているんですか。現場も泣く泣く判断しています。外野から『残酷』と石を投げないでください。",
      paragraphs: [
        "親に連れられて人里へ降りた子グマは、『民家やゴミ捨て場＝食べ物がある場所』という行動パターンをすでに脳に刻み込んでいます。",
        "まだ自力で生きられない子グマを山に放せば餓死するか、再び人里へ舞い戻って数年後に100kg超の成獣となり、住宅地で人を襲います。将来の地域住民の命を守るための、極めて重い苦渋の決断です。"
      ],
      bullets: [
        "人里依存を学習した個体は成長後に市街地へ再出没する危険が非常に高い",
        "終生飼育できる保護施設もなく、山に返しても自力で生きられないケースが多い"
      ],
      tags: ["子グマ", "親子", "かわいそう", "残酷", "学習"]
    },
    {
      id: "faq-7",
      category: "餌やり・環境",
      question: "Q7. そもそも人間が森林を壊したからクマが出てきたんでしょ？ 人間が我慢しろ！",
      lead: "安全な都市部からの綺麗事はお腹いっぱいです。一度、毎日玄関先にクマが出る地域へ引っ越してから同じセリフを言ってください。",
      paragraphs: [
        "実はいま問題になっているのは森林破壊よりも、人口減少や過疎化で人里と奥山の間にあった『里山（緩衝帯）』が草刈りされずヤブに戻り、クマが身を隠して住宅地の目の前まで来やすくなったことです。",
        "また長年の保護により個体数が増えた地域で木の実の凶作が重なっているのも一因です。環境整備は長期的に進めていますが、今まさに通学路にいるクマに対して『歴史的責任があるから子どもが襲われても我慢しろ』とは言えません。"
      ],
      bullets: [
        "奥山と集落を分ける里山の荒廃（緩衝帯消失）が近接出没の大きな要因",
        "長期の環境改善と、目の前の住民の生命保護は切り離して対応せざるを得ない"
      ],
      tags: ["森林破壊", "里山", "緩衝帯", "個体数", "環境", "原因"]
    },
    {
      id: "faq-8",
      category: "予防策・基準",
      question: "Q8. どうせろくに対策もせず、見つけたらすぐ撃ち殺してるんでしょ？",
      lead: "完全な妄想です。予防・草刈り・電気柵・花火での追い払いを散々やり尽くした上での『最終手段』です。",
      paragraphs: [
        "報道では結果である『駆除』の瞬間だけが切り取られがちですが、自治体や地域住民は年間を通じてヤブの草刈り、放置果樹の伐採、電気柵の設置補助など、泥臭く地道な対策を続けています。",
        "出没してもまずは花火や爆竹で山へ追い返す試みを行います。それでも逃げず人里に居座る個体だけを、警察・猟友会と連携してやむを得ず駆除しています。"
      ],
      bullets: [
        "日常からの緩衝帯草刈り、電気柵購入補助、生ごみ・果樹管理の啓発",
        "出没時のパトロール、防災無線・マップ配信、花火等による非致死的追い払い"
      ],
      tags: ["予防", "対策", "電気柵", "草刈り", "共存", "追い払い"]
    },
    {
      id: "faq-9",
      category: "予防策・基準",
      question: "Q9. どんな基準で駆除を決めているの？ 適当に撃ってない？",
      lead: "『人への危険が回避できないか』を警察・専門員と現場で厳格に判断しています。適当に撃てるほど現場も法規制も甘くありません。",
      paragraphs: [
        "山林の中で一時的に目撃されただけであれば、注意喚起と経過観察のみで駆除は行いません。",
        "住宅地や通学路の周辺にとどまり続ける、花火で追い払っても動じない、民家の食べ物に執着する、人に向かって威嚇・突進するといった『人命への差し迫った危険』がある場合に限り、法令に基づき対応しています。"
      ],
      bullets: [
        "住宅・学校・通学路からの距離と滞在時間",
        "人を恐れず昼間も出没を繰り返す人慣れの度合い",
        "警察による現場規制と周辺住民の避難・安全確認を経た上での実施"
      ],
      tags: ["基準", "判断", "ルール", "最終手段", "通学路"]
    },
    {
      id: "faq-10",
      category: "窓口・ルール",
      question: "Q10. 税金でやってるんだから、電話で抗議するくらい自由でしょ？",
      lead: "ご意見は自由ですが、その電話が住民の『今クマに襲われそうだ』という緊急通報を妨害している自覚はありますか？",
      paragraphs: [
        "過去の全国調査でも、クマ対応を行った自治体の4割以上が過度な苦情や長電話により業務に支障をきたしたと回答しています。そして抗議電話の多くは、被害の当事者ではない遠隔地からかけられています。",
        "暴言・脅迫・人格否定・同じ文句を繰り返す長時間拘束は、意見ではなく業務妨害（カスタマーハラスメント）です。住民の命を守るため、Webフォームに一本化し、悪質な電話は即終了・警察通報いたします。"
      ],
      bullets: [
        "電話回線は緊急出没通報と現場連携のための命綱",
        "どうしても吐き出したいモヤモヤは、ページ下部の「叫びの壺（完全無送信）」で発散してください"
      ],
      tags: ["電話", "クレーム", "抗議", "カスハラ", "窓口", "緊急通報"]
    }
  ];

  /**
   * 解説トピックID（冷静度ゲージの加算対象）
   */
  const CALM_TOPIC_IDS = new Set([
    "ans_tranquilizer",
    "ans_feeding",
    "ans_shelter",
    "ans_cub",
    "ans_forest",
    "ans_prevention",
    "ans_what_to_do"
  ]);

  /**
   * フロー方式チャットボットの状態遷移定義（正論カウンター仕様）
   */
  const CHAT_FLOW = {
    root: {
      breadcrumb: "トップメニュー",
      title: "抗議の電話をかける前に、1分だけお付き合いください。",
      paragraphs: [
        "お怒りのまま電話口で叫んでも、現場の危険は1ミリも減らず、住民からの緊急通報が繋がらなくなるだけです。",
        "まずは今のあなたの気持ち・知りたいことに一番近いものを選んでください。"
      ],
      note: "※いま実際にクマを目撃している緊急時は、迷わず一番上の赤いボタンを押してください。",
      options: [
        { label: "【緊急】今まさにクマを目撃した！／被害が迫っている", next: "emergency", style: "danger" },
        { label: "ちょっと待て！なぜ殺すんだ！（よくあるクレーム一覧）", next: "why_cull" },
        { label: "理屈はいいから、とにかく抗議・クレームを入れさせろ", next: "opinion_gate" },
        { label: "口だけじゃなく、本気でクマを救う方法を知りたい", next: "coexist" }
      ]
    },
    emergency: {
      breadcrumb: "トップ ＞ 緊急出没時の対応",
      title: "緊急時は即座にお電話ください（ここは真面目に最優先）",
      paragraphs: [
        "今まさにクマが出没している、または人への被害が迫っている場合は、このページを読まずに直ちに通報してください。"
      ],
      bullets: [
        "人への危険が差し迫っている場合：警察（110番）",
        "市内の緊急目撃通報：〇〇市 緊急出没通報専用ダイヤル（0000-00-XXXX ※デモ表記）",
        "身の安全の確保：大声を出さずゆっくり後退する／背中を見せて走らない／建物や車内へ避難する"
      ],
      noteType: "danger",
      note: "正確な場所・時刻・頭数・クマの移動方向をお伝えください。通学路や周辺住民の命を守る最優先対応を行います。",
      options: [
        { label: "トップメニューに戻る", next: "root" }
      ]
    },
    why_cull: {
      breadcrumb: "トップ ＞ よくあるクレームと現実",
      title: "どの『言いたくなった文句』について現実を見ますか？",
      paragraphs: [
        "全国の自治体へ毎日何百件も届く『定番のクレーム』を並べました。気になるものを押して、現場からの回答をご確認ください。"
      ],
      options: [
        { label: "「麻酔銃で眠らせて山に返せばいいじゃん！」", next: "ans_tranquilizer" },
        { label: "「山にドングリとか餌を撒いてあげれば済む話でしょ！」", next: "ans_feeding" },
        { label: "「殺さずに動物園や保護施設で引き取れよ！」", next: "ans_shelter" },
        { label: "「子グマまで撃ち殺すなんて残酷すぎるだろ！」", next: "ans_cub" },
        { label: "「人間が森を壊したんだから人間が我慢しろ！」", next: "ans_forest" },
        { label: "「どうせ見つけたら即射殺してるんでしょ！」", next: "ans_prevention" },
        { label: "「じゃあ一体どうすればいいんだよ！」", next: "ans_what_to_do" },
        { label: "トップメニューへ戻る", next: "root" }
      ]
    },
    ans_tranquilizer: {
      breadcrumb: "トップ ＞ 現実チェック ＞ 麻酔銃・放獣",
      title: "「麻酔銃で眠らせて山に返せ」に対する現実",
      punchline: "映画やアニメの見すぎです。現実の麻酔銃は一瞬で眠る魔法の道具ではありません。",
      paragraphs: [
        "麻酔薬を撃ち込んでも、効き始めるまでに数分〜十数分かかります。針の痛みに驚いてブチギレた150kgの猛獣が暴走する数分間、あなたが先頭で住宅地を守ってくれますか？"
      ],
      bullets: [
        "タイムラグが致命的：効く前に民家や通学路へ突っ込めば確実な死亡事故につながります。",
        "そもそも法律違反：住宅密集地では鳥獣保護管理法・銃刀法により麻酔銃も発砲原則禁止です。",
        "返せる山がない：強い帰巣本能で戻ってくるか、移送先の別の集落に危険を押し付けるだけです。"
      ],
      actions: [
        { label: "関連FAQ（Q1・Q2・Q5）を詳しく読む", faqId: "faq-1" }
      ],
      options: [
        { label: "他のクレームに対する現実も見る", next: "why_cull" },
        { label: "じゃあ一体どうすればいいんだよ！", next: "ans_what_to_do" },
        { label: "それでも意見を送信したい", next: "opinion_gate" },
        { label: "納得した（頭が冷えた）", next: "resolved" }
      ]
    },
    ans_feeding: {
      breadcrumb: "トップ ＞ 現実チェック ＞ 山への餌やり",
      title: "「山にドングリ等の餌を撒け」に対する現実",
      punchline: "一番やってはいけない最悪の悪手です。あなたの優しさが数年後の駆除数を倍増させます。",
      paragraphs: [
        "『お腹が空いて可哀そうだから』と山に餌を撒く行為は、クマ対策のプロから見れば被害拡大の自爆行為です。"
      ],
      bullets: [
        "人への依存学習：『人間の近くに行けば楽に飯が食える』と学習し、余計に集落へ居座ります。",
        "個体数の爆増：栄養状態が良くなって子どもを多く産み、数年後に増えすぎたクマが人里へ溢れ出します。",
        "正しいアプローチ：餌を与えるのではなく、放置された柿・栗・生ごみを根絶して『来ても無駄』と思わせることです。"
      ],
      actions: [
        { label: "関連FAQ（Q3）を詳しく読む", faqId: "faq-3" }
      ],
      options: [
        { label: "他のクレームに対する現実も見る", next: "why_cull" },
        { label: "じゃあ一体どうすればいいんだよ！", next: "ans_what_to_do" },
        { label: "それでも意見を送信したい", next: "opinion_gate" },
        { label: "納得した（頭が冷えた）", next: "resolved" }
      ]
    },
    ans_shelter: {
      breadcrumb: "トップ ＞ 現実チェック ＞ 保護施設・動物園",
      title: "「動物園や保護施設で引き取れ」に対する現実",
      punchline: "全国の動物園はとっくに満員です。ご自宅の庭に強化檻を自費で建てて引き取っていただけますか？",
      paragraphs: [
        "他人の財布と他人の労力を前提に『どこかで飼えばいい』と言うのは簡単ですが、現実のリソースはゼロです。"
      ],
      bullets: [
        "収容キャパは限界：日本中の動物園・保護施設に毎年何千頭もの野生グマを受け入れる余裕はありません。",
        "20〜30年の巨額維持費：脱走したら即人身事故になる猛獣を、強固な檻・専門職員・食費付きで終生養う公費はどこにもありません。"
      ],
      actions: [
        { label: "関連FAQ（Q4）を詳しく読む", faqId: "faq-4" }
      ],
      options: [
        { label: "他のクレームに対する現実も見る", next: "why_cull" },
        { label: "じゃあ一体どうすればいいんだよ！", next: "ans_what_to_do" },
        { label: "それでも意見を送信したい", next: "opinion_gate" },
        { label: "納得した（頭が冷えた）", next: "resolved" }
      ]
    },
    ans_cub: {
      breadcrumb: "トップ ＞ 現実チェック ＞ 子グマの扱い",
      title: "「子グマまで殺すなんて残酷だ」に対する現実",
      punchline: "誰が好き好んで子グマを撃つと思っているんですか。現場も泣く泣く引き金を引いています。",
      paragraphs: [
        "画面越しに『残酷だ』と叫ぶ方以上に、目の前で引き金を引く地元のハンターや職員の精神的負担は想像を絶するものです。"
      ],
      bullets: [
        "『人里＝飯』の学習済み：親と民家に来た子グマは、すでに人里の味と存在を覚えています。",
        "数年後の脅威：自力で生きられない子グマを放しても餓死するか、再び人里へ戻って成長後に住宅地で人を襲います。住民の命を守るための苦渋の決断です。"
      ],
      actions: [
        { label: "関連FAQ（Q6）を詳しく読む", faqId: "faq-6" }
      ],
      options: [
        { label: "他のクレームに対する現実も見る", next: "why_cull" },
        { label: "じゃあ一体どうすればいいんだよ！", next: "ans_what_to_do" },
        { label: "それでも意見を送信したい", next: "opinion_gate" },
        { label: "納得した（頭が冷えた）", next: "resolved" }
      ]
    },
    ans_forest: {
      breadcrumb: "トップ ＞ 現実チェック ＞ 森林破壊・我慢論",
      title: "「人間が森を壊したんだから我慢しろ」に対する現実",
      punchline: "安全な部屋からの綺麗事は、現場では1ミリも役に立ちません。玄関先にクマが出る地域へ引っ越してから言ってください。",
      paragraphs: [
        "歴史的・環境的課題に取り組むことと、今まさに目の前の通学路を歩いている小学生を守ることは別の問題です。"
      ],
      bullets: [
        "主因は『里山の荒廃』：過疎化で草刈りが追いつかず、人里と奥山の間のヤブが伸びてクマが住宅地まで隠れて来やすくなったことが大きな要因です。",
        "生活権の否定はできない：『過去に環境が変わったから、今日のあなたの子どもはクマに襲われて我慢しろ』という理屈は通用しません。"
      ],
      actions: [
        { label: "関連FAQ（Q7）を詳しく読む", faqId: "faq-7" }
      ],
      options: [
        { label: "他のクレームに対する現実も見る", next: "why_cull" },
        { label: "じゃあ一体どうすればいいんだよ！", next: "ans_what_to_do" },
        { label: "それでも意見を送信したい", next: "opinion_gate" },
        { label: "納得した（頭が冷えた）", next: "resolved" }
      ]
    },
    ans_prevention: {
      breadcrumb: "トップ ＞ 現実チェック ＞ 予防策と基準",
      title: "「見つけたら即射殺してるんでしょ」に対する現実",
      punchline: "完全な妄想です。予防・草刈り・電気柵・花火での追い払いを散々やった上での『最終手段』です。",
      paragraphs: [
        "ニュースでは『駆除された』という結果だけが大きく報道されるため誤解されがちですが、現場は殺さずに済む努力を毎日しています。"
      ],
      bullets: [
        "日常の予防：緩衝帯の草刈り、電気柵の設置補助、放置された柿・栗・生ごみの撤去呼びかけ。",
        "非致死的な追い払い：出没してもまずは防災無線で警戒し、花火や爆竹で山へ帰そうとします。",
        "それでもダメな時だけ：追い払いが効かず住宅地に居座る個体だけを、警察等と連携し最終手段で対応します。"
      ],
      actions: [
        { label: "関連FAQ（Q8・Q9）を詳しく読む", faqId: "faq-8" }
      ],
      options: [
        { label: "他のクレームに対する現実も見る", next: "why_cull" },
        { label: "じゃあ一体どうすればいいんだよ！", next: "ans_what_to_do" },
        { label: "納得した（頭が冷えた）", next: "resolved" }
      ]
    },
    ans_what_to_do: {
      breadcrumb: "トップ ＞ 現実チェック ＞ 解決策の本質",
      title: "「じゃあ一体どうすればいいんだよ！」への答え",
      punchline: "クレームの電話ではなく、現場に『カネ』と『人手』を届けることです。",
      paragraphs: [
        "クマを殺さずに人と棲み分ける方法自体は分かっています。奥山と人里の境目のヤブを刈り、電気柵を張り巡らせ、放置果樹を全部片付けることです。",
        "足りないのは綺麗事ではなく、それを維持するための予算と人手です。本気で駆除を減らしたいなら、批判者ではなく支援者になってください。"
      ],
      actions: [
        { label: "今すぐできる共存支援（ふるさと納税・ボランティア）を見る", scrollTo: "#feedback-section" }
      ],
      options: [
        { label: "共存支援の詳細をチャットで確認する", next: "coexist" },
        { label: "他の疑問もチェックする", next: "why_cull" },
        { label: "納得した（頭が冷えた）", next: "resolved" }
      ]
    },
    opinion_gate: {
      breadcrumb: "トップ ＞ 抗議の前のガス抜き",
      title: "ちょっと待ってください。そのお怒り、電話ではなく「壺」に叫びませんか？",
      paragraphs: [
        "あなたが今から入れようとしている文句、『麻酔銃を使え』『餌を撒け』『かわいそう』ではありませんか？ それらはすべて現場で検証済み・回答済みです。",
        "それでもモヤモヤが収まらない！誰かに怒鳴らないと気が済まない！という場合は、緊急通報回線を塞ぐ電話ではなく、ページ下部の『叫びの壺（王様の耳の穴）』へ思いっきり叫んでスッキリしてください（どこにも送信されず記録にも残りません）。"
      ],
      bullets: [
        "『叫びの壺』は何を書いてもOK・完全無送信・一切記録なしのガス抜き専用です。",
        "電話口での暴言・人格否定・長時間拘束はカスハラ対応方針に基づき即終了・警察通報の対象となります。"
      ],
      actions: [
        { label: "ページ下部の「叫びの壺（王様の耳の穴）」へ移動する", scrollTo: "#feedback-section" }
      ],
      options: [
        { label: "まず「よくあるクレームと現実」を読んで頭を冷やす", next: "why_cull" },
        { label: "文句ではなく、クマを救う支援方法を見る", next: "coexist" },
        { label: "トップメニューへ戻る", next: "root" }
      ]
    },
    coexist: {
      breadcrumb: "トップ ＞ 本気の共存支援",
      title: "口だけじゃなく、本気でクマを救う3つのアクション",
      paragraphs: [
        "電話口で1時間怒鳴ってもクマの命は1頭も救えません。ですが、以下の行動なら確実に人とクマの不幸な遭遇（＝駆除）を減らせます。"
      ],
      bullets: [
        "カネで救う：ふるさと納税「人とクマの棲み分け対策プロジェクト」（電気柵1基・草刈り1mに直結します）",
        "汗をかいて救う：里山緩衝帯の草刈り・放置果樹（柿・栗）の収穫ボランティアへの参加",
        "自分で防ぐ：キャンプや山間部でゴミを持ち帰る・絶対に野生動物に餌をあげない"
      ],
      actions: [
        { label: "支援案内＆5か条セクションへ移動する", scrollTo: "#feedback-section" }
      ],
      options: [
        { label: "他の現実チェックも見る", next: "why_cull" },
        { label: "トップメニューへ戻る", next: "root" }
      ]
    },
    resolved: {
      breadcrumb: "トップ ＞ クールダウン完了",
      title: "冷静になっていただき、ありがとうございます。",
      paragraphs: [
        "現場の苦渋の判断と、法制度・安全上の厳しい制約をご理解いただけて何よりです。",
        "もし『それでも駆除を減らしたい』というお気持ちが残りましたら、ぜひ怒りの電話ではなく、ふるさと納税や環境整備へのご支援という形で現場を後押ししてください。"
      ],
      options: [
        { label: "本気でクマを救う支援を見る", next: "coexist" },
        { label: "トップメニューへ戻る", next: "root" }
      ]
    }
  };

  // 状態管理
  const chatState = {
    currentId: "root",
    history: [],
    viewedTopics: new Set()
  };

  const faqState = {
    category: "all",
    query: "",
    openIds: new Set(["faq-1"])
  };

  const VOID_STORAGE_KEY = "bear_void_count";

  let memoryVoidCount = 0;

  // DOM参照
  const els = {
    lastUpdated: document.getElementById("last-updated"),
    footerUpdated: document.getElementById("footer-updated"),
    calmMeterBar: document.querySelector(".calm-meter-bar"),
    calmMeterTrack: document.querySelector(".calm-meter-track"),
    calmMeterFill: document.getElementById("calm-meter-fill"),
    calmMeterPercent: document.getElementById("calm-meter-percent"),
    calmMeterLabel: document.getElementById("calm-meter-label"),
    chatLog: document.getElementById("chat-log"),
    chatOptions: document.getElementById("chat-options"),
    chatBackBtn: document.getElementById("chat-back-btn"),
    chatResetBtn: document.getElementById("chat-reset-btn"),
    chatBreadcrumb: document.getElementById("chat-breadcrumb"),
    faqSearch: document.getElementById("faq-search"),
    faqCategories: document.getElementById("faq-categories"),
    faqExpandAll: document.getElementById("faq-expand-all"),
    faqCollapseAll: document.getElementById("faq-collapse-all"),
    faqCount: document.getElementById("faq-count"),
    faqEmpty: document.getElementById("faq-empty"),
    faqList: document.getElementById("faq-list"),
    shoutForm: document.getElementById("shout-form"),
    shoutPresets: document.getElementById("shout-presets"),
    shoutMessage: document.getElementById("shout-message"),
    shoutCharCount: document.getElementById("shout-char-count"),
    shoutSubmitBtn: document.getElementById("shout-submit-btn"),
    shoutPotSvg: document.getElementById("shout-pot-svg"),
    potFlyingText: document.getElementById("pot-flying-text"),
    shoutResult: document.getElementById("shout-result"),
    voidCounter: document.getElementById("void-counter")
  };

  /* --------------------------------------------------------------------------
   * 初期化
   * -------------------------------------------------------------------------- */
  function init() {
    applyLastUpdated();
    initChatbot();
    initFaq();
    initShoutPot();
  }

  function applyLastUpdated() {
    const label = `最終更新日時: ${LAST_UPDATED_TEXT}`;
    if (els.lastUpdated) els.lastUpdated.textContent = label;
    if (els.footerUpdated) els.footerUpdated.textContent = label;
  }

  /* --------------------------------------------------------------------------
   * チャットボット & 冷静度ゲージ処理
   * -------------------------------------------------------------------------- */
  function initChatbot() {
    renderBotMessage("root");
    renderOptions("root");
    updateChatControls();
    updateCalmMeter();

    els.chatBackBtn.addEventListener("click", handleChatBack);
    els.chatResetBtn.addEventListener("click", handleChatReset);
  }

  function getCalmPercent() {
    return Math.min(100, Math.round((chatState.viewedTopics.size / CALM_TARGET_TOPICS) * 100));
  }

  function updateCalmMeter() {
    const pct = getCalmPercent();
    let statusText = "まだ感情だけで怒っていませんか？";

    if (pct >= 100) {
      statusText = "お疲れさまでした。ようやく冷静に話が通じる状態になりました。";
    } else if (pct >= 50) {
      statusText = "だいぶ頭が冷えてきたようです。あと少し現実を見ましょう。";
    } else if (pct > 0) {
      statusText = "少しだけ現場の現実が見えてきましたね。その調子です。";
    }

    if (els.calmMeterPercent) {
      els.calmMeterPercent.textContent = `冷静度 ${pct}%`;
    }
    if (els.calmMeterLabel) {
      els.calmMeterLabel.textContent = statusText;
    }
    if (els.calmMeterFill) {
      els.calmMeterFill.style.width = `${pct}%`;
      els.calmMeterFill.classList.toggle("is-mid", pct >= 50 && pct < 100);
      els.calmMeterFill.classList.toggle("is-calm", pct >= 100);
    }
    if (els.calmMeterBar) {
      els.calmMeterBar.classList.toggle("is-mid", pct >= 50 && pct < 100);
      els.calmMeterBar.classList.toggle("is-calm", pct >= 100);
    }
    if (els.calmMeterTrack) {
      els.calmMeterTrack.setAttribute("aria-valuenow", String(pct));
    }
  }

  function appendUserMessage(text) {
    const wrapper = document.createElement("div");
    wrapper.className = "chat-msg chat-msg-user";

    const sender = document.createElement("div");
    sender.className = "chat-sender";
    sender.textContent = "あなたの選択";

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    bubble.textContent = text;

    wrapper.appendChild(sender);
    wrapper.appendChild(bubble);
    els.chatLog.appendChild(wrapper);
  }

  function renderBotMessage(nodeId) {
    const node = CHAT_FLOW[nodeId];
    if (!node) return;

    if (CALM_TOPIC_IDS.has(nodeId)) {
      chatState.viewedTopics.add(nodeId);
      updateCalmMeter();
    }

    const wrapper = document.createElement("div");
    wrapper.className = "chat-msg chat-msg-bot";

    const sender = document.createElement("div");
    sender.className = "chat-sender";
    sender.textContent = "〇〇市 正論カウンターボット";

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";

    if (node.title) {
      const h4 = document.createElement("h4");
      h4.textContent = node.title;
      bubble.appendChild(h4);
    }

    if (node.punchline) {
      const punch = document.createElement("div");
      punch.className = "chat-punchline";
      punch.textContent = node.punchline;
      bubble.appendChild(punch);
    }

    if (Array.isArray(node.paragraphs)) {
      node.paragraphs.forEach((pText) => {
        const p = document.createElement("p");
        p.textContent = pText;
        bubble.appendChild(p);
      });
    }

    if (Array.isArray(node.bullets) && node.bullets.length > 0) {
      const ul = document.createElement("ul");
      node.bullets.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
      });
      bubble.appendChild(ul);
    }

    if (node.note) {
      const noteDiv = document.createElement("div");
      noteDiv.className = node.noteType === "danger" ? "chat-note chat-note-danger" : "chat-note";
      noteDiv.textContent = node.note;
      bubble.appendChild(noteDiv);
    }

    if (Array.isArray(node.actions) && node.actions.length > 0) {
      const actionBar = document.createElement("div");
      actionBar.className = "chat-inline-actions";

      node.actions.forEach((act) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chat-link-btn";
        btn.textContent = act.label;
        btn.addEventListener("click", () => {
          if (act.faqId) {
            focusFaqItem(act.faqId);
          } else if (act.scrollTo) {
            const target = document.querySelector(act.scrollTo);
            if (target) target.scrollIntoView({ behavior: "smooth" });
          }
        });
        actionBar.appendChild(btn);
      });

      bubble.appendChild(actionBar);
    }

    wrapper.appendChild(sender);
    wrapper.appendChild(bubble);
    els.chatLog.appendChild(wrapper);

    els.chatLog.scrollTop = els.chatLog.scrollHeight;
  }

  function renderOptions(nodeId) {
    const node = CHAT_FLOW[nodeId];
    els.chatOptions.innerHTML = "";
    if (!node || !Array.isArray(node.options)) return;

    node.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = opt.style === "danger" ? "chat-option-btn option-danger" : "chat-option-btn";
      btn.textContent = opt.label;
      btn.addEventListener("click", () => handleSelectOption(opt));
      els.chatOptions.appendChild(btn);
    });
  }

  function handleSelectOption(option) {
    if (!CHAT_FLOW[option.next]) return;

    chatState.history.push(chatState.currentId);
    chatState.currentId = option.next;

    appendUserMessage(option.label);
    renderBotMessage(option.next);
    renderOptions(option.next);
    updateChatControls();
  }

  function handleChatBack() {
    if (chatState.history.length === 0) return;

    const prevId = chatState.history.pop();
    chatState.currentId = prevId;

    appendUserMessage("（ひとつ前のステップへ戻る）");
    renderBotMessage(prevId);
    renderOptions(prevId);
    updateChatControls();
  }

  function handleChatReset() {
    chatState.history = [];
    chatState.currentId = "root";
    chatState.viewedTopics.clear();
    els.chatLog.innerHTML = "";

    updateCalmMeter();
    renderBotMessage("root");
    renderOptions("root");
    updateChatControls();
  }

  function updateChatControls() {
    const node = CHAT_FLOW[chatState.currentId];
    els.chatBreadcrumb.textContent = node ? node.breadcrumb : "トップメニュー";
    els.chatBackBtn.disabled = chatState.history.length === 0;
  }

  function focusFaqItem(faqId) {
    faqState.category = "all";
    faqState.query = "";
    els.faqSearch.value = "";
    updateCategoryButtons();
    faqState.openIds.add(faqId);
    renderFaqList();

    const targetEl = document.getElementById(faqId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  /* --------------------------------------------------------------------------
   * 公式FAQ処理
   * -------------------------------------------------------------------------- */
  function initFaq() {
    renderFaqList();

    els.faqSearch.addEventListener("input", (e) => {
      faqState.query = e.target.value.trim().toLowerCase();
      renderFaqList();
    });

    els.faqCategories.addEventListener("click", (e) => {
      const btn = e.target.closest(".category-chip");
      if (!btn) return;
      faqState.category = btn.dataset.category || "all";
      updateCategoryButtons();
      renderFaqList();
    });

    els.faqExpandAll.addEventListener("click", () => {
      getFilteredFaqs().forEach((item) => faqState.openIds.add(item.id));
      renderFaqList();
    });

    els.faqCollapseAll.addEventListener("click", () => {
      faqState.openIds.clear();
      renderFaqList();
    });
  }

  function updateCategoryButtons() {
    const chips = els.faqCategories.querySelectorAll(".category-chip");
    chips.forEach((chip) => {
      const active = chip.dataset.category === faqState.category;
      chip.classList.toggle("is-active", active);
    });
  }

  function getFilteredFaqs() {
    return FAQ_DATA.filter((item) => {
      const catMatch = faqState.category === "all" || item.category === faqState.category;
      if (!catMatch) return false;
      if (!faqState.query) return true;

      const haystack = [
        item.category,
        item.question,
        item.lead,
        ...item.paragraphs,
        ...item.bullets,
        ...item.tags
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(faqState.query);
    });
  }

  function renderFaqList() {
    const filtered = getFilteredFaqs();
    els.faqList.innerHTML = "";
    els.faqCount.textContent = `${filtered.length}件を表示中（全${FAQ_DATA.length}件）`;

    if (filtered.length === 0) {
      els.faqEmpty.classList.remove("hidden");
      return;
    }
    els.faqEmpty.classList.add("hidden");

    filtered.forEach((item) => {
      const isOpen = faqState.openIds.has(item.id);
      const article = document.createElement("article");
      article.id = item.id;
      article.className = isOpen ? "faq-item is-open" : "faq-item";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "faq-question-btn";
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.setAttribute("aria-controls", `${item.id}-panel`);

      const qLeft = document.createElement("span");
      qLeft.className = "faq-q-left";

      const badge = document.createElement("span");
      badge.className = "faq-cat-badge";
      badge.textContent = item.category;

      const qText = document.createElement("span");
      qText.className = "faq-q-text";
      qText.textContent = item.question;

      qLeft.appendChild(badge);
      qLeft.appendChild(qText);

      const icon = document.createElement("span");
      icon.className = "faq-toggle-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = isOpen ? "−" : "＋";

      btn.appendChild(qLeft);
      btn.appendChild(icon);

      const panel = document.createElement("div");
      panel.id = `${item.id}-panel`;
      panel.className = isOpen ? "faq-answer-panel" : "faq-answer-panel hidden";

      const leadP = document.createElement("p");
      leadP.className = "faq-answer-lead";
      leadP.textContent = item.lead;
      panel.appendChild(leadP);

      item.paragraphs.forEach((pText) => {
        const p = document.createElement("p");
        p.textContent = pText;
        panel.appendChild(p);
      });

      if (item.bullets.length > 0) {
        const ul = document.createElement("ul");
        item.bullets.forEach((bText) => {
          const li = document.createElement("li");
          li.textContent = bText;
          ul.appendChild(li);
        });
        panel.appendChild(ul);
      }

      btn.addEventListener("click", () => {
        if (faqState.openIds.has(item.id)) {
          faqState.openIds.delete(item.id);
        } else {
          faqState.openIds.add(item.id);
        }
        renderFaqList();
      });

      article.appendChild(btn);
      article.appendChild(panel);
      els.faqList.appendChild(article);
    });
  }

  /* --------------------------------------------------------------------------
   * 叫びの壺（「王様の耳の穴」完全無送信ガス抜きエリア）
   * -------------------------------------------------------------------------- */
  function loadVoidCount() {
    try {
      const raw = window.localStorage.getItem(VOID_STORAGE_KEY);
      const parsed = raw ? parseInt(raw, 10) : 0;
      if (Number.isFinite(parsed) && parsed >= 0) {
        memoryVoidCount = parsed;
        return parsed;
      }
    } catch (_err) {
      // localStorage が使えない環境ではメモリカウントへフォールバック
    }
    return memoryVoidCount;
  }

  function saveVoidCount(count) {
    memoryVoidCount = count;
    try {
      window.localStorage.setItem(VOID_STORAGE_KEY, String(count));
    } catch (_err) {
      // localStorage 書き込み不可時はメモリ内カウントのみ保持
    }
  }

  function renderVoidCounter(count) {
    if (!els.voidCounter) return;
    if (count <= 0) {
      els.voidCounter.className = "void-counter hidden";
      els.voidCounter.textContent = "";
      return;
    }
    els.voidCounter.className = "void-counter";
    const extraNote = count >= 3 ? "（ずいぶん溜まってたんですね…そろそろ水でも飲んで落ち着きましょう）" : "";
    els.voidCounter.textContent = `この壺の底に埋まった叫び（あなたの端末累計）: ${count}回${extraNote}`;
  }

  function initShoutPot() {
    const initialCount = loadVoidCount();
    renderVoidCounter(initialCount);

    if (els.shoutPresets) {
      els.shoutPresets.addEventListener("click", (e) => {
        const chip = e.target.closest(".preset-chip");
        if (!chip) return;
        const presetText = chip.dataset.text || "";
        if (!presetText) return;

        const current = els.shoutMessage.value;
        const nextVal = current ? `${current}\n${presetText}` : presetText;
        els.shoutMessage.value = nextVal.slice(0, 1000);
        els.shoutCharCount.textContent = String(els.shoutMessage.value.length);
        els.shoutMessage.focus();
      });
    }

    els.shoutMessage.addEventListener("input", () => {
      els.shoutCharCount.textContent = String(els.shoutMessage.value.length);
    });

    els.shoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleShoutSubmit();
    });
  }

  function handleShoutSubmit() {
    const text = els.shoutMessage.value.trim();

    if (!text) {
      showShoutAlert("おっと、無言ですね。心の中のモヤモヤを何か1文字でも入れてから壺に向かって叫んでください！");
      return;
    }

    const originalLabel = els.shoutSubmitBtn ? els.shoutSubmitBtn.textContent : "壺に向かって思いっきり叫ぶ！（無送信）";
    if (els.shoutSubmitBtn) {
      els.shoutSubmitBtn.disabled = true;
      els.shoutSubmitBtn.textContent = "壺が叫びを吸い込み中...";
    }

    const snippet = text.replace(/\s+/g, " ").slice(0, 28) + (text.length > 28 ? "…" : "");
    if (els.potFlyingText) {
      els.potFlyingText.textContent = snippet;
      els.potFlyingText.classList.remove("is-sucking");
      void els.potFlyingText.offsetWidth;
      els.potFlyingText.classList.add("is-sucking");
    }
    if (els.shoutPotSvg) {
      els.shoutPotSvg.classList.remove("is-shaking");
      void els.shoutPotSvg.offsetWidth;
      els.shoutPotSvg.classList.add("is-shaking");
    }

    window.setTimeout(() => {
      const nextCount = loadVoidCount() + 1;
      saveVoidCount(nextCount);

      const reaction = buildPotReaction(text, nextCount);
      showShoutResult(reaction);
      renderVoidCounter(nextCount);

      els.shoutForm.reset();
      els.shoutCharCount.textContent = "0";

      if (els.potFlyingText) {
        els.potFlyingText.classList.remove("is-sucking");
        els.potFlyingText.textContent = "";
      }
      if (els.shoutPotSvg) {
        els.shoutPotSvg.classList.remove("is-shaking");
      }
      if (els.shoutSubmitBtn) {
        els.shoutSubmitBtn.disabled = false;
        els.shoutSubmitBtn.textContent = originalLabel;
      }
    }, 650);
  }

  function buildPotReaction(text, count) {
    const bangCount = (text.match(/[!！]/g) || []).length;
    const isAngry =
      bangCount >= 2 ||
      /バカ|ばか|アホ|あほ|死ね|しね|クズ|くず|許せない|ふざけるな/.test(text);

    if (text.includes("麻酔")) {
      return {
        title: "🏺 壺はあなたの叫びを吸い込みました（完全無送信）",
        body: "「麻酔銃〜！」という叫びは壺の底で虚しくこだまし、そのまま土の下へ消えました。現実では使えないことを思い出しつつ、スッキリしていただければ幸いです。",
        sub: "※どこにも送信・保存されていません。役場への電話はもう不要ですね？ まだモヤモヤするなら何度でもどうぞ。"
      };
    }

    if (text.includes("かわいそう") || text.includes("可哀") || text.includes("殺すな")) {
      return {
        title: "🏺 壺は「かわいそう」の叫びを受け止めました（完全無送信）",
        body: "その切実なお気持ち、壺がしっかり飲み込んでおきました。ただ、現場の職員も本当は殺したくない気持ちは同じです。怒りを吐き出したら、ぜひ右側の支援メニューにも目を向けてみてください。",
        sub: "※どこにも送信・保存されていません。電話回線を守っていただきありがとうございます。"
      };
    }

    if (text.includes("ドングリ") || text.includes("どんぐり") || text.includes("餌")) {
      return {
        title: "🏺 壺は「餌やり」の叫びを封印しました（完全無送信）",
        body: "「ドングリを撒け〜！」という声は壺の奥深くに吸い込まれました。実際に山へ撒くと数年後にクマが激増してしまうので、叫ぶだけにしておいて大正解です。",
        sub: "※どこにも送信・保存されていません。電気柵や草刈りへのご支援は右側からどうぞ。"
      };
    }

    if (isAngry) {
      return {
        title: "🏺 すごい声量で壺がブルブル震えました！（完全無送信）",
        body: "相当お怒りだったのですね。その激しいお言葉も、この「王様の耳の穴」なら誰を傷つけることも緊急回線を塞ぐこともなく、丸ごと受け止めて消滅させることができます。",
        sub:
          count >= 3
            ? "※だいぶスッキリされましたか？ 現場の職員や猟友会の時間は1秒も奪わずに済みました。"
            : "※どこにも送信・保存されていません。言い足りなければもう1回叫んでから帰ってください。"
      };
    }

    const genericPatterns = [
      {
        title: "🏺 穴を掘って埋めておきました（完全無送信）",
        body: "昔話の床屋さんのように、あなたのモヤモヤを穴の底へ全部吐き出して土をかぶせておきました。サーバーにも職員の受信箱にも1ミリも届いていません。",
        sub: "※少しはスッキリしましたか？ 本気でクマを減らしたい時は、右側のふるさと納税や草刈り支援がおすすめです。"
      },
      {
        title: "🏺 壺の底で「王様の耳はロバの耳」と消えました（完全無送信）",
        body: "入力された言葉はブラウザの中で一瞬だけ存在し、誰にも読まれることなく静かに消滅しました。おかげで通学路の緊急通報ラインは無事です。",
        sub: "※まだ気が済まない場合は、もう一回思いっきり叫んでいってください。"
      },
      {
        title: "🏺 ぐちの壺がしっかり吸収しました（完全無送信）",
        body: "納得できない気持ちを抱えたまま役場に電話して1時間怒鳴るより、こうして壺にぶちまけた方があなたにとっても現場にとっても平和です。",
        sub: "※どこにも記録は残りません。深呼吸して次のページへどうぞ。"
      }
    ];

    return genericPatterns[count % genericPatterns.length];
  }

  function showShoutResult({ title, body, sub }) {
    els.shoutResult.className = "feedback-result is-void";
    els.shoutResult.innerHTML = "";

    const titleEl = document.createElement("p");
    titleEl.className = "void-title";
    titleEl.textContent = title;

    const bodyEl = document.createElement("p");
    bodyEl.className = "void-body";
    bodyEl.textContent = body;

    const subEl = document.createElement("p");
    subEl.className = "void-sub";
    subEl.textContent = sub;

    els.shoutResult.appendChild(titleEl);
    els.shoutResult.appendChild(bodyEl);
    els.shoutResult.appendChild(subEl);
  }

  function showShoutAlert(text) {
    els.shoutResult.className = "feedback-result is-caution";
    els.shoutResult.textContent = text;
  }

  document.addEventListener("DOMContentLoaded", init);
})();
