import { ValuationConfig, ScriptCategory } from '../types';

export const defaultValuationConfig: ValuationConfig = {
  basePrice: 100,
  fields: [
    {
      id: 'legendary-skin',
      label: '传说皮肤数',
      type: 'number',
      price: 50,
    },
    {
      id: 'epic-skin',
      label: '史诗皮肤数',
      type: 'number',
      price: 30,
    },
    {
      id: 'rare-skin',
      label: '稀有皮肤数',
      type: 'number',
      price: 15,
    },
    {
      id: 'has-season-pass',
      label: '是否拥有赛季通行证',
      type: 'boolean',
      price: 80,
    },
    {
      id: 'account-level',
      label: '账号等级',
      type: 'select',
      price: 1,
      options: [
        { label: '1-50级', value: 20 },
        { label: '51-100级', value: 50 },
        { label: '101-200级', value: 100 },
        { label: '200级以上', value: 150 },
      ],
    },
  ],
};

export const defaultScriptCategories: ScriptCategory[] = [
  {
    id: 'opening',
    name: '开场白',
    scripts: [
      {
        id: 'greeting-1',
        text: '您好！我是专业的游戏账号评估师，很高兴为您服务。请问您想了解账号估价还是出售账号呢？',
        tags: ['问候', '开场'],
      },
      {
        id: 'greeting-2',
        text: '欢迎咨询！我们提供专业的账号估价和交易服务，安全可靠，价格公道。',
        tags: ['问候', '服务介绍'],
      },
    ],
  },
  {
    id: 'valuation',
    name: '估价话术',
    scripts: [
      {
        id: 'valuation-1',
        text: '根据您提供的账号信息，我们初步估价为 XXX 元。这个价格是基于当前市场行情和账号配置综合评估的。',
        tags: ['估价', '报价'],
      },
      {
        id: 'valuation-2',
        text: '您的账号配置不错！皮肤和道具都很有价值。如果现在出售，我们可以给到一个很好的价格。',
        tags: ['估价', '赞美'],
      },
    ],
  },
  {
    id: 'closing',
    name: '成交话术',
    scripts: [
      {
        id: 'closing-1',
        text: '我们支持多种安全的交易方式，全程担保交易，确保您的资金安全。请问您方便现在交易吗？',
        tags: ['成交', '安全保障'],
      },
      {
        id: 'closing-2',
        text: '感谢您的信任！我们会尽快完成交易流程，有任何问题随时联系我。',
        tags: ['成交', '感谢'],
      },
    ],
  },
];
