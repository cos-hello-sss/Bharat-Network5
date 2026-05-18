import React, { useEffect, useRef, memo } from 'react';

function TradingViewWidget() {
  const container = useRef();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-events.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = `{
      "colorTheme": "dark",
      "isTransparent": true,
      "locale": "en",
      "countryFilter": "us,cn,de,gb,jp,in",
      "importanceFilter": "-1,0,1",
      "width": "100%",
      "height": "100%"
    }`;
    if (container.current) container.current.appendChild(script);
  }, []);

  return (
    <div className="tradingview-widget-container h-full" ref={container}>
      <div className="tradingview-widget-container__widget h-full"></div>
      <div className="tradingview-widget-copyright text-center py-1">
        <a href="https://www.tradingview.com/economic-calendar/" rel="noopener nofollow" target="_blank"
          className="text-saffron-400 hover:text-saffron-300 text-xs">Economic Calendar</a>
        <span className="text-ink-600 text-xs"> by TradingView</span>
      </div>
    </div>
  );
}

export default memo(TradingViewWidget);
