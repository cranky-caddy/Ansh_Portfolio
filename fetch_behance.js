const https = require('https');

https.get('https://www.behance.net/gallery/182880609/Power-Brand-Logo-Introduction', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    // Behance embeds project data in a JSON script block or directly in meta tags.
    // Let's extract any mir-s3-cdn-cf.behance.net/project_modules/1400 urls
    const regex = /https:\/\/mir-s3-cdn-cf\.behance\.net\/project_modules\/(1400|1400_webp|max_1200)\/[^"'\\\s]+/g;
    const matches = data.match(regex);
    if (matches) {
      const unique = Array.from(new Set(matches));
      console.log(unique.join('\n'));
    } else {
      console.log('No images found.');
    }
  });
}).on('error', (e) => {
  console.error(e);
});
