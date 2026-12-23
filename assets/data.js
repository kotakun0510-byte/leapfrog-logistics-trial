/* 共有データ。会社情報・サービス・拠点・お知らせ・流れ・質問・採用は、このファイルを直します。
   書き換えたら `node tools/build.js` を実行すると、JavaScriptが無効な環境向けのHTMLにも反映されます。
   事実情報はすべてダミー値です。 */
window.SITE = {
  company: {
    name: "○○ロジスティクス株式会社（仮）",
    zip: "〒000-0000",
    address: "○○県○○市○○町0-0",
    phone: "00-0000-0000",
    phoneHref: "tel:0000000000",
    hours: "平日 9:00〜18:00（仮）",
    representative: "○○ ○○（仮）",
    founded: "0000年（仮）",
    capital: "0,000万円（仮）",
    employees: "00名（仮）",
    business: "倉庫業、入出庫・流通加工、貨物の配送",
    station: "○○線「○○駅」から徒歩00分（仮）",
    mapUrl: "",
    pamphletUrl: ""
  },
  news: [
    { date: "2026-00-00", title: "年末年始の入出荷受付について（仮）" },
    { date: "2026-00-00", title: "定温区画の利用相談を受け付けています（仮）" },
    { date: "2026-00-00", title: "コーポレートサイトを公開しました（仮）" }
  ],
  categories: [
    { id: "storage", label: "保管", title: "保管サービス（常温・定温・冷蔵の倉庫）", use: "EC在庫や季節商品の預け先に。", image: "service-storage.webp", alt: "パレットを積んだ保管棚が並ぶ庫内のイメージ" },
    { id: "handling", label: "入出庫・流通加工", title: "入出庫・流通加工（検品・梱包・ラベル貼り）", use: "出荷前の検品やセット組みまで任せたいときに。", image: "service-handling.webp", alt: "作業台で箱を梱包しラベルを貼る流通加工のイメージ" },
    { id: "delivery", label: "配送", title: "配送（地場配送・幹線輸送・チャーター）", use: "保管先からの出荷と納品をまとめて。", image: "service-delivery.webp", alt: "積み込み口に停まる無地の配送トラックのイメージ" }
  ],
  services: [
    { category: "storage", name: "常温パレット保管", scope: "日用品・雑貨などの常温品", unit: "1パレット／月", cutoff: "入庫依頼 前日15:00（仮）", temps: ["常温"] },
    { category: "storage", name: "定温保管", image: "svc-const.webp", alt: "ビニールカーテンで仕切られた定温区画のイメージ", scope: "温度の影響を受けやすい商品", unit: "1パレット／月", cutoff: "入庫依頼 前日15:00（仮）", temps: ["定温"] },
    { category: "storage", name: "ケース単位の冷蔵保管", image: "svc-chill.webp", alt: "冷蔵庫内の棚に白いケースが並ぶイメージ", scope: "冷蔵が必要な商品（品目は要相談）", unit: "1ケース／月", cutoff: "入庫依頼 前日12:00（仮）", temps: ["冷蔵"] },
    { category: "handling", name: "入荷検品・棚入れ", image: "svc-inbound.webp", alt: "作業者がハンディ端末で入荷した箱を確認するイメージ", scope: "数量・外装の確認と棚への格納", unit: "1件・1ケース", cutoff: "当日入荷 14:00着（仮）", temps: ["常温", "定温"] },
    { category: "handling", name: "梱包・ラベル貼り", scope: "出荷用の梱包、ラベルや値札の貼付", unit: "1点", cutoff: "当日出荷分 11:00受注（仮）", temps: ["常温", "定温"] },
    { category: "handling", name: "セット組み", image: "svc-set.webp", alt: "手袋をした手で詰め合わせセットを組むイメージ", scope: "キャンペーン品などの詰め合わせ", unit: "1セット", cutoff: "3営業日前まで（仮）", temps: ["常温"] },
    { category: "delivery", name: "地場配送", scope: "○○県内と近隣（仮）", unit: "1個・1車", cutoff: "当日 12:00（仮）", temps: ["常温", "定温"] },
    { category: "delivery", name: "幹線輸送", image: "svc-linehaul.webp", alt: "高速道路を走る無地の大型トラックのイメージ", scope: "主要都市間の拠点間輸送", unit: "1パレット・1車", cutoff: "前日 15:00（仮）", temps: ["常温", "定温"] },
    { category: "delivery", name: "チャーター便", image: "svc-charter.webp", alt: "荷台に積んだ荷物を作業者が確認するイメージ", scope: "時間指定や臨時の貸切輸送", unit: "1車", cutoff: "", temps: ["常温"] }
  ],
  bases: [
    { name: "第一センター（仮）", temps: ["常温"], area: "0,000㎡（仮）", equipment: "パレットラック、トラックバース00台分（仮）", image: "base-1.webp" },
    { name: "第二センター（仮）", temps: ["常温", "定温"], area: "0,000㎡（仮）", equipment: "定温区画、流通加工スペース", image: "base-2.webp" },
    { name: "低温物流センター（仮）", temps: ["定温", "冷蔵"], area: "0,000㎡（仮）", equipment: "冷蔵庫、温度の記録機器", image: "base-3.webp" },
    { name: "湾岸デポ（仮）", temps: ["常温"], area: "0,000㎡（仮）", equipment: "一時保管、積み替え用の荷さばき場", image: "base-4.webp" }
  ],
  steps: [
    { name: "ご相談", icon: "talk", period: "約1週間（仮）", need: "商品の種類と、困っていること" },
    { name: "現状ヒアリング", icon: "search", period: "約1〜2週間（仮）", need: "出荷実績、商品サイズ・重量の一覧" },
    { name: "お見積り提示", icon: "doc", period: "約1週間（仮）", need: "保管量と作業内容の確認" },
    { name: "試験出荷（小ロット）", icon: "box", period: "約2週間（仮）", need: "試験用の商品と出荷指示" },
    { name: "本稼働準備", icon: "check", period: "約2〜4週間（仮）", need: "商品マスタ、帳票の形式" },
    { name: "稼働開始", icon: "truck", period: "初日から（仮）", need: "移管する在庫と入荷予定" }
  ],
  faqs: [
    { q: "最小でどのくらいの量から預けられますか。", a: "目安は0パレットからです（仮）。量が少ない場合も、商品と出荷頻度をうかがってご案内します。" },
    { q: "繁忙期に物量が増えても対応できますか。", a: "事前に見込みをうかがい、区画と人員を調整します。ご連絡は0か月前が目安です（仮）。" },
    { q: "取扱いできない商品はありますか。", a: "取扱いの可否は商品ごとに確認します。内容物と保管条件をお知らせください。" },
    { q: "今の倉庫からの在庫移管は任せられますか。", a: "移管の日程と方法を一緒に決めます。準備期間の目安は0週間です（仮）。" },
    { q: "事故や破損があった場合はどうなりますか。", a: "状況を記録してご連絡します。補償の範囲は契約で定めます（仮）。" }
  ],
  jobs: [
    { name: "倉庫作業", text: "入荷の検品、棚入れ、ピッキング、梱包を担当します。フォークリフトの作業もあります。", image: "" },
    { name: "配送ドライバー", text: "地場配送を中心に、決まったルートと時間で商品を届けます。", image: "" },
    { name: "事務", text: "入出荷の受付、伝票の処理、取引先との連絡を担当します。", image: "" }
  ],
  history: [
    { year: "0000年", text: "○○市で運送業として創業（仮）" },
    { year: "0000年", text: "第一センターを開設し、保管業務を開始（仮）" },
    { year: "0000年", text: "流通加工の受託を開始（仮）" },
    { year: "0000年", text: "定温区画を新設（仮）" },
    { year: "0000年", text: "低温物流センターを開設（仮）" }
  ],
  inquiryTypes: [
    { id: "estimate", label: "保管・配送の見積", example: "例: 日用雑貨を約00パレット。常温保管と、1日00件の出荷を検討しています。開始は0月ごろを希望します。" },
    { id: "visit", label: "拠点見学", example: "例: 第二センターの定温区画を見学したいです。希望日は0月の平日午後、参加は2名です。" },
    { id: "recruit", label: "採用", example: "例: 倉庫作業の職種に応募を考えています。勤務できる曜日は月〜金です。" },
    { id: "partner", label: "協力会社", example: "例: ○○市を拠点に4t車0台を運行しています。地場配送の協力を相談したいです。" },
    { id: "other", label: "その他", example: "例: お問い合わせの内容をご記入ください。" }
  ]
};
