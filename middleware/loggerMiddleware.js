const fs = require('fs');
const path = require('path');
const logPath = path.join(__dirname, '../logs/access.log');
const writeStream = fs.createWriteStream(logPath, { flags: 'a' });

exports.requestLogger = (req, res, next) => {
  const log = `${new Date().toISOString()} - ${req.method} ${req.originalUrl}\n`;
  writeStream.write(log);
  next();
};