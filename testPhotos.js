const fs = require('fs');
const https = require('https');

const content = fs.readFileSync('constants/catalog.ts', 'utf8');
const urls = [...content.matchAll(/https:\/\/images\.unsplash\.com\/[^\"]+/g)].map(m => m[0]);

async function check() {
  for (let url of urls) {
    await new Promise(r => {
      https.get(url, (res) => {
        if (res.statusCode !== 200) {
          console.log(url, res.statusCode);
        }
        res.resume();
        r();
      }).on('error', () => {
        console.log(url, 'error');
        r();
      });
    });
  }
  console.log('done checking URLS');
}

check();
