const http = require("http");
const express = require("express")();
const server = http.createServer(express);
const bodyParser = require("body-parser");
const rateLimit = require("express-rate-limit");
const pkg = require("./package.json");
const { app } = require("electron");
const networkConfig = require("./network-config");

process.env.APPDATA = app.getPath("appData");
process.env.APPNAME = pkg.name;
const PORT = process.env.PORT || networkConfig.server.port;
const HOST = networkConfig.server.getHost();

// Display network configuration
networkConfig.utils.displayConfig();

const limiter = rateLimit(networkConfig.security.rateLimit);

console.log("Server started");

express.use(bodyParser.json());
express.use(bodyParser.urlencoded({ extended: false }));
express.use(limiter);

express.all("/*", function (req, res, next) {
  // Dynamic CORS based on network mode
  const allowedOrigins = networkConfig.security.corsOrigins();
  const origin = req.headers.origin;

  if (
    allowedOrigins.includes("*") ||
    allowedOrigins.some((allowed) => {
      return allowed.replace(/\*/g, ".*").match(new RegExp(origin));
    })
  ) {
    res.header("Access-Control-Allow-Origin", origin || "*");
  }

  res.header("Access-Control-Allow-Methods", "GET,PUT,POST,DELETE,OPTIONS");
  res.header(
    "Access-Control-Allow-Headers",
    "Content-type,Accept,X-Access-Token,X-Key"
  );
  res.header("Access-Control-Allow-Credentials", "true");

  if (req.method == "OPTIONS") {
    res.status(200).end();
  } else {
    next();
  }
});

express.get("/", function (req, res) {
  const status = {
    message: "PharmaSpot Server Online",
    mode: networkConfig.currentMode,
    serverHost: HOST,
    clientHost: networkConfig.server.getClientHost(),
    port: PORT || server.address()?.port,
    timestamp: new Date().toISOString(),
  };
  res.json(status);
});

express.use("/api/inventory", require("./api/inventory"));
express.use("/api/customers", require("./api/customers"));
express.use("/api/categories", require("./api/categories"));
express.use("/api/settings", require("./api/settings"));
express.use("/api/users", require("./api/users"));
express.use("/api", require("./api/transactions"));

// Function to try starting server on different ports
function startServer(portToTry = PORT, portIndex = 0) {
  const fallbackPorts = networkConfig.server.fallbackPorts || [
    8080, 8081, 3001, 3002, 5000, 8000, 9000,
  ];

  server
    .listen(portToTry, HOST, () => {
      const actualPort = server.address().port;
      process.env.PORT = actualPort;

      console.log(`\n🚀 PharmaSpot Server Started Successfully!`);
      console.log(`📡 Mode: ${networkConfig.currentMode}`);
      console.log(`🏠 Server Host: ${HOST}`);
      console.log(
        `🔗 Client Access: ${networkConfig.server.getClientHost()}:${actualPort}`
      );
      console.log(
        `🌐 Server URL: http://${networkConfig.server.getClientHost()}:${actualPort}`
      );

      if (networkConfig.utils.isNetworkAccessible()) {
        console.log(`\n✅ Network Access Enabled!`);
        console.log(`📋 Other computers can access PharmaSpot at:`);
        console.log(
          `   http://${networkConfig.server.getClientHost()}:${actualPort}`
        );
      } else {
        console.log(`\n🔒 Running in Standalone Mode`);
        console.log(`💡 To enable network access, set PHARMASPOT_MODE=network`);
      }
      console.log(`\n=======================================\n`);
    })
    .on("error", (err) => {
      if (err.code === "EACCES") {
        console.log(`\n❌ Permission denied for port ${portToTry}`);
        console.log(
          `💡 Port ${portToTry} requires administrator privileges or is restricted`
        );

        if (portIndex < fallbackPorts.length) {
          const nextPort = fallbackPorts[portIndex];
          console.log(`🔄 Trying alternative port ${nextPort}...`);
          startServer(nextPort, portIndex + 1);
        } else {
          console.log(`\n🆘 All fallback ports failed. Solutions:`);
          console.log(`   1. Run as Administrator`);
          console.log(`   2. Set custom port: set PHARMASPOT_PORT=8080`);
          console.log(`   3. Check if ports are blocked by firewall`);
          console.log(
            `   4. Try standalone mode: set PHARMASPOT_MODE=standalone`
          );
          process.exit(1);
        }
      } else if (err.code === "EADDRINUSE") {
        console.log(`\n⚠️  Port ${portToTry} is already in use`);

        if (portIndex < fallbackPorts.length) {
          const nextPort = fallbackPorts[portIndex];
          console.log(`🔄 Trying alternative port ${nextPort}...`);
          startServer(nextPort, portIndex + 1);
        } else {
          console.log(`\n🆘 All ports are in use. Solutions:`);
          console.log(`   1. Close other applications using these ports`);
          console.log(`   2. Set custom port: set PHARMASPOT_PORT=9999`);
          console.log(`   3. Restart your computer to free up ports`);
          process.exit(1);
        }
      } else {
        console.error(`\n💥 Server failed to start:`, err.message);
        console.log(`\n🔧 Troubleshooting:`);
        console.log(`   1. Check if another PharmaSpot instance is running`);
        console.log(`   2. Verify network configuration`);
        console.log(`   3. Try running as Administrator`);
        console.log(`   4. Check Windows Firewall settings`);
        process.exit(1);
      }
    });
}

// Start the server with error handling
startServer();
