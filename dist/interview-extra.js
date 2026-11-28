// Two additional interviewer questions and model answers per scenario.
const interviewExtra={
  "N5": [
    [
      [
        "日本語を勉強していますか。",
        "Are you studying Japanese?",
        "はい、毎日少し勉強しています。",
        "Yes, I study a little every day.",
        "State a study habit|Use a polite ending"
      ],
      [
        "日本で何をしたいですか。",
        "What would you like to do in Japan?",
        "日本で旅行したいです。",
        "I would like to travel in Japan.",
        "Name an activity|Use たいです"
      ]
    ],
    [
      [
        "ほかに何かいりますか。",
        "Would you like anything else?",
        "いいえ、大丈夫です。ありがとうございます。",
        "No, I am fine. Thank you.",
        "Accept or decline clearly|Add thanks"
      ],
      [
        "お支払いは現金ですか。",
        "Will you pay in cash?",
        "はい、現金でお願いします。",
        "Yes, cash, please.",
        "Choose a payment method|Answer politely"
      ]
    ]
  ],
  "N4": [
    [
      [
        "日本語の勉強で何を続けていますか。",
        "What do you keep doing in your Japanese study?",
        "毎日、新しい言葉を五つ覚えるようにしています。",
        "I try to learn five new words every day.",
        "Describe a habit|Use a specific detail"
      ],
      [
        "予定が変わったとき、どうしますか。",
        "What do you do when your schedule changes?",
        "分かったら、すぐ担当者に連絡します。",
        "Once I know, I contact the person responsible promptly.",
        "State a next action|Mention whom you contact"
      ]
    ],
    [
      [
        "手順を説明してもらえますか。",
        "Could you explain the steps?",
        "はい。まず電源を入れて、それからこのボタンを押します。",
        "Yes. First turn on the power, then press this button.",
        "Give steps in order|Use て or それから"
      ],
      [
        "同じ問題が起きたら、どうしますか。",
        "What will you do if the same problem occurs?",
        "作業を止めて、先輩に確認します。",
        "I will stop the work and check with a senior colleague.",
        "Avoid an unsafe guess|Ask an appropriate person"
      ]
    ]
  ],
  "N3": [
    [
      [
        "失敗から何を学びましたか。",
        "What did you learn from a mistake?",
        "確認を一人で済ませず、重要な変更はチームに共有するようになりました。",
        "I learned to share important changes rather than finishing checks alone.",
        "Name a change in behaviour|Give a concrete learning point"
      ],
      [
        "分からない仕事を任されたら、どうしますか。",
        "What would you do if assigned unfamiliar work?",
        "目的と期限を確認してから、分からない点を整理して相談します。",
        "I would clarify the goal and deadline, then organize my questions and seek advice.",
        "Clarify expectations|Describe how you seek help"
      ]
    ],
    [
      [
        "今日中に解決できますか。",
        "Can you resolve this today?",
        "今の情報だけでは約束できませんが、今日中に状況をご報告します。",
        "I cannot promise a resolution with the current information, but I will report the status today.",
        "Separate a promise from uncertainty|Give a follow-up time"
      ],
      [
        "前の担当者には何度も説明しました。",
        "I already explained this many times to the previous person.",
        "何度もご説明いただき、申し訳ありません。記録を確認して、必要な点だけ伺います。",
        "I am sorry you had to explain repeatedly. I will check the record and ask only what is necessary.",
        "Acknowledge the inconvenience|Avoid making the customer repeat everything"
      ]
    ]
  ],
  "N2": [
    [
      [
        "成果をどのように確認しましたか。",
        "How did you verify the result?",
        "導入前後の記録を比較しました。ただし、他の変更の影響もあるため、すべてを自分の施策の成果とは考えていません。",
        "I compared before-and-after records, while acknowledging that other changes may have contributed.",
        "Use evidence|Acknowledge attribution limits"
      ],
      [
        "採用後の最初の一か月をどう過ごしますか。",
        "How would you spend your first month if hired?",
        "関係者への聞き取りと実務の確認を通じて課題を把握し、小さな改善から合意を得て進めます。",
        "I would understand issues through interviews and practical observation, then agree on a small improvement.",
        "Prioritize learning|Propose a realistic first step"
      ]
    ],
    [
      [
        "その案のリスクは何ですか。",
        "What risks does your proposal carry?",
        "段階的な提供によって説明が複雑になる恐れがあります。対象と時期を明示して、誤解を防ぎます。",
        "Phased delivery could complicate communication, so I would clarify scope and timing.",
        "Identify a real drawback|Offer mitigation"
      ],
      [
        "進捗がさらに遅れた場合はどうしますか。",
        "What if progress slips further?",
        "遅れが判明した時点で影響を再評価し、追加の延期を前提にせず、範囲と体制を見直します。",
        "I would reassess the impact when the delay becomes clear and review scope and staffing rather than assuming another extension.",
        "State an escalation trigger|Reassess the plan"
      ]
    ]
  ],
  "N1": [
    [
      [
        "判断の根拠が不十分な場合、どこまで進めますか。",
        "How far would you proceed with insufficient evidence?",
        "不可逆な判断は保留し、影響を限定した試行で追加の根拠を集めます。急ぐ必要がある場合も、仮定と中止条件を明示します。",
        "I would defer irreversible decisions and gather evidence through a bounded trial, specifying assumptions and stopping conditions.",
        "Match action to uncertainty|Define limits and stopping criteria"
      ],
      [
        "信頼を回復するには何が必要ですか。",
        "What is needed to restore trust?",
        "説明を尽くすだけでは十分ではありません。是正措置の実行と検証可能な結果を示し、継続的に対話する必要があります。",
        "Explanation alone is insufficient; corrective action, verifiable results and sustained dialogue are needed.",
        "Distinguish explanation from action|Define observable evidence"
      ]
    ],
    [
      [
        "評価指標の改善が一部の人の不利益を隠していたら、どうしますか。",
        "What if improved metrics conceal harm to a subgroup?",
        "平均値だけで判断せず、対象別の結果を再検証します。重大な不利益がある場合は、制度の拡大を止め、当事者の意見を踏まえて修正します。",
        "I would re-examine subgroup results and pause expansion if serious harm is found, incorporating affected people's views.",
        "Look beyond averages|Include a concrete response"
      ],
      [
        "反証が出た場合、どのように立場を変えますか。",
        "How would you change your position in response to contrary evidence?",
        "当初の仮説と矛盾する点を公開し、結論の確度を見直します。過去の立場に固執せず、必要なら導入方針そのものを改めます。",
        "I would disclose contradictions, revise confidence in the conclusion, and change the implementation policy if necessary.",
        "Respond to evidence|Explain how conclusions may change"
      ]
    ]
  ]
};
for(const [level,scenes] of Object.entries(interviewExtra))scenes.forEach((turns,i)=>studioData[level].interviews[i][2].push(...turns));
