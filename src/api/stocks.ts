import axios from "axios";

const API_KEY = import.meta.env.VITE_ALPHA_VANTAGE_KEY;
const BASE_URL = "https://www.alphavantage.co/query";

export const fetchStockQuote = async (symbol: string) => {
  try {
    const res = await axios.get(BASE_URL, {
      params: {
        function: "GLOBAL_QUOTE",
        symbol,
        apikey: API_KEY,
      },
    });

    return res.data["Global Quote"];
  } catch (error) {
    console.error("Error fetching stock:", error);
    return null;
  }
};
