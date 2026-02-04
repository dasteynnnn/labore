const { createLogger, format, transports } = require('winston');
const winston = require('winston');

winston.addColors({
    info: 'green',
    error: 'red'
});

const consoleFormat = format.combine(
    format.colorize({ level: true }),
    format.timestamp(), // ISO 8601
    format.printf(({ timestamp, level, message, meta }) => {
        let metaOutput = '';

        if (typeof meta === 'string') {
            metaOutput = ` ${meta}`;
        } else if (meta && typeof meta === 'object') {
            metaOutput = ` ${JSON.stringify(meta)}`;
        }

        return `[${level}] ${timestamp}: ${message}${metaOutput}`;
    })
);

const winstonLogger = createLogger({
    level: 'info',
    transports: [
        new transports.Console({ format: consoleFormat })
    ]
});

/**
 * logger(level, message, meta)
 */
const logger = (level, message, meta) => {
    // Error handling
    if (meta instanceof Error) {
        return winstonLogger.log({
            level,
            message,
            meta: {
                error: meta.message,
                stack: meta.stack
            }
        });
    }

    // String or Object
    winstonLogger.log({
        level,
        message,
        meta
    });
};

module.exports = logger;
