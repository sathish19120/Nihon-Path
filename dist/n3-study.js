// Original guided N3 lessons. Shared interaction conventions with the N4 course.
const courseRows=[
  [
    "N4 bridge and plain speech",
    "Plain forms sit inside clauses even when the sentence ends politely. Use dictionary form for present/future, ない for negative, た for past and なかった for past negative. Before と思います, nouns and な-adjectives usually take だ.",
    "明日は雨が降ると思います。",
    "I think it will rain tomorrow.",
    "降る/ふる/to fall (rain or snow)|晴れる/はれる/to clear up|曇る/くもる/to become cloudy",
    "Choose the form before と思います: 明日は雨が＿＿。",
    [
      "降る",
      "降ります",
      "降って"
    ],
    0
  ],
  [
    "Casual conversation forms",
    "In familiar conversation, ている often shortens to てる, and てしまう becomes ちゃう (でしまう → じゃう). Use these with friends; keep full polite forms with customers or unfamiliar people.",
    "もう宿題やっちゃったの？",
    "Have you already finished your homework?",
    "宿題/しゅくだい/homework|終わる/おわる/to finish|忘れる/わすれる/to forget",
    "What is the full form of 食べちゃった?",
    [
      "食べてしまった",
      "食べておいた",
      "食べなかった"
    ],
    0
  ],
  [
    "Explanations with んです",
    "Plain form + んです connects a statement to the situation as an explanation. For present nouns and な-adjectives, use なんです. どうしたんですか asks what is wrong or what happened.",
    "今日は試験があるんです。だから、早く帰ります。",
    "I have an exam today. That is why I am going home early.",
    "試験/しけん/exam|事情/じじょう/circumstances|都合/つごう/availability; circumstances",
    "Choose the natural explanation: 今日は休み＿＿。",
    [
      "なんです",
      "だんです",
      "のですかでした"
    ],
    0
  ],
  [
    "Plans and intention",
    "Volitional + と思っている expresses an intention held over time. Dictionary form + 予定だ describes an arrangement. ことにしている describes a personal rule or habit, rather than a one-time decision.",
    "健康のために、毎朝歩くことにしています。",
    "For my health, I make it a rule to walk every morning.",
    "健康/けんこう/health|習慣/しゅうかん/habit|予定/よてい/plan",
    "Which expresses a regular personal rule?",
    [
      "歩くことにしている",
      "歩いたばかりだ",
      "歩くところだ"
    ],
    0
  ],
  [
    "Conditionals in context",
    "と commonly expresses automatic results; ば gives a condition; たら can introduce a specific future sequence; なら takes up a stated topic. For instructions after arriving somewhere, 着いたら is natural.",
    "駅に着いたら、電話してください。",
    "Please call me when you arrive at the station.",
    "着く/つく/to arrive|条件/じょうけん/condition|場合/ばあい/case; situation",
    "Which fits an action after arrival? 駅に＿＿、電話してください。",
    [
      "着いたら",
      "着きながら",
      "着くために"
    ],
    0
  ],
  [
    "Requests and softening",
    "ていただけませんか makes a respectful request. To soften an interruption, preface it with お忙しいところ、すみません. A short reason helps the listener understand what you need.",
    "すみません。この書類を確認していただけませんか。",
    "Excuse me. Could you check this document?",
    "書類/しょるい/document|確認/かくにん/check; confirmation|依頼/いらい/request",
    "Which is a respectful request to check something?",
    [
      "確認していただけませんか",
      "確認しろ",
      "確認した"
    ],
    0
  ],
  [
    "Opinions and agreement",
    "Use と思う for an opinion and に賛成する for agreeing with a proposal. 確かに acknowledges a point; しかし or ただ introduces a reservation. Give your reason instead of simply saying yes or no.",
    "確かに便利ですが、費用が高いと思います。",
    "It is certainly convenient, but I think the cost is high.",
    "賛成/さんせい/agreement|反対/はんたい/opposition|費用/ひよう/cost",
    "What is the speaker concerned about?",
    [
      "The high cost",
      "The lack of convenience",
      "The opening time"
    ],
    0
  ],
  [
    "Advice and suggestions",
    "たほうがいい gives direct advice. たらどうですか offers a suggestion. べきだ expresses a stronger judgment of what should be done; use it carefully when advising another person.",
    "疲れているなら、少し休んだらどうですか。",
    "If you are tired, how about resting a little?",
    "提案/ていあん/suggestion|休憩/きゅうけい/break|無理/むり/overexertion; impossibility",
    "Which offers a suggestion?",
    [
      "休んだらどうですか",
      "休むはずがない",
      "休んだことがない"
    ],
    0
  ],
  [
    "Reported speech",
    "Use plain clause + と言っていました to report speech. って is a casual quotation marker. Noun + によると identifies the source; plain form + そうだ passes on information you heard.",
    "天気予報によると、明日は雪が降るそうです。",
    "According to the weather forecast, it will snow tomorrow.",
    "予報/よほう/forecast|情報/じょうほう/information|伝える/つたえる/to convey",
    "What is the source of the information?",
    [
      "The weather forecast",
      "A train timetable",
      "A hotel receptionist"
    ],
    0
  ],
  [
    "Comparisons in detail",
    "ほど with a negative expresses 'not as … as': A は B ほど高くない. に比べて means compared with. 一方で highlights another side of the same situation or a contrast.",
    "今年は去年ほど寒くありません。",
    "This year is not as cold as last year.",
    "比べる/くらべる/to compare|一方/いっぽう/one side; on the other hand|差/さ/difference",
    "Which year is colder in the example?",
    [
      "Last year",
      "This year",
      "They are equally cold"
    ],
    0
  ],
  [
    "Potential and ability",
    "Potential forms express ability; ようになる describes a change in ability. ことができる is another ability construction. Distinguish capability from permission: 読める means can read; 読んでもいい means may read.",
    "練習して、漢字が読めるようになりました。",
    "Through practice, I became able to read kanji.",
    "能力/のうりょく/ability|上達/じょうたつ/improvement|練習/れんしゅう/practice",
    "Which describes a change in ability?",
    [
      "読めるようになった",
      "読んでもいい",
      "読んだほうがいい"
    ],
    0
  ],
  [
    "Passive voice in life",
    "The passive can describe an event affecting someone adversely. In 財布を盗まれた, the speaker was affected by a theft. The person performing the action may be marked に, while the affected object keeps を.",
    "電車で足を踏まれました。",
    "Someone stepped on my foot on the train.",
    "踏む/ふむ/to step on|盗む/ぬすむ/to steal|迷惑/めいわく/trouble; nuisance",
    "In 足を踏まれた, who is affected?",
    [
      "The person whose foot was stepped on",
      "Only the driver",
      "Nobody"
    ],
    0
  ],
  [
    "Causative basics",
    "Causative can mean making or allowing an action, depending on context. Causative + てもらう expresses receiving permission to act. 参加させていただく is a humble expression for being allowed to participate.",
    "私にも説明させてください。",
    "Please let me explain too.",
    "許可/きょか/permission|参加/さんか/participation|説明/せつめい/explanation",
    "What does 説明させてください request?",
    [
      "Permission to explain",
      "An order for someone else to explain",
      "A ban on explanations"
    ],
    0
  ],
  [
    "Honorific introduction",
    "Honorific verbs raise the person whose action you describe. いらっしゃる replaces 行く・来る・いる; 召し上がる replaces 食べる・飲む; ご覧になる replaces 見る. Do not use them to elevate your own actions.",
    "先生はもう資料をご覧になりました。",
    "The teacher has already looked at the materials.",
    "資料/しりょう/materials|召し上がる/めしあがる/to eat or drink (honorific)|ご覧になる/ごらんになる/to see (honorific)",
    "Which is the respectful form of 見る?",
    [
      "ご覧になる",
      "拝見する",
      "見ることにする"
    ],
    0
  ],
  [
    "Humble language introduction",
    "Humble verbs lower your own or your group's actions in relation to another person. 拝見する replaces 見る; 伺う replaces 訪ねる or 聞く; 申し上げる replaces 言う. Contrast your action with an honored person's action.",
    "明日、御社に伺います。",
    "I will visit your company tomorrow.",
    "伺う/うかがう/to visit or ask (humble)|拝見する/はいけんする/to see (humble)|御社/おんしゃ/your company (spoken, respectful)",
    "Which humbly describes your own viewing?",
    [
      "拝見する",
      "ご覧になる",
      "召し上がる"
    ],
    0
  ],
  [
    "Workplace greetings",
    "Use お疲れさまです to acknowledge colleagues. お世話になっております is a common business greeting to an external contact. お先に失礼します is said when leaving before others.",
    "お先に失礼します。お疲れさまでした。",
    "Excuse me for leaving before you. Thank you for your work.",
    "同僚/どうりょう/colleague|退勤/たいきん/leaving work|挨拶/あいさつ/greeting",
    "What do you say when leaving before colleagues?",
    [
      "お先に失礼します",
      "いただきます",
      "はじめまして"
    ],
    0
  ],
  [
    "Phone and email Japanese",
    "When taking a call, identify your organization and confirm names and numbers. In email, state your purpose early. 折り返し means calling back; 承知しました acknowledges understanding.",
    "田中は席を外しております。折り返しお電話いたします。",
    "Tanaka is away from their desk. We will call you back.",
    "折り返し/おりかえし/in return; call back|担当/たんとう/person or work in charge|承知/しょうち/understanding; acknowledgment",
    "What will happen next?",
    [
      "A return phone call",
      "An immediate in-person meeting",
      "A cancelled reservation"
    ],
    0
  ],
  [
    "Travel and service Japanese",
    "Use てもらえますか for assistance and たいのですが to introduce a request gently. 変更する changes an arrangement; 取り消す cancels it. Confirm dates and fees before finishing.",
    "予約を明日に変更したいのですが。",
    "I would like to change my reservation to tomorrow.",
    "変更/へんこう/change|取り消す/とりけす/to cancel|宿泊/しゅくはく/overnight stay",
    "What does the customer want?",
    [
      "Change the reservation to tomorrow",
      "Cancel every booking",
      "Check in yesterday"
    ],
    0
  ],
  [
    "Health and daily problems",
    "Describe symptoms with んです, and time spans with から or 間. ように言われる reports instructions. ないようにしてください asks someone to avoid an action.",
    "医者に、無理をしないように言われました。",
    "The doctor told me not to overexert myself.",
    "症状/しょうじょう/symptom|診察/しんさつ/medical examination|熱/ねつ/fever; heat",
    "What instruction was given?",
    [
      "Avoid overexertion",
      "Work harder",
      "Stop every activity forever"
    ],
    0
  ],
  [
    "News and notices vocabulary",
    "In notices, pay attention to ため for a cause, について for a topic and に伴い for an accompanying change. Identify the affected service and the relevant date.",
    "工事のため、明日はこの道を通ることができません。",
    "Because of construction, this road cannot be used tomorrow.",
    "工事/こうじ/construction|通行/つうこう/passage; traffic|お知らせ/おしらせ/notice",
    "Why is the road unavailable?",
    [
      "Construction",
      "A public holiday",
      "A reduced ticket price"
    ],
    0
  ],
  [
    "N3 kanji I",
    "Learn readings in compounds rather than assigning only one reading to each character. 経験 is けいけん, 経済 is けいざい and 経由 is けいゆ. The shared character does not make their meanings identical.",
    "海外で働いた経験があります。",
    "I have experience working overseas.",
    "経験/けいけん/experience|経済/けいざい/economy|経由/けいゆ/via; by way of",
    "Choose the reading of 経験.",
    [
      "けいけん",
      "けいざい",
      "けいゆ"
    ],
    0
  ],
  [
    "N3 kanji II",
    "Distinguish similar-looking compounds in context. 予約 is a reservation, 約束 is a promise or appointment and 予定 is a plan. Learn the verb combinations 予約する and 約束を守る.",
    "友達との約束を忘れないでください。",
    "Please do not forget your appointment with your friend.",
    "予約/よやく/reservation|約束/やくそく/promise; appointment|予定/よてい/plan",
    "Which word means a promise or appointment?",
    [
      "約束",
      "予約",
      "予定"
    ],
    0
  ],
  [
    "Vocabulary in context",
    "Transitive verbs take an object with を: 予定を決める. Intransitive verbs describe a change without that object: 予定が決まる. Similar pairs include 届ける and 届く.",
    "会議の日が決まりました。",
    "The date of the meeting has been decided.",
    "決まる/きまる/to be decided|決める/きめる/to decide|届く/とどく/to arrive; be delivered",
    "Choose: 私が会議の日を＿＿。",
    [
      "決めます",
      "決まります",
      "届きます"
    ],
    0
  ],
  [
    "Grammar sentence practice",
    "わけではない means 'it does not mean that' or 'not necessarily'. It qualifies a claim instead of simply negating everything. Read the preceding context to identify what is being limited.",
    "日本に住んでいますが、漢字が全部読めるわけではありません。",
    "I live in Japan, but that does not mean I can read all kanji.",
    "全部/ぜんぶ/all|必ずしも/かならずしも/not necessarily (with a negative)|理解/りかい/understanding",
    "What does the speaker say?",
    [
      "They cannot necessarily read all kanji",
      "They can read every kanji",
      "They do not live in Japan"
    ],
    0
  ],
  [
    "Longer reading strategies",
    "Find the main topic, then follow contrast and cause markers. しかし often introduces the writer's key qualification. Separate the main benefit from a drawback acknowledged along the way.",
    "私は以前、車で通勤していた。しかし、運動不足が気になり、今は歩いている。時間はかかるが、体の調子がよくなったので、これからも続けたい。",
    "I used to commute by car. Concerned about lack of exercise, I now walk. It takes longer, but I feel healthier and want to continue.",
    "通勤/つうきん/commuting|運動不足/うんどうぶそく/lack of exercise|調子/ちょうし/condition",
    "Why does the writer want to keep walking?",
    [
      "Their physical condition improved",
      "It takes less time",
      "Their car was stolen"
    ],
    0
  ],
  [
    "Emails and messages",
    "In an email, identify the requested action, deadline and attachment. までに marks a deadline. ご確認ください asks the reader to check; ご返信ください asks for a reply.",
    "山田様。来週の会議資料を添付しました。内容をご確認の上、修正が必要な場合は金曜日までにご連絡ください。",
    "Dear Yamada, I attached next week's meeting materials. Please check them and contact me by Friday if corrections are needed.",
    "添付/てんぷ/attachment|修正/しゅうせい/correction|返信/へんしん/reply",
    "When should corrections be reported?",
    [
      "By Friday",
      "After next week's meeting",
      "Only on Sunday"
    ],
    0
  ],
  [
    "Information-retrieval reading",
    "Before reading every detail, identify the condition in the question. Watch for exceptions introduced with ただし and discounts limited to certain groups.",
    "市民講座：参加費2,000円。学生は1,000円。申込期限は6月10日。ただし、定員になり次第、受付を終了します。",
    "Community class: 2,000 yen; students pay 1,000 yen. Apply by June 10. Registration closes earlier if the class fills.",
    "参加費/さんかひ/participation fee|期限/きげん/deadline|定員/ていいん/capacity",
    "Can registration close before June 10?",
    [
      "Yes, if capacity is reached",
      "No, never",
      "Only if a student applies"
    ],
    0
  ],
  [
    "Opinions and arguments",
    "A writer may present an opposing view before stating their own. Track たしかに…しかし and だから. The conclusion often explains what should be done, rather than merely describing the situation.",
    "確かに、インターネットは便利だ。しかし、すべての情報が正しいわけではない。だから、一つのサイトだけで判断せず、ほかの資料も確認することが大切だ。",
    "The internet is certainly convenient, but not all information is correct. It is therefore important to check other sources instead of relying on just one site.",
    "判断/はんだん/judgment|根拠/こんきょ/basis; evidence|意見/いけん/opinion",
    "What does the writer recommend?",
    [
      "Check multiple sources",
      "Trust the first website",
      "Avoid all online information"
    ],
    0
  ],
  [
    "Listening for main ideas",
    "Listen first without opening the transcript. Ask what the speaker mainly wants to communicate. Supporting details may be true but are not always the main point.",
    "来月から、ごみの出し方が変わります。燃えるごみは月曜と木曜です。詳しくは、配られた案内を確認してください。",
    "From next month, rubbish collection rules will change. Burnable rubbish is collected on Mondays and Thursdays. Check the distributed notice for details.",
    "分別/ぶんべつ/sorting; separation|配る/くばる/to distribute|変更/へんこう/change",
    "What is the announcement mainly about?",
    [
      "Changes to rubbish collection",
      "A new train station",
      "Next week's weather"
    ],
    0
  ],
  [
    "Listening for detail",
    "Note the final agreed arrangement. A speaker may reject an initial suggestion and offer another. Listen for ではなく, じゃ and 変更 to avoid choosing the first number you hear.",
    "女：会議は二時からでしたね。男：すみません、三時に変更になりました。場所は同じ会議室です。女：わかりました。",
    "Woman: The meeting starts at two, right? Man: Sorry, it has changed to three. It is in the same meeting room. Woman: Understood.",
    "会議室/かいぎしつ/meeting room|同じ/おなじ/same|開始/かいし/start",
    "What changed?",
    [
      "The time only",
      "The room only",
      "Both the time and room"
    ],
    0
  ],
  [
    "Natural speed conversation",
    "Casual speech often contracts ている to てる and なければ to なきゃ. Infer meaning from context, then compare the transcript. Do not use casual contractions automatically in formal speech.",
    "明日の発表、もう準備できてる？ ううん、まだ。今日中に終わらせなきゃ。",
    "Are you ready for tomorrow's presentation? No, not yet. I have to finish it today.",
    "発表/はっぴょう/presentation|今日中/きょうじゅう/by the end of today|準備/じゅんび/preparation",
    "終わらせなきゃ expresses…",
    [
      "A need to finish",
      "Permission to stop",
      "An experience of finishing"
    ],
    0
  ],
  [
    "Workplace role-play",
    "When reporting a delay, give the current situation, reason, expected completion and next action. そうにない expresses that something does not look likely. までに gives a completion deadline.",
    "申し訳ありません。確認に時間がかかり、今日中には終わりそうにありません。明日の午前中までに提出します。",
    "I am sorry. Checking is taking time, so it does not look likely to finish today. I will submit it by tomorrow morning.",
    "提出/ていしゅつ/submission|遅れる/おくれる/to be late|見込み/みこみ/prospect; expectation",
    "When will the work be submitted?",
    [
      "By tomorrow morning",
      "By tonight",
      "Next month"
    ],
    0
  ],
  [
    "Grammar review",
    "Contrast はずだ (an expectation based on evidence), べきだ (what should be done) and わけではない (not necessarily). The appropriate expression depends on the intended meaning.",
    "田中さんは九時に出発しました。もう着いているはずです。",
    "Tanaka left at nine. They should have arrived by now.",
    "出発/しゅっぱつ/departure|到着/とうちゃく/arrival|予想/よそう/expectation",
    "What does はずです express here?",
    [
      "An evidence-based expectation",
      "An order to arrive",
      "A past experience"
    ],
    0
  ],
  [
    "Reading & listening review",
    "Combine purpose and detail: identify why a change occurred, then the final arrangement. Read the short message, listen to it, and retell it without looking. Check whether your summary includes both cause and action.",
    "明日のイベントは、雨が予想されるため、会場を公園から市民ホールに変更します。開始は予定どおり十時です。",
    "Because rain is expected, tomorrow's event will move from the park to the community hall. It will still begin at ten.",
    "会場/かいじょう/venue|予定どおり/よていどおり/as planned|市民/しみん/citizen",
    "Which detail remains unchanged?",
    [
      "The starting time",
      "The venue",
      "The weather forecast"
    ],
    0
  ],
  [
    "N3 mock strategy",
    "When time is limited, identify task words and eliminate choices contradicted by the text. In information tasks, match the requested day and its exception. This is a strategy drill, not an official JLPT mock exam.",
    "図書館：平日9時〜19時、土日10時〜17時。毎週水曜日は休館。祝日は曜日にかかわらず10時〜17時。",
    "Library: weekdays 9–19, weekends 10–17. Closed Wednesdays. On public holidays, open 10–17 regardless of weekday.",
    "休館/きゅうかん/library or museum closure|祝日/しゅくじつ/public holiday|平日/へいじつ/weekday",
    "A Wednesday is a public holiday. When is the library open?",
    [
      "10:00–17:00",
      "9:00–19:00",
      "It is closed"
    ],
    0
  ],
  [
    "Final N3 practice",
    "Use the entire context to connect grammar, vocabulary and reading. ところが marks an unexpected turn. ことになった describes an arrangement, while ことにした describes a personal decision. Review uncertain lessons after this short final check.",
    "大阪へ出張する予定だった。ところが、台風で電車が止まったため、オンラインで会議に参加することになった。資料は前日に送っておいたので、会議は問題なく進んだ。",
    "I planned a business trip to Osaka. However, a typhoon stopped the trains, so it was arranged that I join online. I had sent the materials the previous day, so the meeting went smoothly.",
    "出張/しゅっちょう/business trip|台風/たいふう/typhoon|前日/ぜんじつ/previous day",
    "Why did the speaker join online?",
    [
      "The typhoon stopped the trains",
      "They had forgotten the materials",
      "The meeting was cancelled"
    ],
    0
  ]
];
const lessons=courseRows.map(x=>[x[0],x[1].split('. ')[0]+'.',...x[4].split('|').map(w=>{const p=w.split('/');return p[0]+' · '+p[2]})]);
const practice=courseRows.map((x,i)=>{const shift=i%3,options=x[6].map((_,j)=>x[6][(j+shift)%3]);return [x[1],x[2],x[3],x[5],options,(x[7]-shift+3)%3,x[4].split('|').map(w=>w.split('/')[1]).join('|')]});
const style=document.createElement('style');style.textContent='.card{min-height:270px;padding-bottom:62px}.study:focus-visible,dialog button:focus-visible{outline:3px solid #ff6e5b;outline-offset:3px}.progress-panel{margin:0 0 25px;padding:18px;background:#dce5ff;border-radius:14px}.progress-panel progress{display:block;width:100%;margin-top:10px;accent-color:#2a365c}.complete-label{color:#236748;font-weight:700;font-size:14px;margin-top:8px}.study-dialog{border:0;border-radius:20px;width:min(760px,calc(100% - 24px));max-height:90vh;padding:26px;background:#fffefa;color:#13222b}.study-dialog::backdrop{background:#13222bbf}.study-dialog h2{padding-right:30px}.study-dialog p{line-height:1.7}.study-dialog button{border:1px solid #c9cedb;background:#fff;border-radius:9px;padding:11px 14px;font:inherit;cursor:pointer;margin:4px}.study-dialog .primary{background:#2a365c;color:white}.study-dialog table{width:100%;border-collapse:collapse}.study-dialog td,.study-dialog th{text-align:left;padding:10px 4px;border-bottom:1px solid #ddd}.example,.check{background:#edf0fa;border-radius:12px;padding:16px;margin-top:20px}.close-study{float:right}.study-dialog details{margin-top:12px}.study-dialog summary{cursor:pointer}.feedback{font-weight:700}.storage-note{font-size:14px;color:#68777b}';document.head.append(style);
let completed=[];let canStore=true;try{const saved=JSON.parse(localStorage.getItem('nihonpath-n3-done')||'[]');completed=Array.isArray(saved)?[...new Set(saved.filter(i=>Number.isInteger(i)&&i>=0&&i<lessons.length))]:[]}catch{canStore=false}
const panel=document.createElement('div');panel.className='progress-panel';document.getElementById('classes').before(panel);
const dialog=document.createElement('dialog');dialog.className='study-dialog';dialog.setAttribute('aria-labelledby','studyTitle');document.body.append(dialog);let activeLesson=0;let trigger=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderN3(){panel.innerHTML='<strong>N3 progress: '+completed.length+' / '+lessons.length+' classes complete</strong><progress max="36" value="'+completed.length+'" aria-label="N3 completion"></progress><p class="storage-note">'+(canStore?'Progress is saved in this browser. All classes are open during the preview.':'Browser storage is unavailable. Progress will last for this visit.')+'</p>';document.getElementById('classes').innerHTML=lessons.map((x,i)=>'<article class="card '+(i<3?'free':'')+'"><span class="badge">'+(i<3?'FREE CLASS':'N3 PRACTICE')+'</span><div class="num">CLASS '+String(i+1).padStart(2,'0')+'</div><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p><div class="chips">'+x.slice(2).map(w=>'<span class="chip">'+esc(w)+'</span>').join('')+'</div>'+(completed.includes(i)?'<div class="complete-label">✓ Complete</div>':'')+'<button class="study" data-lesson="'+i+'">Study class</button></article>').join('');document.querySelectorAll('[data-lesson]').forEach(b=>b.addEventListener('click',()=>openN3(Number(b.dataset.lesson),b)))}
function speakN3(text){const status=document.getElementById('audioStatus');if(!('speechSynthesis' in window)){status.textContent='Japanese speech playback is unavailable in this browser.';return}speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(text);utterance.lang='ja-JP';utterance.rate=.85;utterance.onerror=()=>{status.textContent='Playback unavailable. Check whether a Japanese voice is installed.'};speechSynthesis.speak(utterance);status.textContent='Japanese browser voice playback. Voice availability depends on your device.'}
function openN3(i,button){activeLesson=i;trigger=button;const x=lessons[i],p=practice[i],listening=i===28||i===29||i===30;dialog.innerHTML='<button class="close-study" aria-label="Close lesson">Close</button><span class="badge">N3 · CLASS '+(i+1)+'</span><h2 id="studyTitle">'+esc(x[0])+'</h2><h3>Learn the pattern</h3><p>'+esc(p[0])+'</p><h3>Vocabulary and expressions</h3><table><thead><tr><th>Japanese</th><th>Reading</th><th>Meaning</th></tr></thead><tbody>'+x.slice(2).map((w,j)=>{const parts=w.split(' · ');return '<tr><td lang="ja">'+esc(parts[0])+'</td><td lang="ja">'+esc(p[6].split('|')[j])+'</td><td>'+esc(parts[1])+'</td></tr>'}).join('')+'</tbody></table><section class="example"><h3>'+(listening?'Listen first':'Example in context')+'</h3><button id="listenExample">Play Japanese</button><p id="audioStatus" class="storage-note" role="status"></p>'+(listening?'<details><summary>Show transcript and translation</summary>':'')+'<p lang="ja">'+esc(p[1])+'</p><p>'+esc(p[2])+'</p>'+(listening?'</details>':'')+'</section><section class="check"><h3>Quick check</h3><p>'+esc(p[3])+'</p><div id="choices">'+p[4].map((a,n)=>'<button data-answer="'+n+'">'+esc(a)+'</button>').join('')+'</div><p class="feedback" id="feedback" role="status"></p></section><p>Practise: say the example aloud, then write your own sentence using today’s pattern.</p><button class="primary" id="finishLesson" disabled>Answer correctly to complete</button><p class="storage-note" id="saveStatus"></p>';dialog.querySelector('.close-study').onclick=()=>dialog.close();document.getElementById('listenExample').onclick=()=>speakN3(p[1]);dialog.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{const correct=Number(b.dataset.answer)===p[5];document.getElementById('feedback').textContent=correct?'Correct. '+p[4][p[5]]:'Try again. Review the explanation and example above.';if(correct){const finish=document.getElementById('finishLesson');finish.disabled=false;finish.textContent='Mark class complete'}});document.getElementById('finishLesson').onclick=()=>{if(!completed.includes(i))completed.push(i);try{localStorage.setItem('nihonpath-n3-done',JSON.stringify(completed))}catch{canStore=false}renderN3();document.getElementById('saveStatus').textContent=canStore?'Class complete. Progress saved.':'Class complete for this visit; browser storage is unavailable.';document.getElementById('finishLesson').disabled=true;document.getElementById('finishLesson').textContent='Class complete';if(i<lessons.length-1&&!document.getElementById('nextClass')){const next=document.createElement('button');next.id='nextClass';next.textContent='Next class';next.onclick=()=>openN3(i+1,null);dialog.append(next)}};if(!dialog.open)dialog.showModal()}
dialog.addEventListener('close',()=>{if('speechSynthesis' in window)speechSynthesis.cancel();const target=document.querySelector('[data-lesson="'+activeLesson+'"]');if(target)target.focus()});renderN3();
