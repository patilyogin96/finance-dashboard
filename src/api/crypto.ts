import axios from "axios";

export const fetchTopCrypto = async () => {
  try {
    const res = await axios.get(
      "https://api.coingecko.com/api/v3/coins/markets",
      {
        params: {
          vs_currency: "inr",
          order: "market_cap_desc",
          per_page: 20,
          page: 1,
          sparkline: true,
        },
      }
    );
    return res.data;
  } catch (error) {
    console.error("Crypto API error:", error);
    return [];
  }
};
