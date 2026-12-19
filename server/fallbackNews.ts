/**
 * [INPUT]: depends on formatChineseNewsTimestamp helper passed or standard Date formatting
 * [OUTPUT]: exports buildFallbackNewsList returning 10 demo market headlines when Hithink API is unconfigured or unavailable
 * [POS]: static fallback fixture module for /api/news/stream in server/
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */

export interface FallbackNewsItem {
  id: string;
  title: string;
  source: string;
  date: string;
  summary: string;
  tags: string[];
  url: string;
  dataSource: 'fallback';
}

function formatChineseNewsTimestamp(offsetMinutes = 0): string {
  const date = new Date(Date.now() - offsetMinutes * 60 * 1000);
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${m}月${d}日 ${hh}:${mm}`;
}

export function buildFallbackNewsList(): FallbackNewsItem[] {
  const now = Date.now();
  return [
    {
      id: `ax-${now}-1`,
      title: '【演示快讯】央行开展 2800 亿元逆回购净投放，年底跨季资金面保持宽松充裕',
      source: '演示资讯 · 央行动态',
      date: formatChineseNewsTimestamp(4),
      summary: '人民银行今日开展 3500 亿元 7 天期逆回购操作，对冲 700 亿元到期量，实现净投放 2800 亿元。银行间 DR007 利率回落至 1.62%，债市短端收益率平稳下行。',
      tags: ['流动性', '货币政策', '央行'],
      url: 'https://fuyao.aicubes.cn/',
      dataSource: 'fallback'
    },
    {
      id: `ax-${now}-2`,
      title: '【演示快讯】全球云厂商资本开支指引上调，AI 推理集群算力需求持续高景气',
      source: '演示资讯 · 华尔街观察',
      date: formatChineseNewsTimestamp(18),
      summary: '北美超大规模云服务商披露最新 AI 基础设施采购计划，推理集群算力需求同比增幅超 65%，带动算力芯片与高速光模块板块集体走强。',
      tags: ['美股科技', 'AI算力', 'NVDA'],
      url: 'https://fuyao.aicubes.cn/',
      dataSource: 'fallback'
    },
    {
      id: `ax-${now}-3`,
      title: '【演示快讯】A股成交额连续放量突破 1.6 万亿元，沪深300与科创50双线活跃',
      source: '演示资讯 · A股市场',
      date: formatChineseNewsTimestamp(35),
      summary: '宽基 ETF 成为机构增量配置核心通道，本周沪深300ETF 与上证红利ETF 合计获净申购超 185 亿元；半导体设备、储能与高股息水电板块轮动活跃。',
      tags: ['A股', '沪深300', 'ETF资金流'],
      url: 'https://fuyao.aicubes.cn/',
      dataSource: 'fallback'
    },
    {
      id: `ax-${now}-4`,
      title: '【演示快讯】宁德时代海外储能大单落地，欧洲与中东市场装机占比持续提升',
      source: '演示资讯 · 产业追踪',
      date: formatChineseNewsTimestamp(52),
      summary: '最新行业追踪显示，全球数据中心配套储能与电网调峰需求爆发，龙头电池厂高毛利海外订单占比持续抬升，产能利用率维持 90% 以上。',
      tags: ['新能源', '储能出海', '宁德时代'],
      url: 'https://fuyao.aicubes.cn/',
      dataSource: 'fallback'
    },
    {
      id: `ax-${now}-5`,
      title: '【演示快讯】现货比特币与以太坊 ETF 单周净流入达 24.6 亿美元，机构配置比例创新高',
      source: '演示资讯 · 数字资产',
      date: formatChineseNewsTimestamp(74),
      summary: '加密现货 ETF 持续吸金，部分家族办公室将数字资产作为 5%-10% 非相关配置仓位，BTC 链上长期持有者筹码锁定率维持高位。',
      tags: ['Web3', '比特币ETF', '机构配置'],
      url: 'https://fuyao.aicubes.cn/',
      dataSource: 'fallback'
    },
    {
      id: `ax-${now}-6`,
      title: '【演示快讯】贵州茅台持续强化股东回报机制，高股息核心资产获长线资金关注',
      source: '演示资讯 · 公司公告',
      date: formatChineseNewsTimestamp(96),
      summary: '龙头消费股账面现金储备充裕，动态股息率维持行业前列，吸引长线险资与稳健配置资金逢低吸纳。',
      tags: ['白酒消费', '高股息', '现金分红'],
      url: 'https://fuyao.aicubes.cn/',
      dataSource: 'fallback'
    },
    {
      id: `ax-${now}-7`,
      title: '【演示快讯】南向资金单日净买入港股超 92 亿港元，互联网龙头与高股息央企获重点增持',
      source: '演示资讯 · 港股通观察',
      date: formatChineseNewsTimestamp(120),
      summary: '恒生科技指数估值仍处于历史偏低分位，互联网龙头回购力度加大叠加 AI 广告变现提速，推动港股核心资产盈利预期稳步上修。',
      tags: ['港股通', '腾讯控股', '估值修复'],
      url: 'https://fuyao.aicubes.cn/',
      dataSource: 'fallback'
    },
    {
      id: `ax-${now}-8`,
      title: '【演示快讯】国际现货黄金站稳高位，全球央行连续增持黄金储备',
      source: '演示资讯 · 宏观商品',
      date: formatChineseNewsTimestamp(155),
      summary: '在地缘局势与实际利率下行预期双重支撑下，黄金 ETF 与利率债 ETF 成为家庭资产组合对冲权益回撤的重要压舱石。',
      tags: ['黄金ETF', '避险资产', '全球宏观'],
      url: 'https://fuyao.aicubes.cn/',
      dataSource: 'fallback'
    },
    {
      id: `ax-${now}-9`,
      title: '【演示快讯】微软与苹果加速端侧 AI Agent 生态升级，软件订阅 ARPU 提升显著',
      source: '演示资讯 · 全球科技',
      date: formatChineseNewsTimestamp(185),
      summary: '企业级 Copilot 付费席位与端侧智能硬件换机周期共振，科技巨头自由现金流收益率保持稳健，成为美股核心底仓首选。',
      tags: ['美股', 'AAPL', 'MSFT'],
      url: 'https://fuyao.aicubes.cn/',
      dataSource: 'fallback'
    },
    {
      id: `ax-${now}-10`,
      title: '【演示快讯】家庭财富配置白皮书：多市场权益 + 红利 + 国债分散策略有效压缩回撤',
      source: '演示资讯 · 理财风控',
      date: formatChineseNewsTimestamp(220),
      summary: '报告指出，跨 A股/港美股/固收/数字资产的多元分散策略，可在维持 9%-12% 预期年化的同时，将组合最大回撤有效压缩至 -18% 以内。',
      tags: ['资产配置', '国债ETF', '风控防线'],
      url: 'https://fuyao.aicubes.cn/',
      dataSource: 'fallback'
    }
  ];
}
