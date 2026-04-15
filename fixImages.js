const fs = require('fs');
const https = require('https');

async function getWikiImage(title) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=pageimages&format=json&pithumbsize=400`;
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'SmartCartBot/1.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          const pages = parsed.query.pages;
          const pageId = Object.keys(pages)[0];
          if (pageId !== "-1" && pages[pageId].thumbnail) {
            resolve(pages[pageId].thumbnail.source);
          } else {
            resolve(null);
          }
        } catch(e) { resolve(null); }
      });
    }).on('error', () => resolve(null));
  });
}

async function fixCatalog() {
  let content = fs.readFileSync('constants/catalog.ts', 'utf8');
  const items = [...content.matchAll(/name: "([^"]+)", category: "([^"]+)", unit: "([^"]+)", image: "([^"]+)"/g)];
  
  for (const match of items) {
    const [fullMatch, name, category, unit, image] = match;
    
    // Check if image works
    const isWorking = await new Promise(r => {
      if (!image.includes('unsplash.com')) return r(true);
      https.get(image, res => {
        res.resume();
        r(res.statusCode === 200);
      }).on('error', () => r(false));
    });

    if (!isWorking || name === 'Paneer' || name === 'Brinjal' || name === 'Bitter Gourd') { // Irrelevant ones too
      console.log(`Fixing image for: ${name}`);
      let searchTitle = name;
      if (name === "Brinjal") searchTitle = "Eggplant";
      if (name === "Bitter Gourd") searchTitle = "Momordica charantia";
      if (name === "Bottle Gourd") searchTitle = "Calabash";
      if (name === "Capsicum") searchTitle = "Bell pepper";
      if (name === "Lady Finger") searchTitle = "Okra";
      if (name === "Drumstick") searchTitle = "Moringa oleifera";
      if (name === "Toor Dal") searchTitle = "Pigeon pea";
      if (name === "Urad Dal") searchTitle = "Vigna mungo";
      if (name === "Moong Dal") searchTitle = "Mung bean";
      if (name === "Rava") searchTitle = "Semolina";
      if (name === "Poha") searchTitle = "Flattened rice";
      if (name === "Maida") searchTitle = "Maida flour";
      if (name === "Rajma") searchTitle = "Kidney bean";
      if (name === "Coriander Powder") searchTitle = "Coriander";
      
      let newImage = await getWikiImage(searchTitle);
      if (!newImage) { // fallback query
         newImage = await getWikiImage(name.split(' ')[0]);
      }
      
      if (newImage) {
        const replaceString = fullMatch.replace(image, newImage);
        content = content.replace(fullMatch, replaceString);
        console.log(`Replaced ${name} -> ${newImage}`);
      } else {
        console.log(`Could not find image for ${name}`);
      }
    }
  }

  fs.writeFileSync('constants/catalog.ts', content);
  console.log('Update complete');
}

fixCatalog();
