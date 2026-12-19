import { buildHithinkHeaders } from './hithinkConfig';

export interface StockInfo {
  code: string; // Clean code e.g. 600519 or 600519.SH
  name: string; // Stock name e.g. 贵州茅台
  category: '股票' | '基金' | '现金/货币基金' | '债券' | '加密资产';
  industry: string;
  defaultPrice?: number;
}

export const STOCK_DATABASE: StockInfo[] = [
  // 白酒 & 消费
  { code: '600519', name: '贵州茅台', category: '股票', industry: '白酒/消费品', defaultPrice: 1680.0 },
  { code: '600519.SH', name: '贵州茅台', category: '股票', industry: '白酒/消费品', defaultPrice: 1680.0 },
  { code: '000858', name: '五粮液', category: '股票', industry: '白酒/消费品', defaultPrice: 142.0 },
  { code: '000858.SZ', name: '五粮液', category: '股票', industry: '白酒/消费品', defaultPrice: 142.0 },
  { code: '000568', name: '泸州老窖', category: '股票', industry: '白酒/消费品', defaultPrice: 155.0 },
  { code: '000568.SZ', name: '泸州老窖', category: '股票', industry: '白酒/消费品', defaultPrice: 155.0 },
  { code: '600887', name: '伊利股份', category: '股票', industry: '食品饮料', defaultPrice: 28.5 },
  { code: '600887.SH', name: '伊利股份', category: '股票', industry: '食品饮料', defaultPrice: 28.5 },
  { code: '601888', name: '中国中免', category: '股票', industry: '免税/旅游消费', defaultPrice: 78.0 },
  { code: '601888.SH', name: '中国中免', category: '股票', industry: '免税/旅游消费', defaultPrice: 78.0 },
  { code: '600138', name: '中青旅', category: '股票', industry: '景区/旅游消费', defaultPrice: 10.8 },
  { code: '600138.SH', name: '中青旅', category: '股票', industry: '景区/旅游消费', defaultPrice: 10.8 },
  { code: '000651', name: '格力电器', category: '股票', industry: '家用电器', defaultPrice: 41.5 },
  { code: '000651.SZ', name: '格力电器', category: '股票', industry: '家用电器', defaultPrice: 41.5 },
  { code: '000333', name: '美的集团', category: '股票', industry: '家用电器', defaultPrice: 65.0 },
  { code: '000333.SZ', name: '美的集团', category: '股票', industry: '家用电器', defaultPrice: 65.0 },

  // 金融 & 银行 & 保险
  { code: '601318', name: '中国平安', category: '股票', industry: '非银金融/保险', defaultPrice: 45.0 },
  { code: '601318.SH', name: '中国平安', category: '股票', industry: '非银金融/保险', defaultPrice: 45.0 },
  { code: '600036', name: '招商银行', category: '股票', industry: '银行业', defaultPrice: 33.5 },
  { code: '600036.SH', name: '招商银行', category: '股票', industry: '银行业', defaultPrice: 33.5 },
  { code: '000001', name: '平安银行', category: '股票', industry: '银行业', defaultPrice: 11.2 },
  { code: '000001.SZ', name: '平安银行', category: '股票', industry: '银行业', defaultPrice: 11.2 },
  { code: '600000', name: '浦发银行', category: '股票', industry: '银行业', defaultPrice: 8.5 },
  { code: '600000.SH', name: '浦发银行', category: '股票', industry: '银行业', defaultPrice: 8.5 },
  { code: '601398', name: '工商银行', category: '股票', industry: '银行业', defaultPrice: 5.6 },
  { code: '601398.SH', name: '工商银行', category: '股票', industry: '银行业', defaultPrice: 5.6 },
  { code: '601939', name: '建设银行', category: '股票', industry: '银行业', defaultPrice: 7.2 },
  { code: '601939.SH', name: '建设银行', category: '股票', industry: '银行业', defaultPrice: 7.2 },
  { code: '601288', name: '农业银行', category: '股票', industry: '银行业', defaultPrice: 4.3 },
  { code: '601288.SH', name: '农业银行', category: '股票', industry: '银行业', defaultPrice: 4.3 },
  { code: '601988', name: '中国银行', category: '股票', industry: '银行业', defaultPrice: 4.8 },
  { code: '601988.SH', name: '中国银行', category: '股票', industry: '银行业', defaultPrice: 4.8 },
  { code: '600030', name: '中信证券', category: '股票', industry: '证券/金融', defaultPrice: 20.5 },
  { code: '600030.SH', name: '中信证券', category: '股票', industry: '证券/金融', defaultPrice: 20.5 },

  // 新能源 & 汽车 & 科技 & 半导体
  { code: '300750', name: '宁德时代', category: '股票', industry: '动力电池/新能源', defaultPrice: 185.0 },
  { code: '300750.SZ', name: '宁德时代', category: '股票', industry: '动力电池/新能源', defaultPrice: 185.0 },
  { code: '002594', name: '比亚迪', category: '股票', industry: '新能源汽车', defaultPrice: 245.0 },
  { code: '002594.SZ', name: '比亚迪', category: '股票', industry: '新能源汽车', defaultPrice: 245.0 },
  { code: '688981', name: '中芯国际', category: '股票', industry: '半导体芯片', defaultPrice: 48.0 },
  { code: '688981.SH', name: '中芯国际', category: '股票', industry: '半导体芯片', defaultPrice: 48.0 },
  { code: '002415', name: '海康威视', category: '股票', industry: '安防/电子', defaultPrice: 31.0 },
  { code: '002415.SZ', name: '海康威视', category: '股票', industry: '安防/电子', defaultPrice: 31.0 },
  { code: '002475', name: '立讯精密', category: '股票', industry: '消费电子/苹果链', defaultPrice: 38.0 },
  { code: '002475.SZ', name: '立讯精密', category: '股票', industry: '消费电子/苹果链', defaultPrice: 38.0 },
  { code: '600276', name: '恒瑞医药', category: '股票', industry: '创新药/医药生物', defaultPrice: 42.0 },
  { code: '600276.SH', name: '恒瑞医药', category: '股票', industry: '创新药/医药生物', defaultPrice: 42.0 },
  { code: '600900', name: '长江电力', category: '股票', industry: '清洁能源/水电', defaultPrice: 29.8 },
  { code: '600900.SH', name: '长江电力', category: '股票', industry: '清洁能源/水电', defaultPrice: 29.8 },
  { code: '601899', name: '紫金矿业', category: '股票', industry: '有色金属/黄金', defaultPrice: 16.5 },
  { code: '601899.SH', name: '紫金矿业', category: '股票', industry: '有色金属/黄金', defaultPrice: 16.5 },
  { code: '601088', name: '中国神华', category: '股票', industry: '煤炭/高股息', defaultPrice: 41.0 },
  { code: '601088.SH', name: '中国神华', category: '股票', industry: '煤炭/高股息', defaultPrice: 41.0 },

  // 指数与 ETF 基金
  { code: '510300', name: '沪深300ETF', category: '基金', industry: '大盘宽基', defaultPrice: 3.52 },
  { code: '510300.SH', name: '沪深300ETF', category: '基金', industry: '大盘宽基', defaultPrice: 3.52 },
  { code: '510500', name: '中证500ETF', category: '基金', industry: '中盘宽基', defaultPrice: 5.40 },
  { code: '510500.SH', name: '中证500ETF', category: '基金', industry: '中盘宽基', defaultPrice: 5.40 },
  { code: '159915', name: '创业板ETF', category: '基金', industry: '成长宽基', defaultPrice: 1.78 },
  { code: '159915.SZ', name: '创业板ETF', category: '基金', industry: '成长宽基', defaultPrice: 1.78 },
  { code: '588000', name: '科创50ETF', category: '基金', industry: '硬科技宽基', defaultPrice: 0.82 },
  { code: '588000.SH', name: '科创50ETF', category: '基金', industry: '硬科技宽基', defaultPrice: 0.82 },
  { code: '510050', name: '上证50ETF', category: '基金', industry: '超大盘宽基', defaultPrice: 2.45 },
  { code: '510050.SH', name: '上证50ETF', category: '基金', industry: '超大盘宽基', defaultPrice: 2.45 },
  { code: '512100', name: '中证1000ETF', category: '基金', industry: '小盘宽基', defaultPrice: 2.10 },
  { code: '512100.SH', name: '中证1000ETF', category: '基金', industry: '小盘宽基', defaultPrice: 2.10 },
  { code: '512000', name: '券商ETF', category: '基金', industry: '金融证券', defaultPrice: 0.88 },
  { code: '512000.SH', name: '券商ETF', category: '基金', industry: '金融证券', defaultPrice: 0.88 },
  { code: '512690', name: '酒ETF', category: '基金', industry: '主要消费', defaultPrice: 0.72 },
  { code: '512690.SH', name: '酒ETF', category: '基金', industry: '主要消费', defaultPrice: 0.72 },
  { code: '512760', name: '芯片ETF', category: '基金', industry: '半导体', defaultPrice: 0.95 },
  { code: '512760.SH', name: '芯片ETF', category: '基金', industry: '半导体', defaultPrice: 0.95 },
  { code: '513100', name: '纳指ETF', category: '基金', industry: '美股科技QDII', defaultPrice: 1.62 },
  { code: '513100.SH', name: '纳指ETF', category: '基金', industry: '美股科技QDII', defaultPrice: 1.62 },
  { code: '513050', name: '中概互联ETF', category: '基金', industry: '海外中国互联网', defaultPrice: 1.05 },
  { code: '513050.SH', name: '中概互联ETF', category: '基金', industry: '海外中国互联网', defaultPrice: 1.05 },
  { code: '518880', name: '黄金ETF', category: '基金', industry: '大宗商品/黄金', defaultPrice: 5.40 },
  { code: '518880.SH', name: '黄金ETF', category: '基金', industry: '大宗商品/黄金', defaultPrice: 5.40 },
  { code: '511010', name: '国债ETF', category: '债券', industry: '超短期国债', defaultPrice: 102.0 },
  { code: '511010.SH', name: '国债ETF', category: '债券', industry: '超短期国债', defaultPrice: 102.0 },

  // 港股 & 美股
  { code: '00700', name: '腾讯控股', category: '股票', industry: '互联网/游戏', defaultPrice: 380.0 },
  { code: '00700.HK', name: '腾讯控股', category: '股票', industry: '互联网/游戏', defaultPrice: 380.0 },
  { code: '09988', name: '阿里巴巴', category: '股票', industry: '电商/云计算', defaultPrice: 78.0 },
  { code: '09988.HK', name: '阿里巴巴', category: '股票', industry: '电商/云计算', defaultPrice: 78.0 },
  { code: '03690', name: '美团', category: '股票', industry: '本地生活', defaultPrice: 120.0 },
  { code: '03690.HK', name: '美团', category: '股票', industry: '本地生活', defaultPrice: 120.0 },
  { code: '01810', name: '小米集团', category: '股票', industry: '消费电子/汽车', defaultPrice: 17.5 },
  { code: '01810.HK', name: '小米集团', category: '股票', industry: '消费电子/汽车', defaultPrice: 17.5 },
  { code: 'AAPL', name: '苹果公司', category: '股票', industry: '美股科技', defaultPrice: 220.0 },
  { code: 'NVDA', name: '英伟达', category: '股票', industry: 'AI芯片/算力', defaultPrice: 115.0 },
  { code: 'TSLA', name: '特斯拉', category: '股票', industry: '电动车/AI', defaultPrice: 230.0 },
  { code: 'MSFT', name: '微软', category: '股票', industry: '云计算/软件', defaultPrice: 420.0 },
  { code: 'AMZN', name: '亚马逊', category: '股票', industry: '电商/云服务', defaultPrice: 180.0 },
  { code: 'GOOGL', name: '谷歌', category: '股票', industry: '搜索/人工智能', defaultPrice: 170.0 },
  { code: 'BTC', name: '比特币', category: '加密资产', industry: '加密货币', defaultPrice: 65000.0 }
];

