const { TestEnvironment } = require("jest-environment-node");

class MongoCompatibleNodeEnvironment extends TestEnvironment {
  async setup() {
    await super.setup();
    // Đồng bộ Uint8Array giữa host realm và Jest VM để bson/mongodb driver hoạt động đúng
    this.global.Uint8Array = Uint8Array;
    this.global.ArrayBuffer = ArrayBuffer;
  }
}

module.exports = MongoCompatibleNodeEnvironment;

