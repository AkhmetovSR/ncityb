const fs = require('fs').promises;
const path = require('path');
const config = require('./config');

async function downloadPages() {
    await fs.mkdir(config.PAGES_DIR, { recursive: true });

    console.log('📥 Скачиваю страницы...\n');

    for (let page = 1; page <= config.MAX_PAGES; page++) {
        const url = `${config.BASE_URL}${config.VACANCY_PATH}?${config.BASE_PARAMS}&page=${page}`;
        const filepath = path.join(config.PAGES_DIR, `page_${page}_raw.html`);

        try {
            const response = await fetch(url, {
                headers: {
                    'User-Agent': config.USER_AGENT
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const buffer = await response.arrayBuffer();
            await fs.writeFile(filepath, Buffer.from(buffer));
            console.log(`   ✅ page_${page}_raw.html (${Math.round(buffer.byteLength / 1024)} KB)`);

        } catch (error) {
            console.log(`   ❌ Ошибка: ${error.message}`);
        }

        await new Promise(resolve => setTimeout(resolve, config.REQUEST_DELAY_MS));
    }

    console.log('\n✅ Готово! Файлы в папке:', config.PAGES_DIR);
}

downloadPages().catch(console.error);