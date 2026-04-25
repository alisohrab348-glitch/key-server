const http = require("http");

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

  if (req.url.startsWith("/verify")) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const key = url.searchParams.get("key");

    if (key === "VIP123") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        status: "SUCCESS",
        timeLeft: "24h",
        used: 1,
        max: 1
      }));
    } else {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "INVALID" }));
    }
    return;
  }

  res.writeHead(200);
  res.end("OK");
});

server.listen(port, "0.0.0.0", () => {
  console.log("Server running...");
});
