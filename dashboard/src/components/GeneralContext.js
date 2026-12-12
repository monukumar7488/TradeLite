import React, { useState, useCallback } from "react";
import BuyActionWindow from "./BuyActionWindow";

const GeneralContext = React.createContext({
  openBuyWindow: (uid, price) => {},
  openSellWindow: (uid, price) => {},
  closeBuyWindow: () => {},
  ordersVersion: 0,
  notifyOrderPlaced: (message) => {},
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