/**
 * Normalizes a user input stock code string
 */
export function normalizeStockCode(code: string): string {
  return code.trim().toUpperCase();
}

/**
 * Searches or matches stock info by entered stock code or name.
 */
export function lookupStockByCode(inputCode: string): StockInfo | null {
  if (!inputCode) return null;
  const raw = normalizeStockCode(inputCode);
  if (!raw) return null;

  // 1. Direct match in database
  const directHit = STOCK_DATABASE.find(
    s => s.code.toUpperCase() === raw || s.code.toUpperCase().replace(/\.(SH|SZ|HK|US)$/, '') === raw.replace(/\.(SH|SZ|HK|US)$/, '')
  );

  if (directHit) {
    return directHit;
  }

  // 2. Direct match by stock name
  const nameHit = STOCK_DATABASE.find(s => s.name === inputCode.trim());
  if (nameHit) {
    return nameHit;
  }

  // 3. Pattern-based intelligent fallback matching for arbitrary 6-digit A-share/ETF codes
  const pureDigits = raw.replace(/\D/g, '');
  if (pureDigits.length === 6) {
    // 51xxxx / 15xxxx -> ETF Fund
    if (pureDigits.startsWith('51') || pureDigits.startsWith('15') || pureDigits.startsWith('56') || pureDigits.startsWith('58')) {
      const suffix = pureDigits.startsWith('15') ? '.SZ' : '.SH';
      return {
        code: `${pureDigits}${suffix}`,
        name: `指数ETF ${pureDigits}`,
        category: '基金',
        industry: '指数型基金',
        defaultPrice: 1.00
      };
    }
    // 60xxxx -> 沪市主板
    if (pureDigits.startsWith('60')) {
      return {
        code: `${pureDigits}.SH`,
        name: `沪市股票 ${pureDigits}`,
        category: '股票',
        industry: '沪市主板',
        defaultPrice: 10.00
      };
    }
    // 688xxx -> 科创板
    if (pureDigits.startsWith('688')) {
      return {
        code: `${pureDigits}.SH`,
        name: `科创板 ${pureDigits}`,
        category: '股票',
        industry: '高新技术/半导体',
        defaultPrice: 25.00
      };
    }
    // 00xxxx -> 深市主板
    if (pureDigits.startsWith('00')) {
      return {
        code: `${pureDigits}.SZ`,
        name: `深市股票 ${pureDigits}`,
        category: '股票',
        industry: '深市主板',
        defaultPrice: 12.00
      };
    }
    // 30xxxx -> 创业板
    if (pureDigits.startsWith('30')) {
      return {
        code: `${pureDigits}.SZ`,
        name: `创业板 ${pureDigits}`,
        category: '股票',
        industry: '创业板成长',
        defaultPrice: 15.00
      };
    }
  }

  // 4. Hong Kong 5-digit stocks (e.g. 00700, 09988)
  if (pureDigits.length === 5) {
    return {
      code: `${pureDigits}.HK`,
      name: `港股 ${pureDigits}`,
      category: '股票',
      industry: '港股通',
      defaultPrice: 50.00
    };
  }

  return null;
}

