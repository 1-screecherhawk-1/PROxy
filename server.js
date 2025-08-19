// Simple wrapper for cors-anywhere
const cors_proxy = require("cors-anywhere");

const host = "0.0.0.0";
const port = process.env.PORT || 8080;

cors_proxy.createServer({
  originWhitelist: [], // Allow all origins
  requireHeader: [],   // Don’t require special headers
  removeHeaders: ["cookie", "cookie2"]
}).listen(port, host, () => {
  console.log("CORS Anywhere proxy running on port " + port);
});
