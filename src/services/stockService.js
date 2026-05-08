const API_KEY = process.env.REACT_APP_API_KEY;

// Cache sederhana
const cache = {};

export const fetchStockData = async (symbol = "AAPL") => {
    try {
        // Memeriksa cache
        if (cache[symbol]) {
            console.log("Mengambil data dari cache:", symbol);
            return cache[symbol];
        }

        const response = await fetch(
            `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${API_KEY}`
        );

        const result = await response.json();

        console.log("RAW API:", result);

        // API LIMIT
        if (result["Note"] || result["Information"]) {
      console.warn("API sudah limit");

      // Fallback ke cache kalau ada
      if (cache[symbol]) {
        return cache[symbol];
      }

      return null;
    }

        // Error lain
        if (result["Error Message"]) {
            console.error("Symbol tidak valid");
            return null;
        }

        const timeSeries = result["Time Series (Daily)"];

        if (!timeSeries) {
            console.error("Data tidak ditemukan");
            return null;
        }

        const dates = Object.keys(timeSeries);

        const today = dates[0];
        const yesterday = dates[1];

        const todayData = timeSeries[today];
        const yesterdayData = timeSeries[yesterday];

        const closeToday = parseFloat(todayData["4. close"]);
        const closeYesterday = parseFloat(yesterdayData["4. close"]);

        const change = closeToday - closeYesterday;
        const percent = (change / closeYesterday) * 100;

        const finalData = {
            symbol,
            open: todayData["1. open"],
            high: todayData["2. high"],
            low: todayData["3. low"],
            close: todayData["4. close"],
            prev: yesterdayData["4. close"],
            volume: todayData["5. volume"],
            change: change.toFixed(2),
            percent: percent.toFixed(2),
        };

        // Menyimpan ke cache
        cache[symbol] = finalData;

        return finalData;

    } catch (error) {
        console.error("Error fetch stock:", error);
        return null;
    }
};