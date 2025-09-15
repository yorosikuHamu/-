import { Philosopher } from '../types/game';

export const philosophers: Record<string, Philosopher> = {
  socrates: {
    id: 'socrates',
    name: 'Socrates',
    nameJp: 'ソクラテス',
    tribes: ['古代ギリシア', '本質主義', '古代ギリシャ哲学者', '目的論'],
    ability: 'When opponent has Influence [Ignorance], deal -1 thinking at end phase. Additional -1 if opponent philosopher is Sophist.',
    abilityJp: '相手が影響【無知の知】を受けている場合、各ターンのエンドフェイズ開始時に相手の思考力を-1する。対戦相手の哲学者の種族が〈ソフィスト〉である場合、さらに-1する。'
  },
  
  plato: {
    id: 'plato',
    name: 'Plato',
    nameJp: 'プラトン',
    tribes: ['イデア主義', '古代ギリシャ哲学者'],
    ability: 'At standby phase start, if deck top is revealed and is [Thought Card], add it to hand.',
    abilityJp: 'スタンバイフェイズ開始時、山札が公開されていて、その公開されているカードが〔思想カード〕なら手札に加える。'
  },
  
  aristotle: {
    id: 'aristotle',
    name: 'Aristotle',  
    nameJp: 'アリストテレス',
    tribes: ['テロス主義', '古代ギリシャ哲学者', '目的論的自然観'],
    ability: 'At thought phase start, +1 thought count per type of Cause cards in reality zone. At practice phase start with Energeia on field, next practice card deals +1 thinking damage.',
    abilityJp: 'あなたの思想フェイズ開始時に、あなたの現実界にある因カード（形相因・質量因・作用因・目的因）の種類数分だけ、思想回数を＋1する。あなたの実践フェイズ開始時に、場に「エネルゲイア」がある場合、次の実践カード1枚の思考力減少量を＋1する。'
  },
  
  heraclitus: {
    id: 'heraclitus',
    name: 'Heraclitus',
    nameJp: 'ヘラクレイトス', 
    tribes: ['古代ギリシア哲学者', 'ソフィスト', '自然哲学者'],
    ability: 'Once per game at draw phase start, can activate special effect: Next practice card deals +2 thinking damage.',
    abilityJp: 'このゲーム中に一度だけ、ドローフェイズ開始時に特殊効果を発動できる。特殊効果: あなたが次に発動する〔実践カード〕の思考力減少量を＋2する。'
  }
};