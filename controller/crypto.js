const { getCryptoData: fetchCryptoData , getHistoricalData: fetchHistoricalData } = require('../services/coinmarketcap');

const getCryptoData = async (req, res) => {
  try {
    const symbols = req.query.symbols || 'BTC,ETH';
    const data = await fetchCryptoData(symbols);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener datos' });
  }
};

const getHistoricalData = async (req, res) => {
  try {
    const { coinId } = req.params;
    const { timeStart, timeEnd } = req.query;
    const data = await fetchHistoricalData(coinId, timeStart, timeEnd);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener históricos' });
  }
};

module.exports = { getCryptoData, getHistoricalData };