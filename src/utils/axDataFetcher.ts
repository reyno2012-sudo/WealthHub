import { MarketNews } from '../types';

export const AXDATA_PROJECT_URL = 'https://github.com/electkismet/AxData';

/**
 * Fallback AxData real-time financial market news feed
 */
export const FALLBACK_AXDATA_NEWS: MarketNews[] = [
  {
    id: 'axdata-1',
    title: '【AxData 7x24】央行公开市场净投放 1200 亿元 资金面维持平稳充裕',
    source: 'AxData · 央行动态',
    date: '07月30日 09:30',
    summary: '央行今日开展 1500 亿元 7 天期逆回购操作，中标利率维持 1.70% 不变。今日有 300 亿元逆回购到期，实现净投放 1200 亿元。银行间质押式回购利率适度回落，流动性保持平稳充裕。',
    tags: ['流动性', '货币政策', '央行'],
    url: AXDATA_PROJECT_URL
  },
  {
    id: 'axdata-2',
    title: '【AxData 7x24】A股科技与高股息分化：半导体 ETF 领涨 2.8%，沪深300指数窄幅震荡',
    source: 'AxData · 证券时报',
    date: '07月30日 10:15',
    summary: 'A 股三大指数早盘分化，半导体、芯片产业链大涨，科创50指数放量上攻。高股息红利板块（水电、煤炭）呈现温和休整。北向资金与机构定投资金持续流入沪深300指数 ETF。',
    tags: ['A股', '半导体', '沪深300'],
    url: AXDATA_PROJECT_URL
  },
  {
    id: 'axdata-3',
    title: '【AxData 7x24】巨潮资讯：贵州茅台与多家白酒龙头发布年中财报预告 现金流稳健',
    source: 'AxData · 巨潮公告',
    date: '07月30日 11:00',
    summary: '巨潮资讯网最新披露，消费龙头业绩稳健，账上货币资金充足，分红比例进一步提升。分析师建议关注消费板块在回调后的防御属性与红利复利价值。',
    tags: ['白酒', '高股息', '上市公司财报'],
    url: AXDATA_PROJECT_URL
  },
  {
    id: 'axdata-4',
    title: '【AxData 7x24】华尔街见闻：美联储降息预期升温，港股科技股与中概股反弹',
    source: 'AxData · 华尔街见闻',
    date: '07月30日 11:45',
    summary: '海外通胀数据放缓，市场对下半年降息预期达到 90%。恒生科技指数反弹 1.9%，腾讯控股、美团等互联网头部标的获外资净增持。',
    tags: ['美联储', '港股通', '全球宏观'],
    url: AXDATA_PROJECT_URL
  },
  {
    id: 'axdata-5',
    title: '【AxData 7x24】财联社：理财资金防线配置趋向“股债平衡” 国债ETF规模创新高',
    source: 'AxData · 财联社',
    date: '07月30日 12:20',
    summary: '银行业理财登记中心报告显示，个人理财投资者风控意识显著增强，组合中应急现金与短债 ETF 占比较去年提升 4.2 个百分点，盲目追涨杀跌行为减少。',
    tags: ['理财风控', '国债ETF', '资产配置'],
    url: AXDATA_PROJECT_URL
  }
];

/**
 * Fetch news from AxData news stream API with robust fallback
 */
export async function fetchAxDataNews(): Promise<MarketNews[]> {
  try {
    const res = await fetch('/api/news/stream', {
      method: 'GET',
      headers: { 'Accept': 'application/json' }
    });

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.news) && data.news.length > 0) {
        return data.news;
      }
    }
  } catch (err) {
    console.warn('AxData API stream fetch warning, using client fallback:', err);
  }

  return FALLBACK_AXDATA_NEWS;
}
