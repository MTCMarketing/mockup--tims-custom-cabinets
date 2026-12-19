/* Says that somebody opened this mockup. No address is sent from here; the visitors server
   reads it from the connection and drops anyone on its blacklist. */
(function () {
    try {
      fetch("https://logs.mockup.wiki/visitors/visit", {
        method: 'POST',
        keepalive: true,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          site: "tims-custom-cabinets",
          path: location.pathname,
          referrer: document.referrer
        })
      }).catch(function () {});
    } catch (e) {}
  })();
