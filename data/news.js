// 雑談ニュースのデータ。新しい日付を先頭に追加していく。
// cat: スポーツ/エンタメ/おでかけ/グルメ/政治/経済/国際/社会/テック/天気
// tone: bright(明るい) / neutral / serious(硬い・センシティブ)
window.NEWS_DATA = [
  {
    date: "2026-06-15",
    weekday: "日",
    items: [
      {
        cat: "スポーツ", tone: "bright",
        title: "W杯 日本×オランダ、2-2の劇的ドロー",
        summary: "FIFAワールドカップ2026（北中米共催・今大会から48カ国に拡大）の日本初戦が今朝5:00（日本時間）に行われ、強豪オランダと2-2で引き分け。先制されるも中村敬斗が同点、勝ち越されても終了間際に鎌田大地が同点弾で2度追いついた。",
        talk: "「今朝のW杯見ました？日本オランダと引き分けたんですよ、最後追いついて」← 今日いちばん通じる一言。",
        sources: [
          { label: "NHK", url: "https://news.web.nhk/newsweb/na/na-k10015149851000" },
          { label: "Yahoo!ニュース", url: "https://news.yahoo.co.jp/articles/6e7889ecbba1bf4bf3849c6bacd798c68bdab2ab" },
          { label: "日経", url: "https://www.nikkei.com/article/DGXZQODH140HG0U6A610C2000000/" }
        ]
      },
      {
        cat: "スポーツ", tone: "bright",
        title: "大谷翔平、今年も投打で異次元",
        summary: "6月時点で投手として防御率0点台（0.7台）、打っても二桁本塁打。6/11パイレーツ戦は本人が本塁打＆好投もリリーフが崩れチームは逆転負け、という“大谷は完璧なのに勝てない”展開も話題に。",
        talk: "「大谷ほんと毎年やばいですよね、もう何に驚けばいいか分からない(笑)」",
        sources: [
          { label: "Goal.com", url: "https://www.goal.com/jp/" },
          { label: "試合レポート(note)", url: "https://note.com/konkazu_0505/n/ndc2363a8640c" }
        ]
      },
      {
        cat: "エンタメ", tone: "bright",
        title: "週末映画はマンダロリアンが3週連続1位",
        summary: "『スター・ウォーズ マンダロリアン・アンド・グローグー』が3週連続首位。『スーパーマリオ ギャラクシー・ムービー』『プラダを着た悪魔2』も健闘。テレビ系では嵐のラストライブが大きな話題に。",
        talk: "「最近なんか見ました？マリオの映画やってるらしいですよ」",
        sources: [
          { label: "映画.com ランキング", url: "https://eiga.com/ranking/jp/" },
          { label: "TVガイド 視聴率", url: "https://www.tvguide.or.jp/tvranking/20260601-20260607/" }
        ]
      },
      {
        cat: "おでかけ", tone: "bright",
        title: "よみうりランドにポケモン初の常設施設「ポケパーク カントー」",
        summary: "2/5オープン。約2.6haに600種超のポケモン、目玉は森を探索する「ポケモンフォレスト」。3/28には東映太秦映画村が“大人がガチで楽しむ没入体験パーク”へリニューアル。お台場のラーメン新スポットや有楽町「YURAKUCHO PARK」など、2026年は新施設ラッシュ。",
        talk: "「よみうりランドにポケモンの常設パークできたの知ってます？600匹いるらしいですよ」",
        sources: [
          { label: "公式リリース(PR TIMES)", url: "https://prtimes.jp/main/html/rd/p/000000446.000041300.html" },
          { label: "体験レポ(GAME Watch)", url: "https://game.watch.impress.co.jp/docs/preview/2081149.html" },
          { label: "2026新施設まとめ", url: "https://tabizine.jp/article/669134/" }
        ]
      },
      {
        cat: "グルメ", tone: "bright",
        title: "スイパラが6月コラボ祭り状態",
        summary: "スイーツパラダイスが「銀魂」「すとぷり結成10周年」「魔入りました！入間くん」などと続々コラボカフェを開催中（〜6月末が多い）。「呪術廻戦 懐玉・玉折 × サンリオ」も6/12スタート。推し活×スイーツは今の鉄板トレンド。",
        talk: "「最近ハマってるもの／推しってあります？」← 相手が一番しゃべりたいやつを引き出せる。",
        sources: [
          { label: "コラボカフェ6月一覧", url: "https://collabo-cafe.com/events/category/2026-06/" },
          { label: "スイパラ コラボ一覧", url: "https://collabo-cafe.com/events/tag/sweets-paradise/" }
        ]
      },
      {
        cat: "政治", tone: "serious",
        title: "G7サミットがフランス・エビアンで開幕（〜17日）",
        summary: "G7首脳会議が15〜17日にフランス・エビアンで開催。高市首相は初参加に合わせ13日から欧州歴訪に出発し、英スターマー首相・伊メローニ首相と相次ぎ会談。日英関係を「準同盟国レベル」と表現したと報じられた。",
        talk: "（時事として軽く触れる程度に。初対面で政治の是非には踏み込まないのが無難）",
        sources: [
          { label: "KSI政策ニュース", url: "https://www.policynews.jp/schedule/2026/006.html" },
          { label: "時事ドットコム 国際", url: "https://www.jiji.com/jc/archives?g=int_archive_0" }
        ]
      },
      {
        cat: "政治", tone: "serious",
        title: "中東情勢対応の補正予算が成立へ",
        summary: "令和8年度補正予算案（一般会計総額3兆1135億円）が審議入り。ガソリン等エネルギー価格高騰に備え「中東情勢等対応予備費」2.5兆円を計上、LPガス補助等も含む。財源は赤字国債で賄う。",
        talk: "（値上げ・ガソリン高は共感を得やすいが、政治色は出さずに。）",
        sources: [
          { label: "KSI政策ニュース", url: "https://www.policynews.jp/2026/06" }
        ]
      },
      {
        cat: "経済", tone: "neutral",
        title: "物価高続く／キオクシアが一時トヨタ超え",
        summary: "米消費者物価（CPI）が4%台に上昇するなど物価高が継続。国内では半導体大手キオクシアの時価総額が一時トヨタを上回る場面も。日銀の利上げ議論、日本生命とブラックストーンの提携なども報じられた。",
        talk: "「最近なんでも値上げですよね…」は初対面の共感ネタとして鉄板。",
        sources: [
          { label: "時事ドットコム 経済", url: "https://www.jiji.com/jc/archives?g=eco_archive_0" }
        ]
      },
      {
        cat: "国際", tone: "serious",
        title: "欧州中銀が約3年ぶり利上げ／中東で停戦に動き",
        summary: "ECB（欧州中央銀行）が約3年ぶりの利上げを実施。中東では米とイランが戦闘終結に向けた覚書協議を進め、ジュネーブで署名式が開かれる見通しと報道。EUはホルムズ海峡をめぐりイランに制裁。米国防総省はアリババ等を「中国軍事企業」に認定。",
        talk: "（重い話題。初対面では深入りせず“最近世界きな臭いですね”程度に留めるのが安全）",
        sources: [
          { label: "世界情勢トピックス(note)", url: "https://note.com/alive_quoll7700/n/n43afe947a6c9" },
          { label: "時事ドットコム 国際", url: "https://www.jiji.com/jc/archives?g=int_archive_0" }
        ]
      },
      {
        cat: "社会", tone: "neutral",
        title: "法廷内の無断録音問題、電力業界団体でも発覚",
        summary: "6月上旬、法廷内での無断録音をめぐる問題が電気事業連合会（電事連）でも発覚したと報じられた。司法の場での録音ルールや企業のコンプライアンスのあり方が改めて問われている。（続報により詳細が変わる可能性あり）",
        talk: "（やや込み入った話。初対面では“最近こういうニュースありましたね”程度に留めるのが無難）",
        sources: [
          { label: "時事ドットコム 経済", url: "https://www.jiji.com/jc/archives?g=eco_archive_0" }
        ]
      },
      {
        cat: "テック", tone: "neutral",
        title: "AI企業のIPOラッシュ、評価額合計4兆ドル規模",
        summary: "複数のAI企業がIPO準備に動き、評価額の合計が4兆ドル規模に。OpenAIが利用料金の大幅引き下げを検討との報道も。生成AIは「試すもの」から「業務を任せる前提の仕組み」へと実用フェーズに移行しつつある。",
        talk: "「ChatGPTとか結局使ってます？仕事で役立ってます？」は世代問わず広げやすい。",
        sources: [
          { label: "AIニュースまとめ(note)", url: "https://note.com/hirokimiyano/n/n1012d06eefec" }
        ]
      },
      {
        cat: "天気", tone: "neutral",
        title: "関東は雨スタート、梅雨どき",
        summary: "関東は今日は本降りの雨でスタート。梅雨の時期で各地ぐずついた天気。天気・気候ネタは初対面の安全パイ。",
        talk: "「今日もよく降りますね、梅雨入りすると洗濯物がほんと困りますよね」",
        sources: [
          { label: "Googleニュース", url: "https://news.google.com/home?hl=ja&gl=JP" }
        ]
      },
      {
        cat: "コラム", tone: "neutral",
        title: "〔編集後記〕勝点1の重み",
        summary: "強豪オランダ相手に2度追いついての引き分け。「負けなかった」を喜べるのは、それだけ世界の壁が高い証でもある。賛否や数字の評価は人それぞれだが、終了間際まで走り切る姿に元気をもらった朝――そんな話題から会話を始めれば、きっと相手も乗ってくる。本日も良い一日を。",
        talk: "コラムは“事実”ではなく紙面の遊び。会話では「個人的にはあの粘り、好きでした」と自分の感想として使うと角が立たない。",
        sources: []
      }
    ]
  }
];
