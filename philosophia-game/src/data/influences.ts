import { Influence } from '../types/game';

export const influences: Record<string, Influence> = {
  ignorance: {
    type: 'ignorance',
    name: 'Ignorance',
    nameJp: '無知の知',
    effect: 'Cannot use thought cards',
    effectJp: '思想カードを使用できない'
  },
  
  original_sin: {
    type: 'original_sin',
    name: 'Original Sin',
    nameJp: '原罪',
    effect: 'At end phase end, choose: ①discard 1 hand card OR ②-1 thinking',
    effectJp: 'あなたのターンのエンドフェイズ終了時、①手札を1枚捨てる、または②思考力を-1のいずれかを選ぶ。'
  },
  
  doubt: {
    type: 'doubt',
    name: 'Doubt',
    nameJp: '懐疑',
    effect: 'Once per turn, may reserve card activation. Your persistent card effects on field are nullified.',
    effectJp: 'ターンに一度、カードの発動を保留しても良い。あなたのフィールド上に存在する永続カードの効果は無効化される。'
  },
  
  tribe_idol: {
    type: 'tribe_idol',
    name: 'Tribe Idol',
    nameJp: '種族のイドラ',
    effect: 'Additional effects of cards are nullified.',
    effectJp: 'カードの追加効果は無効化される。'
  },
  
  market_idol: {
    type: 'market_idol', 
    name: 'Market Idol',
    nameJp: '市場のイドラ',
    effect: 'Cannot activate effects during opponent turn.',
    effectJp: '相手のターンの間に効果を発動できない。'
  },
  
  cave_idol: {
    type: 'cave_idol',
    name: 'Cave Idol', 
    nameJp: '洞窟のイドラ',
    effect: 'Hand is always revealed.',
    effectJp: '手札は常に公開される。'
  },
  
  theater_idol: {
    type: 'theater_idol',
    name: 'Theater Idol',
    nameJp: '劇場のイドラ',
    effect: 'Persistent card effects are nullified.',
    effectJp: '永続カードの効果は無効化される。'
  }
};