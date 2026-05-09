const JobParser = require('./src');

async function main() {
    // const parser = new JobParser('online');
    const parser = new JobParser('local');
    await parser.parseJobs();
}

main().catch(console.error);