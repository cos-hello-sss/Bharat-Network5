import React, { memo } from 'react';

function TradingViewWidget() {
  const src = "https://s3.tradingview.com/external-embedding/embed-widget-events.html?" +
    new URLSearchParams({
      colorTheme: "dark",
      isTransparent: "true",
      locale: "en",
      countryFilter: "us,cn,de,gb,jp,in",
      importanceFilter: "-1,0,1",
      width: "100%",
      height: "100%",
    }).toString();

  return (
    <div className="flex flex-col h-full w-full">
      <iframe
        src={src}
        title="Economic Calendar"
        className="flex-1 w-full border-0 min-h-0"
        allowTransparency="true"
        scrolling="yes"
        allowFullScreen
      />
      <div className="text-center py-1 border-t border-ink-800">
        <a href="https://www.tradingview.com/economic-calendar/"
          rel="noopener nofollow" target="_blank"
          className="text-saffron-400 hover:text-saffron-300 text-xs">
          Economic Calendar
        </a>
        <span className="text-ink-600 text-xs"> by TradingView</span>
      </div>
    </div>
  );
}

export default memo(TradingViewWidget);
