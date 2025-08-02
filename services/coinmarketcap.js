const axios = require('axios');
require('dotenv').config();

const CMC_API_KEY = process.env.CMC_API_KEY;
const CMC_BASE_URL = 'https://pro-api.coinmarketcap.com';

const getCryptoData = async (symbols) => {
  try {
    const response = await axios.get(`${CMC_BASE_URL}/v1/cryptocurrency/quotes/latest`, {
      headers: { 'X-CMC_PRO_API_KEY': CMC_API_KEY },
      params: { symbol: symbols }
    });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching CMC data:', error);
    throw error;
  }
};

const getHistoricalData = async (coinId, timeStart, timeEnd) => {
  try {
    const response = await axios.get(`${CMC_BASE_URL}/v1/cryptocurrency/quotes/historical`, {
      headers: { 'X-CMC_PRO_API_KEY': CMC_API_KEY },
      params: { id: coinId, time_start: timeStart, time_end: timeEnd }
    });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching historical data:', error);
    throw error;
  }
};

module.exports = { getCryptoData, getHistoricalData };