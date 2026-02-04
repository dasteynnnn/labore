// scheduler.js
const cron = require('node-cron');
const { exec } = require('child_process');

function timestamp() {
    return new Date().toISOString(); // 2026-02-03T12:00:00.000Z
}

cron.schedule('* * * * *', () => {
    const ts = timestamp();

    console.log(`[${ts}] Running Jest tests minutely...`);

    exec('npm test', (error, stdout, stderr) => {
        if (error) {
            console.error(`[${ts}] Jest Error: ${error.message}`);
            return;
        }

        if (stderr) {
            console.error(`[${ts}] Jest Stderr:\n${stderr}`);
        }

        console.log(`[${ts}] Jest Stdout:\n${stdout}`);
    });
}, {
    scheduled: true,
    timezone: 'Asia/Manila'
});

console.log('Minutely Jest scheduler started.');
