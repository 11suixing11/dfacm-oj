/* eslint-disable @typescript-eslint/no-require-imports -- Hydro loads this CommonJS entry directly. */
const { readFileSync, readdirSync } = require('node:fs');
const { join } = require('node:path');
const { Handler } = require('hydrooj');

exports.apply = function apply(ctx) {
    class WellbeingPage extends Handler {
        noCheckPermView = true;
        async get() {
            this.response.addHeader('Cache-Control', 'no-store');
            this.response.body = { page_name: 'dfacm_wellbeing' };
            this.response.template = 'dfacm_wellbeing.html';
        }
    }
    ctx.Route('dfacm_wellbeing', '/wellbeing', WellbeingPage);
    const assets = readdirSync(join(__dirname, 'public')).filter((file) => /^[a-zA-Z0-9_-]+\.(js|css)$/.test(file));
    for (const [index, file] of assets.entries()) {
        const body = readFileSync(join(__dirname, 'public', file), 'utf8');
        class WellbeingAsset extends Handler {
            noCheckPermView = true;
            async get() {
                this.response.type = file.endsWith('.css') ? 'text/css; charset=utf-8' : 'application/javascript; charset=utf-8';
                this.response.addHeader('Cache-Control', file === 'station.js' || file === 'station.css' ? 'no-cache' : 'public, max-age=31536000, immutable');
                this.response.addHeader('X-Content-Type-Options', 'nosniff');
                this.response.body = body;
            }
        }
        ctx.Route(`dfacm_wellbeing_asset_${index}`, `/wellbeing/assets/${file}`, WellbeingAsset);
    }
    ctx.injectUI('Nav', 'dfacm_wellbeing', { prefix: 'wellbeing', before: 'ranking' });
    ctx.i18n.load('zh', { dfacm_wellbeing: '选手休息站' });
    ctx.i18n.load('en', { dfacm_wellbeing: 'Player Break Room' });
};
