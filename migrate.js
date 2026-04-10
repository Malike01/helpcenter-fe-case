const fs = require('fs');

const data = JSON.parse(fs.readFileSync('./src/mock/helpCenterData.json', 'utf8'));

for (const category of data.categories) {
  for (const article of category.articles) {
    const details = data.articleDetails[article.slug];
    if (details && details.stats) {
      article.stats = details.stats;
      article.icon = category.icon;
      
      article.stats.icon = category.icon;
      delete details.stats;
    }
  }
}

fs.writeFileSync('./src/mock/helpCenterData.json', JSON.stringify(data, null, 2));
