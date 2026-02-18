import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'https://prep-in.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${BASE_URL}/study`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/practice`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/mock`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  const localDbPath = path.join(process.cwd(), 'public/local_db');

  if (fs.existsSync(localDbPath)) {
    const languages = fs.readdirSync(localDbPath);

    languages.forEach((lang) => {
      const langPath = path.join(localDbPath, lang);
      if (!fs.statSync(langPath).isDirectory()) return;

      // Study Materials
      const studyIndexPath = path.join(langPath, 'study_material/index.json');
      if (fs.existsSync(studyIndexPath)) {
        try {
          const studyIndex = JSON.parse(fs.readFileSync(studyIndexPath, 'utf8'));
          sitemapEntries.push({
            url: `${BASE_URL}/study/${lang}`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.7,
          });

          studyIndex.categories.forEach((cat: any) => {
            cat.topics.forEach((topic: any) => {
              sitemapEntries.push({
                url: `${BASE_URL}/study/${lang}/${topic.id}`,
                lastModified: new Date(),
                changeFrequency: 'monthly',
                priority: 0.6,
              });
            });
          });
        } catch (e) {
          console.error(`Error parsing study index for ${lang}:`, e);
        }
      }

      // Practice Questions
      const practiceIndexPath = path.join(langPath, 'practice/index.json');
      if (fs.existsSync(practiceIndexPath)) {
        try {
          const practiceIndex = JSON.parse(fs.readFileSync(practiceIndexPath, 'utf8'));
          sitemapEntries.push({
            url: `${BASE_URL}/practice/${lang}`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.7,
          });

          practiceIndex.practice_sets.forEach((set: any) => {
            const setPath = path.join(langPath, `practice/${set.file}`);
            if (fs.existsSync(setPath)) {
              const setData = JSON.parse(fs.readFileSync(setPath, 'utf8'));
              setData.forEach((q: any) => {
                sitemapEntries.push({
                  url: `${BASE_URL}/practice/${lang}/${q.id}`,
                  lastModified: new Date(),
                  changeFrequency: 'monthly',
                  priority: 0.6,
                });
              });
            }
          });
        } catch (e) {
          console.error(`Error parsing practice index for ${lang}:`, e);
        }
      }
    });
  }

  return sitemapEntries;
}