/**
 * Asynchronously searches stock info using AI server route /api/stock/search-ai
 */
export async function searchStockWithAI(inputCode: string): Promise<StockInfo | null> {
  if (!inputCode || !inputCode.trim()) return null;

  try {
    const response = await fetch('/api/stock/search-ai', {
      method: 'POST',
      headers: buildHithinkHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ code: inputCode.trim() })
    });

    if (!response.ok) {
      throw new Error('AI Search failed');
    }

    const data = await response.json();
    if (data && data.success && data.stock) {
      return {
        code: data.stock.code || inputCode,
        name: data.stock.name || inputCode,
        category: data.stock.category || '股票',
        industry: data.stock.industry || '金融/市场标的',
        defaultPrice: data.stock.defaultPrice || 10.0
      };
    }
  } catch (err) {
    console.error('searchStockWithAI error:', err);
  }

  // Fallback to local synchronous lookup if API fails
  return lookupStockByCode(inputCode);
}

/**
 * Filter suggestions for autocomplete dropdown
 */
export function searchStockSuggestions(query: string, limit = 8): StockInfo[] {
  if (!query || query.trim().length === 0) return [];
  const q = query.trim().toUpperCase();

  // Deduplicate by stock name
  const seenNames = new Set<string>();
  const results: StockInfo[] = [];

  for (const item of STOCK_DATABASE) {
    if (results.length >= limit) break;
    if (seenNames.has(item.name)) continue;

    const codeMatch = item.code.toUpperCase().includes(q);
    const nameMatch = item.name.includes(query.trim());

    if (codeMatch || nameMatch) {
      seenNames.add(item.name);
      results.push(item);
    }
  }

  return results;
}
