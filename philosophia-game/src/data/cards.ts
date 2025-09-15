import { Card } from '../types/game';

export const cards: Record<string, Card> = {
  // 共通思想カード
  philosophia: {
    id: 'philosophia',
    name: 'Philosophia',
    nameJp: 'フィロソフィア',
    type: 'thought',
    cost: { thought: 1 },
    target: 'self',
    effect: 'Draw 2 cards from deck, then discard 1 card from hand.',
    effectJp: 'デッキからカードを2枚引く。その後、手札から1枚捨てる。'
  },

  scholē: {
    id: 'scholē',
    name: 'Scholē',
    nameJp: 'スコレー',
    type: 'thought',
    cost: { thought: 1 },
    target: 'self',
    effect: 'Draw 2 cards from deck. This turn, you cannot activate practice cards.',
    effectJp: 'デッキからカードを2枚引く。このカードを発動したターンの間、あなたは実践カードを発動できない。'
  },

  arête: {
    id: 'arête',
    name: 'Arête',
    nameJp: 'アレテー',
    type: 'thought',
    cost: { thought: 1 },
    target: 'self',
    effect: '+1 practice count or thought count.',
    effectJp: '実践回数または思想回数を+1する。'
  },

  psyche: {
    id: 'psyche',
    name: 'Psyche',
    nameJp: 'プシュケー',
    type: 'thought',
    cost: { thought: 1 },
    target: 'self',
    effect: '+1 thinking.',
    effectJp: '思考力を+1する。'
  },

  // ソクラテス関連カード
  daimonion: {
    id: 'daimonion',
    name: 'Daimonion',
    nameJp: 'ダイモニオン',
    type: 'thought',
    cost: { thought: 1 },
    target: 'opponent',
    effect: 'This turn, opponent can only activate cards once.',
    effectJp: 'そのターン、相手はカードを一度しか発動できない。',
    canUseOnOpponentTurn: true,
    relatedPhilosopher: ['socrates']
  },

  ignorant_soul: {
    id: 'ignorant_soul',
    name: 'Ignorant Soul',
    nameJp: '無知なる魂',
    type: 'thought',
    cost: { thought: 1 },
    target: 'opponent',
    effect: 'Opponent -1 thinking. If opponent has Influence [Ignorance], additional -1 thinking.',
    effectJp: '相手の思考力を-1する。相手が影響【無知の知】を付与されている時、相手の思考力をさらに-1する。',
    relatedPhilosopher: ['socrates']
  },

  prison_of_body: {
    id: 'prison_of_body',
    name: 'Prison of Body',
    nameJp: '肉体の牢獄',
    type: 'thought',
    cost: { thought: 1, thinking: 1 },
    target: 'both',
    effect: 'Both players cannot use practice cards until end phase of next turn.',
    effectJp: '両プレイヤーはこのカードを発動した次のターンのエンドフェイズまで、実践カードを使用できない。',
    additionalEffect: 'If your philosopher is Socrates, this card can be used during opponent turn.',
    additionalEffectJp: 'あなたの哲学者がソクラテスである場合、このカードは相手ターンの間にも発動できる。',
    relatedPhilosopher: ['socrates']
  },

  delphic_oracle: {
    id: 'delphic_oracle',
    name: 'Delphic Oracle',
    nameJp: 'デルフォイの神託',
    type: 'thought',
    cost: { thought: 1 },
    target: 'self',
    effect: '+2 practice count. Then, gain Influence [Ignorance] until end phase of your next turn.',
    effectJp: '実践回数を+2する。その後、次のあなたのターンのエンドフェイズ終了まで、あなたは影響【無知の知】を得る。',
    relatedPhilosopher: ['socrates']
  },

  // アリストテレス関連カード
  formal_cause: {
    id: 'formal_cause',
    name: 'Formal Cause',
    nameJp: '形相因',
    type: 'thought',
    cost: { thought: 1 },
    target: 'self',
    effect: 'This turn, your next practice card deals +1 thinking damage.',
    effectJp: 'このターン中、あなたが使用する次の実践カード1枚の思考力減少量を＋1する。',
    relatedPhilosopher: ['aristotle']
  },

  material_cause: {
    id: 'material_cause',
    name: 'Material Cause',
    nameJp: '質量因',
    type: 'thought',
    cost: { thought: 1 },
    target: 'self',
    effect: 'Draw 1 card from deck.',
    effectJp: 'デッキからカードを1枚引く。',
    relatedPhilosopher: ['aristotle']
  },

  efficient_cause: {
    id: 'efficient_cause',
    name: 'Efficient Cause',
    nameJp: '作用因',
    type: 'thought',
    cost: { thought: 1 },
    target: 'self',
    effect: 'Choose 1 card from your reality zone and add it to hand.',
    effectJp: 'あなたの現実界にあるカードの中から1枚選び、手札に加える。',
    relatedPhilosopher: ['aristotle']
  },

  final_cause: {
    id: 'final_cause',
    name: 'Final Cause',
    nameJp: '目的因',
    type: 'thought',
    cost: { thought: 1 },
    target: 'self',
    effect: 'At end of turn, +1 thinking.',
    effectJp: 'ターン終了時に思考力を+1する。',
    relatedPhilosopher: ['aristotle']
  },

  // プラトン関連カード
  cave_truth: {
    id: 'cave_truth',
    name: 'Cave Truth',
    nameJp: '洞窟の真実',
    type: 'thought',
    cost: { thought: 1 },
    target: 'opponent',
    effect: 'Reveal top 2 cards of opponent deck. You may rearrange their order.',
    effectJp: '相手の山札の上から2枚を公開する。その後、その順番を入れ替えて山札に戻しても良い。'
  },

  idea_world: {
    id: 'idea_world',
    name: 'Idea World',
    nameJp: 'イデア界',
    type: 'persistent_thought',
    cost: { thought: 1, practice: 1 },
    target: 'both',
    effect: 'All card effects on field and reality zone are nullified.',
    effectJp: '両プレイヤーのフィールド・現実界に存在するカードの効果は無効化される。'
  },

  good_idea_search: {
    id: 'good_idea_search',
    name: 'Search for the Good Idea',
    nameJp: '善のイデアの探究',
    type: 'persistent_thought',
    cost: { thought: 1 },
    target: 'self',
    effect: 'While this card exists on field, your deck top is always revealed.',
    effectJp: 'このカードがフィールドに存在する間、あなたの山札のトップは常に公開状態になる。'
  },

  // ヘラクレイトス関連カード
  flowing_logos: {
    id: 'flowing_logos',
    name: 'Flowing Logos',
    nameJp: '流転のロゴス',
    type: 'thought',
    cost: { thought: 1 },
    target: 'self',
    effect: 'Choose 1 card from hand and reveal it. This turn, that card costs -1 thought or practice count.',
    effectJp: 'あなたの手札を1枚選び、そのカードを公開する。このターンの間、そのカードの発動に必要な思想回数または実践回数を-1する。',
    additionalEffect: 'If your philosopher is Heraclitus and you activate that card effect, draw 1 card.',
    additionalEffectJp: 'あなたの哲学者が《ヘラクレイトス》であり、そのカードの効果を発動した時、デッキからカードを1枚引く。'
  },

  panta_rei: {
    id: 'panta_rei',
    name: 'Panta Rei',
    nameJp: 'パンタ・レイ',
    type: 'thought',
    cost: { thought: 1 },
    target: 'self',
    effect: '+1 practice count. Until end phase of this turn, practice cards are shuffled back to deck instead of going to reality zone.',
    effectJp: '実践回数を+1する。またこのカードを発動したターンのエンドフェイズ終了まで、〔実践カード〕は現実界に送られず、デッキにシャッフルされ戻される。',
    additionalEffect: 'If your philosopher is Heraclitus, each time a practice card returns to deck this turn, opponent -1 thinking.',
    additionalEffectJp: 'あなたの哲学者が《ヘラクレイトス》である時、このターンの間〔実践カード〕をデッキに戻す度に相手の思考力を-1する。'
  },

  // 共通実践カード
  truth_strike: {
    id: 'truth_strike',
    name: 'Truth Strike',
    nameJp: '真理の一撃',
    type: 'practice',
    cost: { practice: 2 },
    target: 'opponent',
    effect: 'Opponent -2 thinking.',
    effectJp: '相手の思考力を-2する。'
  },

  // ソクラテス関連実践カード
  dialectic: {
    id: 'dialectic',
    name: 'Dialectic',
    nameJp: '問答法',
    type: 'practice',
    cost: { practice: 1 },
    target: 'opponent',
    effect: 'From next turn standby to end phase, give opponent Influence [Ignorance].',
    effectJp: 'このカードを発動させた次のターンのスタンバイフェイズからエンドフェイズの間、相手に影響【無知の知】を付与させる。',
    canUseOnOpponentTurn: true,
    specialEffect: 'If your philosopher is Socrates, give Influence [Ignorance] until end phase of this turn instead.',
    specialEffectJp: 'あなたの哲学者が《ソクラテス》のとき、このカードを発動させたターンのエンドフェイズまで影響【無知の知】を付与させる。'
  },

  care_of_soul: {
    id: 'care_of_soul',
    name: 'Care of Soul',
    nameJp: '魂への配慮',
    type: 'practice',
    cost: { practice: 1 },
    target: 'self',
    condition: 'Philosopher tribe is Ancient Greek Philosopher',
    effect: 'Search deck for 1 "Psyche" and 1 "Arête" each, reveal and add to hand.',
    effectJp: 'デッキから「プシュケー」と「アレテー」をそれぞれ1枚ずつ選び、相手に見せ手札に加える。'
  },

  // アリストテレス関連実践カード
  four_causes_inquiry: {
    id: 'four_causes_inquiry',
    name: 'Four Causes Inquiry',
    nameJp: '四原因の探究',
    type: 'practice',
    cost: { practice: 1 },
    target: 'self',
    effect: 'Draw 1 card. Then search deck for any of "Formal Cause", "Material Cause", "Efficient Cause", "Final Cause" and add to hand.',
    effectJp: 'デッキからカードを1枚引く。その後、デッキから「形相因」「質量因」「作用因」「目的因」のいずれか1枚を選び、手札に加える。'
  },

  energeia: {
    id: 'energeia',
    name: 'Energeia',
    nameJp: 'エネルゲイア',
    type: 'persistent_practice',
    cost: { practice: 1 },
    target: 'self',
    effect: 'At end phase, if this card exists on your field, +thinking equal to number of thought cards used this turn.',
    effectJp: 'あなたのエンドフェイズ終了時、このカードがあなたのフィールドに存在するとき、あなたの思考力をそのターンに使用した〔思想カード〕の枚数分増やす。'
  },

  dynamis: {
    id: 'dynamis',
    name: 'Dynamis',
    nameJp: 'デュナミス',
    type: 'practice',
    cost: { practice: 1 },
    target: 'opponent',
    condition: 'Energeia exists on your field & discard 1 each of Formal/Material/Efficient/Final Cause from hand',
    effect: 'Look at opponent hand. Choose up to 3 cards to discard, and deal -6 thinking. Then draw 3 cards.',
    effectJp: '相手の手札を見る。その中から3枚まで選んで捨てさせ、思考力を-6させる。その後、あなたはデッキからカードを3枚を引く。'
  },

  theoria: {
    id: 'theoria',
    name: 'Theoria',
    nameJp: 'テオーリア',
    type: 'practice',
    cost: { practice: 1 },
    target: 'self',
    effect: 'Choose one: ①Choose 1 card from reality zone and add to hand. ②Look at opponent hand and choose 1 practice card to discard.',
    effectJp: '①または②のどちらかの効果を選び、その効果を発動する。①あなたの現実界のカードの中から1枚選び、手札に加える。②相手の手札を見る。その中から、実践カードを1枚選び、捨てさせる。'
  },

  // プラトン関連実践カード
  idea_insight: {
    id: 'idea_insight',
    name: 'Idea Insight',
    nameJp: 'イデア界の洞察',
    type: 'practice',
    cost: { practice: 1 },
    target: 'self',
    effect: 'Look at top 3 cards of deck. Choose 1 thought card to reveal and add to hand, put rest back on top in any order.',
    effectJp: 'デッキの上から3枚見る。その中から思想カードを1枚相手に見せて手札に加え、残りのカードを好きな順番でデッキの上に戻す。',
    additionalEffect: 'If your philosopher is Plato, you may draw 1 card.',
    additionalEffectJp: 'あなたの哲学者が《プラトン》であるとき、デッキからカードを1枚引いてもよい。'
  },

  recollection: {
    id: 'recollection', 
    name: 'Recollection',
    nameJp: '想起',
    type: 'practice',
    cost: { practice: 1 },
    target: 'self',
    effect: 'Choose 1 thought card from reality zone and put it on top or bottom of deck. Then draw 1 card.',
    effectJp: 'あなたの現実界にある〔思想カード〕1枚を選び、デッキの上か下のどちらかの位置に置く。その後、デッキからカードを1枚引く。',
    additionalEffect: 'If your philosopher is Plato, draw 1 card.',
    additionalEffectJp: 'あなたの哲学者が《プラトン》である場合、デッキからカードを1枚引く。'
  },

  philosopher_king: {
    id: 'philosopher_king',
    name: 'Philosopher King',
    nameJp: '哲人統治',
    type: 'practice',
    cost: { practice: 1 },
    target: 'self',
    condition: 'Idea World exists on field',
    effect: 'Choose up to 2 cards from reality zone and add to hand. Then opponent -2 thinking.',
    effectJp: '自身の現実界の中からカードを2枚まで選び、手札に加える。その後、相手の思考力を-2する。'
  },

  eros: {
    id: 'eros',
    name: 'Eros',
    nameJp: 'エロース',
    type: 'practice',
    cost: { practice: 1 },
    target: 'self',
    condition: 'Idea World exists on field',
    effect: 'Choose one: ①Shuffle all opponent reality zone cards back to deck. ②Add 2 cards from your reality zone to hand. ③Put top 4 cards of your deck to reality zone.',
    effectJp: '①〜③の中から1つを選び、その効果を発動する。①相手の現実界にあるすべてのカードをシャッフルして相手の山札に戻す。②あなたの現実界からカード2枚を選び、手札に加える。③あなたの山札の上から4枚、あなたの現実界に置く。'
  },

  // ヘラクレイトス関連実践カード
  primordial_fire: {
    id: 'primordial_fire',
    name: 'Primordial Fire',
    nameJp: '万物根源:火',
    type: 'practice',
    cost: { practice: 2 },
    target: 'opponent',
    condition: 'Your philosopher is Heraclitus & your thinking -3',
    effect: 'Choose 1 card on opponent field and send to reality zone. Then opponent -3 thinking and choose 1 card from your reality zone to add to hand.',
    effectJp: '相手フィールドに存在するカードを一枚選び、相手の現実界へ送る。その後相手の思考力を-3し、自分の現実界にあるカードを1枚選び手札に加える。'
  }
};