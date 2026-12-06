const mongoose = require("mongoose");
const dns = require("dns");

const connectDB = async () => {
  try {
    if (process.env.DNS_SERVERS) {
      const servers = process.env.DNS_SERVERS.split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (servers.length > 0) {
        dns.setServers(servers);
      }
    }

    const connection = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
