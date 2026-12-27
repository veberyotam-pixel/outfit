// Cities for the weather: id, Hebrew, English, latitude, longitude.
const rows = [
  ['telaviv', 'תל אביב', 'Tel Aviv', 32.08, 34.78],
  ['jerusalem', 'ירושלים', 'Jerusalem', 31.78, 35.22],
  ['haifa', 'חיפה', 'Haifa', 32.79, 34.99],
  ['beersheva', 'באר שבע', 'Beer Sheva', 31.25, 34.79],
  ['afula', 'עפולה', 'Afula', 32.61, 35.29],
  ['akko', 'עכו', 'Acre', 32.93, 35.08],
  ['arad', 'ערד', 'Arad', 31.26, 35.21],
  ['ariel', 'אריאל', 'Ariel', 32.1, 35.17],
  ['ashdod', 'אשדוד', 'Ashdod', 31.8, 34.65],
  ['ashkelon', 'אשקלון', 'Ashkelon', 31.67, 34.57],
  ['batyam', 'בת ים', 'Bat Yam', 32.02, 34.75],
  ['beitshean', 'בית שאן', 'Beit Shean', 32.5, 35.5],
  ['beitshemesh', 'בית שמש', 'Beit Shemesh', 31.75, 34.99],
  ['bneibrak', 'בני ברק', 'Bnei Brak', 32.08, 34.83],
  ['dimona', 'דימונה', 'Dimona', 31.07, 35.03],
  ['eilat', 'אילת', 'Eilat', 29.56, 34.95],
  ['givatayim', 'גבעתיים', 'Givatayim', 32.07, 34.81],
  ['hadera', 'חדרה', 'Hadera', 32.43, 34.92],
  ['herzliya', 'הרצליה', 'Herzliya', 32.16, 34.84],
  ['hodhasharon', 'הוד השרון', 'Hod HaSharon', 32.15, 34.89],
  ['holon', 'חולון', 'Holon', 32.01, 34.78],
  ['karmiel', 'כרמיאל', 'Karmiel', 32.92, 35.3],
  ['kfarsaba', 'כפר סבא', 'Kfar Saba', 32.18, 34.91],
  ['kiryatata', 'קריית אתא', 'Kiryat Ata', 32.81, 35.11],
  ['kiryatbialik', 'קריית ביאליק', 'Kiryat Bialik', 32.83, 35.09],
  ['kiryatgat', 'קריית גת', 'Kiryat Gat', 31.61, 34.76],
  ['kiryatmotzkin', 'קריית מוצקין', 'Kiryat Motzkin', 32.84, 35.08],
  ['kiryatono', 'קריית אונו', 'Kiryat Ono', 32.06, 34.86],
  ['kiryatshmona', 'קריית שמונה', 'Kiryat Shmona', 33.21, 35.57],
  ['kiryatyam', 'קריית ים', 'Kiryat Yam', 32.85, 35.07],
  ['lod', 'לוד', 'Lod', 31.95, 34.89],
  ['maaleadumim', 'מעלה אדומים', 'Maale Adumim', 31.78, 35.3],
  ['migdalhaemek', 'מגדל העמק', 'Migdal HaEmek', 32.68, 35.24],
  ['mitzperamon', 'מצפה רמון', 'Mitzpe Ramon', 30.61, 34.8],
  ['modiin', 'מודיעין', 'Modiin', 31.9, 35.01],
  ['nahariya', 'נהריה', 'Nahariya', 33.01, 35.09],
  ['nazareth', 'נצרת', 'Nazareth', 32.7, 35.3],
  ['nesziona', 'נס ציונה', 'Nes Ziona', 31.93, 34.8],
  ['netanya', 'נתניה', 'Netanya', 32.33, 34.86],
  ['netivot', 'נתיבות', 'Netivot', 31.42, 34.59],
  ['nofhagalil', 'נוף הגליל', 'Nof HaGalil', 32.71, 35.32],
  ['ofakim', 'אופקים', 'Ofakim', 31.31, 34.62],
  ['oryehuda', 'אור יהודה', 'Or Yehuda', 32.03, 34.86],
  ['pardeshanna', 'פרדס חנה-כרכור', 'Pardes Hanna-Karkur', 32.47, 34.97],
  ['petahtikva', 'פתח תקווה', 'Petah Tikva', 32.09, 34.88],
  ['raanana', 'רעננה', 'Raanana', 32.18, 34.87],
  ['rahat', 'רהט', 'Rahat', 31.39, 34.75],
  ['ramatgan', 'רמת גן', 'Ramat Gan', 32.07, 34.82],
  ['ramathasharon', 'רמת השרון', 'Ramat HaSharon', 32.15, 34.84],
  ['ramla', 'רמלה', 'Ramla', 31.93, 34.87],
  ['rehovot', 'רחובות', 'Rehovot', 31.89, 34.81],
  ['rishon', 'ראשון לציון', 'Rishon LeZion', 31.96, 34.8],
  ['roshhaayin', 'ראש העין', 'Rosh HaAyin', 32.1, 34.95],
  ['safed', 'צפת', 'Safed', 32.97, 35.5],
  ['sakhnin', 'סח׳נין', 'Sakhnin', 32.86, 35.3],
  ['sderot', 'שדרות', 'Sderot', 31.53, 34.6],
  ['taibe', 'טייבה', 'Tayibe', 32.27, 35.01],
  ['tamra', 'טמרה', 'Tamra', 32.85, 35.2],
  ['tiberias', 'טבריה', 'Tiberias', 32.79, 35.53],
  ['tira', 'טירה', 'Tira', 32.23, 34.95],
  ['ummalfahm', 'אום אל-פחם', 'Umm al-Fahm', 32.52, 35.15],
  ['yavne', 'יבנה', 'Yavne', 31.88, 34.74],
  ['yokneam', 'יקנעם', 'Yokneam', 32.66, 35.11],
  ['zichron', 'זכרון יעקב', 'Zichron Yaakov', 32.57, 34.95],
];

export const CITIES = rows.map(([id, he, en, lat, lon]) => ({ id, he, en, lat, lon }));

const plain = (text) => text.toLowerCase().replace(/[-־׳'’"\s]/g, '');
export function searchCities(text) {
  const q = plain(text);
  if (!q) return CITIES;
  return CITIES
    .map((c) => ({ c, at: Math.min(...[c.he, c.en].map((n) => { const i = plain(n).indexOf(q); return i < 0 ? 99 : i; })) }))
    .filter(({ at }) => at < 99)
    .sort((a, b) => a.at - b.at)
    .map(({ c }) => c);
}
