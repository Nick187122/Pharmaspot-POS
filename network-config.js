/*
 * Network Configuration for PharmaSpot
 * This file manages network deployment settings for multi-system access
 */

const os = require("os");

// Get local IP address
function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const devName in interfaces) {
    const iface = interfaces[devName];
    for (let i = 0; i < iface.length; i++) {
      const alias = iface[i];
      if (
        alias.family === "IPv4" &&
        alias.address !== "127.0.0.1" &&
        !alias.internal
      ) {
        return alias.address;
      }
    }
  }
  return "127.0.0.1"; // fallback to localhost
}

const networkConfig = {
  // Network deployment modes
  modes: {
    STANDALONE: "standalone", // Single computer mode
    NETWORK: "network", // Local network mode
    VPN: "vpn", // VPN-accessible mode
  },

  // Current deployment mode (can be changed)
  currentMode: process.env.PHARMASPOT_MODE || "standalone",

  // Server configuration
  server: {
    // Default port (using higher port to avoid permission issues)
    port: process.env.PHARMASPOT_PORT || 8080,

    // Alternative ports to try if main port fails
    fallbackPorts: [8080, 8081, 3001, 3002, 5000, 8000, 9000],

    // Host binding based on mode
    getHost: function () {
      switch (networkConfig.currentMode) {
        case networkConfig.modes.STANDALONE:
          return "localhost";
        case networkConfig.modes.NETWORK:
        case networkConfig.modes.VPN:
          return "0.0.0.0"; // Bind to all interfaces
        default:
          return "localhost";
      }
    },

    // Get the IP address clients should connect to
    getClientHost: function () {
      switch (networkConfig.currentMode) {
        case networkConfig.modes.STANDALONE:
          return "localhost";
        case networkConfig.modes.NETWORK:
          return getLocalIP();
        case networkConfig.modes.VPN:
          // For VPN mode, you'll need to set this manually to your VPN server IP
          return process.env.PHARMASPOT_VPN_IP || getLocalIP();
        default:
          return "localhost";
      }
    },
  },

  // Network security settings
  security: {
    // Allow CORS for network access
    corsOrigins: function () {
      switch (networkConfig.currentMode) {
        case networkConfig.modes.STANDALONE:
          return ["http://localhost:*"];
        case networkConfig.modes.NETWORK:
        case networkConfig.modes.VPN:
          return ["*"]; // Allow all origins in network mode (adjust as needed)
        default:
          return ["http://localhost:*"];
      }
    },

    // Rate limiting settings
    rateLimit: {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 200, // Default for network mode, will be adjusted later
    },
  },

  // Database settings for network deployment
  database: {
    // Shared database path for network access
    getPath: function () {
      if (networkConfig.currentMode !== networkConfig.modes.STANDALONE) {
        // For network mode, use a shared location
        return (
          process.env.PHARMASPOT_DB_PATH ||
          require("path").join(process.cwd(), "shared-data")
        );
      } else {
        // Standalone mode uses default location
        return require("path").join(
          require("electron").app.getPath("appData"),
          require("./package.json").name
        );
      }
    },
  },

  // Helper functions
  utils: {
    // Display current configuration
    displayConfig: function () {
      console.log("\n=== PharmaSpot Network Configuration ===");
      console.log("Mode:", networkConfig.currentMode);
      console.log("Server Host:", networkConfig.server.getHost());
      console.log("Client Host:", networkConfig.server.getClientHost());
      console.log("Port:", networkConfig.server.port);
      console.log("Local IP:", getLocalIP());
      console.log("=======================================\n");
    },

    // Validate network connectivity
    isNetworkAccessible: function () {
      return networkConfig.currentMode !== networkConfig.modes.STANDALONE;
    },
  },
};

// Adjust rate limiting based on mode
if (networkConfig.currentMode === networkConfig.modes.STANDALONE) {
  networkConfig.security.rateLimit.max = 100;
} else {
  networkConfig.security.rateLimit.max = 200;
}

module.exports = networkConfig;
