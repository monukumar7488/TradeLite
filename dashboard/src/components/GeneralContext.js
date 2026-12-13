import React, { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";
import BuyActionWindow from "./BuyActionWindow";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";
const POLL_INTERVAL_MS = 2500;

const GeneralContext = React.createContext({
  openBuyWindow: (uid, price) => {},
  openSellWindow: (uid, price) => {},
  closeBuyWindow: () => {},
  ordersVersion: 0,
  notifyOrderPlaced: (message) => {},
  prices: [],
  pricesMap: {},
  pricesLoading: true,
  pricesError: "",
});

export const GeneralContextProvider = (props) => {
  const [orderWindow, setOrderWindow] = useState({
    isOpen: false,
    uid: "",
    mode: "BUY",
    price: 0,
  });
  const [ordersVersion, setOrdersVersion] = useState(0);
  const [toast, setToast] = useState("");
  const [prices, setPrices] = useState([]);
  const [pricesLoading, setPricesLoading] = useState(true);
  const [pricesError, setPricesError] = useState("");

  // Poll simulated live stock prices once at the dashboard shell level
  useEffect(() => {
    let isMounted = true;

    const fetchPrices = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/prices`, {
          withCredentials: true,
        });
        if (!isMounted) return;
        const livePrices = Array.isArray(data?.prices) ? data.prices : [];
        setPrices(livePrices);
        setPricesError("");
        setPricesLoading(false);
      } catch (err) {
        if (!isMounted) return;
        setPricesError("Unable to load live prices.");
        setPricesLoading(false);
      }
    };

    fetchPrices();
    const timer = setInterval(fetchPrices, POLL_INTERVAL_MS);

    return () => {
      isMounted = false;
      clearInterval(timer);
    };
  }, []);

  const pricesMap = useMemo(() => {
    const map = {};
    prices.forEach((stock) => {
      map[stock.name] = stock;
    });
    return map;
  }, [prices]);

  const handleOpenBuyWindow = useCallback((uid, price = 0) => {
    setOrderWindow({ isOpen: true, uid, mode: "BUY", price });
  }, []);

  const handleOpenSellWindow = useCallback((uid, price = 0) => {
    setOrderWindow({ isOpen: true, uid, mode: "SELL", price });
  }, []);

  const handleCloseBuyWindow = useCallback(() => {
    setOrderWindow((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleOrderPlaced = useCallback((message) => {
    setOrdersVersion((v) => v + 1);
    setToast(message);
    setTimeout(() => {
      setToast((current) => (current === message ? "" : current));
    }, 3500);
  }, []);

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        openSellWindow: handleOpenSellWindow,
        closeBuyWindow: handleCloseBuyWindow,
        ordersVersion,
        notifyOrderPlaced: handleOrderPlaced,
        prices,
        pricesMap,
        pricesLoading,
        pricesError,
      }}
    >
      {props.children}
      {orderWindow.isOpen && (
        <BuyActionWindow
          uid={orderWindow.uid}
          initialMode={orderWindow.mode}
          initialPrice={orderWindow.price}
        />
      )}
      {toast && (
        <div className="tl-toast" role="status" aria-live="polite">
          <span>{toast}</span>
        </div>
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
