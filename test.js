const dns = require("dns");

dns.resolveSrv("_mongodb._tcp.pulsegpt.m7swbei.mongodb.net", (err, addresses) => {
  if (err) {
    console.error("DNS error:", err);
  } else {
    console.log("DNS works:", addresses);
  }
});