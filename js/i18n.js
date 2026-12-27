// Every word in the app, in Hebrew and English, and how each piece of clothing is called.
import { COLORS, isStrong } from './engine/colors.js';
import { typeOf } from './engine/items.js';

/** Hebrew changes the word to fit the item: one male, one female, males, females. */
const fit = (item, m, f, mp, fp) => ({ m, f, mp, fp })[typeOf(item).g];
const upper = (text) => text.charAt(0).toUpperCase() + text.slice(1);
const loudFirst = ({ a, b }) => (isStrong(a) ? [a, b] : [b, a]);
/** Torn jeans in a pair that doesn't fit: the rips are the reason. Gives the other piece. */
const tornWith = (slots, look) => (slots.includes('pants') && look.pants?.pattern === 'ripped' ? slots.find((s) => s !== 'pants') : null);
/** A plain tee is fine for going out, so there the logo is the reason. Hoodies and tank tops lose points anyway. */
const logoIsWhy = (item, occasion) => occasion === 'out' && item.pattern === 'logo' && !['hoodie', 'tank'].includes(item.type);
const isDenimShade = (item) => typeOf(item).denim && COLORS[item.color].family === 'denim';

// ---------- Hebrew ----------

const heColor = (id) => COLORS[id].he.m;
const HE = {
  dir: 'rtl',
  lang: 'he',
  app: 'מה ללבוש',
  switchTo: 'EN',
  switchLabel: 'Switch to English',
  back: 'חזרה',
  undo: 'ביטול',
  all: 'הכול',
  tabs: { home: 'בית', closet: 'הארון שלי', buy: 'מה לקנות' },
  occasions: { school: 'בית ספר', everyday: 'יומיום', out: 'יציאה', work: 'עבודה', event: 'אירוע' },
  slots: { shirt: 'חולצה', pants: 'מכנסיים', jacket: 'ז׳קט', shoes: 'נעליים', extra: 'אקסטרה', base: 'מתחת לחולצה', socks: 'גרביים', belt: 'חגורה', hat: 'כובע', watch: 'שעון', bracelet: 'צמיד', necklace: 'שרשרת', ring: 'טבעת' },
  theSlots: { shirt: 'החולצה', pants: 'המכנסיים', jacket: 'הז׳קט', shoes: 'הנעליים', base: 'השכבה שמתחת', socks: 'הגרביים', belt: 'החגורה', hat: 'הכובע', watch: 'השעון', bracelet: 'הצמיד', necklace: 'השרשרת', ring: 'הטבעת' },
  groups: { shirt: 'חולצות', pants: 'מכנסיים', jacket: 'ז׳קטים', shoes: 'נעליים', extra: 'אקסטרה' },
  weekdays: ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'],
  weekday: (d) => (d === 6 ? 'שבת' : `יום ${HE.weekdays[d]}`),
  dayAndDate: (d, date) => `${HE.weekday(d)}, ${date}`,
  ago: {
    today: 'היום', yesterday: 'אתמול', week: 'לפני שבוע', twoWeeks: 'לפני שבועיים', month: 'לפני חודש', twoMonths: 'לפני חודשיים',
    days: (n) => `לפני ${n} ימים`, weeks: (n) => `לפני ${n} שבועות`, months: (n) => `לפני ${n} חודשים`,
  },

  weather: {
    label: (deg, word) => `${deg}°, ${word}`,
    freezing: 'קר מאוד', cold: 'קר', cool: 'קריר', nice: 'נעים', hot: 'חם', veryHot: 'חם מאוד', rain: 'גשום',
    pick: 'לבחור עיר',
  },
  home: {
    newLook: 'לוק חדש',
    where: 'לאן היום?',
    recent: 'אחרונים',
    saved: 'שמורים',
    settings: 'הגדרות וגיבוי',
    wearToday: 'ללבוש היום',
    another: 'הצעה אחרת',
    notToday: 'לא היום',
    whatNot: 'מה לא היום?',
    needClothes: 'צריך לפחות חולצה ומכנסיים בארון.',
    needPlain: 'אין בארון חולצה חלקה.',
    shirtsRest: 'כל החולצות נחות היום.',
    pantsRest: 'כל המכנסיים נחים היום.',
    anyway: 'להציע בכל זאת',
    noMore: 'אלה כל ההצעות להיום.',
    again: 'מההתחלה',
    addClothes: 'להוסיף בגדים',
  },
  wear: 'לובש את זה',
  worn: 'נרשם להיום',
  install: 'להתקין בטלפון',
  look: {
    title: 'לוק חדש',
    where: 'לאן?',
    pick: 'לבחור',
    none: 'בלי',
    add: 'חדש',
    open: 'פתוח',
    closed: 'סגור',
    score: 'מה הציון?',
    needBoth: 'צריך חולצה ומכנסיים.',
  },
  item: {
    fresh: { shirt: 'חולצה חדשה', pants: 'מכנסיים חדשים', jacket: 'ז׳קט חדש', shoes: 'נעליים חדשות', base: 'שכבה מתחת', socks: 'גרביים חדשים', belt: 'חגורה חדשה', hat: 'כובע חדש', watch: 'שעון חדש', bracelet: 'צמיד חדש', necklace: 'שרשרת חדשה', ring: 'טבעת חדשה' },
    type: 'סוג',
    color: 'צבע',
    neck: 'צווארון',
    pattern: 'דוגמה',
    fit: 'גזרה',
    more: 'עוד',
    search: 'חיפוש צבע',
    noColor: 'אין צבע כזה ברשימה.',
    necks: { round: 'עגול', v: 'V' },
    patterns: { plain: 'חלק', logo: 'לוגו קטן', stripes: 'פסים', check: 'משבצות', print: 'הדפס', ripped: 'קרעים' },
    fits: {
      shirt: { slim: 'צמודה', regular: 'רגילה', loose: 'רחבה' },
      pants: { slim: 'צמודים', regular: 'רגילים', loose: 'רחבים' },
      jacket: { slim: 'צמוד', regular: 'רגיל', loose: 'רחב' },
    },
    save: 'לשמור בארון',
    saved: (name) => `${name} בארון`,
  },
  score: {
    title: 'הציון',
    now: 'עכשיו',
    after: 'אחרי',
    outOf: (n) => `ציון ${n} מתוך 10`,
    from: (a, b) => `הציון עכשיו ${a}, ואחרי השינוי ${b}`,
    openIt: 'לפתוח את הז׳קט',
    closeIt: 'לסגור את הז׳קט',
    takeOff: (slot) => `להוריד את ${HE.theSlots[slot]}`,
    orChange: 'או להחליף',
    whatChange: 'מה להחליף?',
    withJacket: 'עם ז׳קט',
    both: 'שניהם',
    stay: (n) => `להישאר עם ${n}`,
    best: 'אין מה לשפר.',
    save: 'לשמור את הלוק',
    unsave: 'להסיר מהשמורים',
    saved: 'הלוק נשמר',
    unsaved: 'הלוק הוסר מהשמורים',
    changed: 'הוחלף',
    opened: 'הז׳קט פתוח',
    closedIt: 'הז׳קט סגור',
    tookOff: (slot) => `בלי ${HE.theSlots[slot]}`,
  },
  change: {
    titles: { shirt: 'חולצה אחרת', pants: 'מכנסיים אחרים', jacket: 'ז׳קט אחר', shoes: 'נעליים אחרות' },
    addJacket: 'להוסיף ז׳קט',
    two: 'להחליף שני בגדים',
    swap: 'להחליף',
    add: 'להוסיף',
    dontHave: 'אין לי',
    notToday: 'לא היום',
    whichMissing: 'מה אין לך?',
    whichNot: 'מה לא היום?',
    mine: 'בארון שלך',
    never: (item, name) => `${name} ${fit(item, 'לא יוצע שוב', 'לא תוצע שוב', 'לא יוצעו שוב', 'לא יוצעו שוב')}`,
    later: (item, name) => `${name} ${fit(item, 'לא יוצע היום', 'לא תוצע היום', 'לא יוצעו היום', 'לא יוצעו היום')}`,
    out: 'אין עוד רעיונות כאן.',
    tryOther: 'אפשר להחליף משהו אחר:',
    toScore: 'חזרה לציון',
  },
  closet: {
    title: 'הארון שלי',
    add: 'להוסיף בגד',
    addWhat: 'מה להוסיף?',
    many: 'להוסיף כמה ביחד',
    empty: 'הארון ריק.',
    rests: (item) => fit(item, 'נח היום', 'נחה היום', 'נחים היום', 'נחות היום'),
    worn: (n) => (n === 0 ? 'עוד לא לבשת' : n === 1 ? 'לבשת פעם אחת' : n === 2 ? 'לבשת פעמיים' : `לבשת ${n} פעמים`),
    last: (when) => `פעם אחרונה: ${when}`,
    goesWith: 'הולך עם',
    lookWith: 'לוק עם זה',
    edit: 'לערוך',
    remove: 'להסיר מהארון',
    removed: (item, name) => `${name} ${fit(item, 'הוסר', 'הוסרה', 'הוסרו', 'הוסרו')} מהארון`,
  },
  buy: {
    title: 'מה לקנות',
    gaps: {
      noShoes: 'אין לך נעליים בארון.',
      noJacket: 'אין לך ז׳קט.',
      darkPants: 'כל המכנסיים שלך כהים.',
      darkShirts: 'כל החולצות שלך כהות.',
      fewPants: 'יש לך מעט מכנסיים.',
      fewShirts: 'יש לך מעט חולצות.',
      noColor: 'אין לך חולצה צבעונית.',
      oneShoes: 'יש לך רק זוג נעליים אחד.',
      oneJacket: 'יש לך רק ז׳קט אחד.',
      more: 'אלה יוסיפו לך הכי הרבה לוקים.',
    },
    looks: (n) => (n === 1 ? 'עוד לוק אחד' : `עוד ${n} לוקים`),
    looksParts: ['עוד', 'לוקים'],
    checked: (date) => `המחירים נבדקו ב־${date}`,
    checkedOne: (date) => `נבדק ב־${date}`,
    store: 'לחנות',
    find: 'לחפש בחנויות',
    have: 'כבר יש לי',
    needFirst: 'קודם צריך חולצה ומכנסיים בארון.',
    nothing: 'אין כרגע מה להוסיף.',
    dummy: 'איך זה נראה',
  },
  setup: {
    title: 'מה יש לך?',
    step: (n, all) => `${n} מתוך ${all}`,
    tees: 'טישרטים',
    shirts: 'עוד חולצות',
    jeans: 'ג׳ינסים',
    pants: 'עוד מכנסיים',
    jackets: 'ז׳קטים',
    shoes: 'נעליים',
    other: 'אחר',
    next: 'הלאה',
    done: 'סיימתי',
    later: 'אחר כך',
  },
  settings: {
    title: 'הגדרות',
    language: 'שפה',
    city: 'עיר',
    noCity: 'לא נבחרה',
    cityTitle: 'באיזו עיר?',
    citySearch: 'חיפוש עיר',
    noCityFound: 'אין עיר כזאת ברשימה.',
    backup: 'גיבוי',
    backupWhy: 'הכול נשמר רק בטלפון הזה. מחיקת הנתונים של Chrome מוחקת גם את הארון, אז כדאי לשמור קובץ גיבוי.',
    save: 'לשמור גיבוי',
    load: 'לטעון גיבוי',
    lastSaved: (date) => `הגיבוי האחרון: ${date}`,
    loaded: 'הגיבוי נטען',
    badFile: 'זה לא קובץ גיבוי של האפליקציה.',
    missing: 'אמרת שאין לך',
    missingBack: (name) => `להציע שוב ${name}`,
    backAgain: (item, name) => `${name} ${fit(item, 'חוזר', 'חוזרת', 'חוזרים', 'חוזרות')} להצעות`,
    wipe: 'למחוק הכול',
    wipeAsk: 'למחוק את כל הבגדים, הלוקים והימים?',
    wipeYes: 'כן, למחוק',
    wipeNo: 'לא',
    wiped: 'הכול נמחק',
    credit: 'מזג האוויר מ־Open-Meteo.com',
  },
  days: {
    title: 'הימים שלי',
    saved: 'לוקים שמורים',
    empty: 'כאן יופיע מה שלבשת בכל יום.',
    emptySaved: 'עוד אין לוקים שמורים.',
    remove: 'למחוק את היום הזה',
    removed: 'היום הזה נמחק',
  },
  problem: 'משהו השתבש. הבגדים שמורים.',
  reload: 'לפתוח מחדש',

  reasons: {
    same: ({ slots: [x, y] }) => `${HE.theSlots[x]} ו${HE.theSlots[y]} באותו צבע.`,
    close: ({ a, b }) => `${heColor(a)} ו${heColor(b)} קרובים מדי.`,
    dark: ({ a, b }) => `${heColor(a)} ו${heColor(b)} קרובים מדי.`,
    clash: ({ a, b }) => `${heColor(a)} ו${heColor(b)} לא מסתדרים יחד.`,
    strong: (i) => { const [x, y] = loudFirst(i); return `${heColor(x)} חזק מדי ליד ${heColor(y)}.`; },
    pair: ({ a, b }) => `${heColor(a)} ו${heColor(b)} לא הכי מתאימים.`,
    shoes: ({ a, b }) => (a === b ? 'הנעליים והמכנסיים באותו צבע.' : 'צבע הנעליים לא מתאים למכנסיים.'),
    twoStrong: () => 'יותר מדי צבעים חזקים.',
    manyColors: () => 'יותר מדי צבעים.',
    patterns: () => 'יותר מדי דוגמאות יחד.',
    patternStrong: () => 'צבע חזק ליד בגד עם דוגמה זה יותר מדי.',
    loudWork: ({ slots: [x] }, look) => `${heColor(look[x].color)} חזק מדי לעבודה.`,
    twoLoud: ({ slots: [x] }, look) => (look[x].pattern === 'print' ? 'הדפס עם ג׳ינס קרוע זה יותר מדי.' : 'משבצות עם ג׳ינס קרוע זה יותר מדי.'),
    redCheck: ({ slots: [, y] }) => (y === 'shoes' ? 'משבצות אדומות עם מגפיים חומים נראות כמו תחפושת.' : 'משבצות אדומות עם ג׳ינס בהיר נראות כמו תחפושת.'),
    blackWork: () => 'הכול בשחור נראה כבד מדי לעבודה.',
    whiteEvent: () => 'בחתונה, לבוש כולו לבן שמור לזוג.',
    loudJeans: () => 'קשה ללבוש ג׳ינס בצבע חזק. כחול, שחור או אפור קלים יותר.',
    fitLoose: (i, look) => (look.pants?.fit === 'slim' ? 'רחב מאוד למעלה וצמוד למטה.' : 'רחב למעלה וגם למטה.'),
    fitSlim: (i, look) => (look.pants?.fit === 'loose' ? 'צמוד למעלה ורחב מאוד למטה.' : 'צמוד למעלה וגם למטה.'),
    fitUnder: () => 'החולצה רחבה מדי לז׳קט צמוד.',
    dressy: ({ slots: [x, y] }, look) => {
      const beside = { shirt: 'לחולצה הזאת', jacket: 'לז׳קט הזה', shoes: 'לנעליים האלה' }[tornWith([x, y], look)];
      return beside ? `קרעים לא מתאימים ${beside}.` : `${HE.theSlots[x]} ו${HE.theSlots[y]} לא באותו סגנון.`;
    },
    season: ({ slots: [x, y] }) => `${HE.theSlots[x]} ו${HE.theSlots[y]} לא לאותה עונה.`,
    schoolShirt: () => 'לבית ספר צריך חולצה חלקה.',
    tooDressy: () => 'קצת רשמי מדי ליומיום.',
    occasion: ({ slots: [x], occasion }, look) => {
      const item = look[x];
      const to = `ל${HE.occasions[occasion]}`;
      if (item.pattern === 'ripped') return `קרעים לא מתאימים ${to}.`;
      if (item.type === 'jeans' && item.color === 'denimlight' && occasion !== 'event') return `ג׳ינס כהה מתאים יותר ${to}.`;
      if (item.pattern === 'print' && x === 'shirt') return `הדפס לא מתאים ${to}.`;
      if (logoIsWhy(item, occasion)) return `לוגו לא מתאים ${to}.`;
      return `${typeOf(item).he} ${fit(item, 'לא מתאים', 'לא מתאימה', 'לא מתאימים', 'לא מתאימות')} ${to}.`;
    },
    baseShows: () => 'רואים את השכבה שמתחת לחולצה.',
    beltShoes: () => 'החגורה והנעליים לא באותו צבע.',
    socksSandals: () => 'גרביים לא הולכים עם נעליים פתוחות.',
    socksDress: () => 'הגרביים בהירים מדי לנעליים האלה.',
    socksShorts: () => 'עם מכנסיים קצרים עדיף גרביים נסתרים.',
    socksLoafers: () => 'גרביים קצרים לא מתאימים לנעליים האלה.',
    hatDressy: () => 'הכובע לא מתאים לבגדים אלגנטיים.',
    hatSame: () => 'הכובע והחולצה באותו צבע חזק.',
    watchSport: () => 'שעון ספורט לא מתאים לבגדים אלגנטיים.',
    jewelMix: ({ slots: [x, y] }) => `${HE.theSlots[x]} ו${HE.theSlots[y]} לא באותו צבע.`,
    jewelCasual: ({ slots: [x] }, look) => `${HE.theSlots[x]} ${fit(look[x], 'לא מתאים', 'לא מתאימה')} לבגדים אלגנטיים.`,
    jewelMany: () => 'יותר מדי תכשיטים ביחד.',
  },
  why: {
    plainSchool: ({ item }) => `${fit(item, 'חלק, מתאים', 'חלקה, מתאימה')} לבית ספר.`,
    plain: () => 'דוגמה אחת בלוק מספיקה.',
    suits: ({ item, occasion }) => `${fit(item, 'מתאים', 'מתאימה', 'מתאימים', 'מתאימות')} ל${HE.occasions[occasion]}.`,
    suitsMore: ({ item, occasion }) => `${fit(item, 'מתאים', 'מתאימה', 'מתאימים', 'מתאימות')} יותר ל${HE.occasions[occasion]}.`,
    sameStyle: () => 'ככה הכול באותו סגנון.',
    closerStyle: ({ item }) => `${fit(item, 'קרוב', 'קרובה', 'קרובים', 'קרובות')} יותר לסגנון של השאר.`,
    season: () => 'ככה הכול לאותה עונה.',
    closerSeason: ({ item }) => `${fit(item, 'קרוב', 'קרובה', 'קרובים', 'קרובות')} יותר לעונה של השאר.`,
    fit: () => 'הגזרה מאוזנת יותר.',
    calm: ({ a, b }) => (b ? `${heColor(a)} רגוע יותר ליד ${heColor(b)}.` : 'צבע רגוע יותר.'),
    fewer: () => 'פחות צבעים בלוק.',
    classic: ({ item }) => `${fit(item, 'משתלב', 'משתלבת', 'משתלבים', 'משתלבות')} טוב עם השאר.`,
    layer: () => 'ז׳קט פתוח משלים את הלוק.',
    light: ({ item, b }) => `${fit(item, 'בהיר', 'בהירה', 'בהירים', 'בהירות')} מספיק ליד ${heColor(b)}.`,
    darkNext: ({ item, b }) => `${fit(item, 'כהה', 'כהה', 'כהים', 'כהות')} מספיק ליד ${heColor(b)}.`,
    stands: ({ a, b }) => `${heColor(a)} בולט ליד ${heColor(b)}.`,
  },
};

// ---------- English ----------

const enColor = (id) => COLORS[id].en;
const EN = {
  dir: 'ltr',
  lang: 'en',
  app: 'What to wear',
  switchTo: 'עב',
  switchLabel: 'מעבר לעברית',
  back: 'Back',
  undo: 'Undo',
  all: 'All',
  tabs: { home: 'Home', closet: 'My clothes', buy: 'What to buy' },
  occasions: { school: 'School', everyday: 'Everyday', out: 'Going out', work: 'Work', event: 'Event' },
  slots: { shirt: 'Shirt', pants: 'Pants', jacket: 'Jacket', shoes: 'Shoes', extra: 'Extra', base: 'Under the shirt', socks: 'Socks', belt: 'Belt', hat: 'Hat', watch: 'Watch', bracelet: 'Bracelet', necklace: 'Necklace', ring: 'Ring' },
  theSlots: { shirt: 'shirt', pants: 'pants', jacket: 'jacket', shoes: 'shoes', base: 'layer underneath', socks: 'socks', belt: 'belt', hat: 'hat', watch: 'watch', bracelet: 'bracelet', necklace: 'necklace', ring: 'ring' },
  groups: { shirt: 'Shirts', pants: 'Pants', jacket: 'Jackets', shoes: 'Shoes', extra: 'Extra' },
  weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  weekday: (d) => EN.weekdays[d],
  dayAndDate: (d, date) => `${EN.weekday(d)}, ${date}`,
  ago: {
    today: 'today', yesterday: 'yesterday', week: 'a week ago', twoWeeks: '2 weeks ago', month: 'a month ago', twoMonths: '2 months ago',
    days: (n) => `${n} days ago`, weeks: (n) => `${n} weeks ago`, months: (n) => `${n} months ago`,
  },

  weather: {
    label: (deg, word) => `${deg}°, ${word}`,
    freezing: 'very cold', cold: 'cold', cool: 'cool', nice: 'nice', hot: 'hot', veryHot: 'very hot', rain: 'rain',
    pick: 'Pick a city',
  },
  home: {
    newLook: 'New look',
    where: 'Where to today?',
    recent: 'Recent',
    saved: 'Saved',
    settings: 'Settings and backup',
    wearToday: 'Wear today',
    another: 'Another one',
    notToday: 'Not today',
    whatNot: 'What don’t you want today?',
    needClothes: 'Add at least one shirt and one pair of pants.',
    needPlain: 'There’s no plain shirt in your closet.',
    shirtsRest: 'All your shirts are resting today.',
    pantsRest: 'All your pants are resting today.',
    anyway: 'Suggest anyway',
    noMore: 'That’s all for today.',
    again: 'Start over',
    addClothes: 'Add clothes',
  },
  wear: 'I’m wearing this',
  worn: 'Saved for today',
  install: 'Install on this phone',
  look: {
    title: 'New look',
    where: 'Where to?',
    pick: 'Pick one',
    none: 'None',
    add: 'New',
    open: 'Open',
    closed: 'Closed',
    score: 'What’s the score?',
    needBoth: 'Pick a shirt and pants first.',
  },
  item: {
    fresh: { shirt: 'New shirt', pants: 'New pants', jacket: 'New jacket', shoes: 'New shoes', base: 'Layer underneath', socks: 'New socks', belt: 'New belt', hat: 'New hat', watch: 'New watch', bracelet: 'New bracelet', necklace: 'New necklace', ring: 'New ring' },
    type: 'Type',
    color: 'Color',
    neck: 'Neck',
    pattern: 'Pattern',
    fit: 'Fit',
    more: 'More',
    search: 'Search for a color',
    noColor: 'That color isn’t on the list.',
    necks: { round: 'Round', v: 'V' },
    patterns: { plain: 'Plain', logo: 'Small logo', stripes: 'Stripes', check: 'Checks', print: 'Print', ripped: 'Ripped' },
    fits: {
      shirt: { slim: 'Slim', regular: 'Regular', loose: 'Loose' },
      pants: { slim: 'Slim', regular: 'Regular', loose: 'Loose' },
      jacket: { slim: 'Slim', regular: 'Regular', loose: 'Loose' },
    },
    save: 'Save to closet',
    saved: (name) => `${name} added`,
  },
  score: {
    title: 'Score',
    now: 'Now',
    after: 'After',
    outOf: (n) => `Score: ${n} out of 10`,
    from: (a, b) => `Score now: ${a}. After the change: ${b}`,
    openIt: 'Open the jacket',
    closeIt: 'Close the jacket',
    takeOff: (slot) => `Take off the ${EN.theSlots[slot]}`,
    orChange: 'Or change',
    whatChange: 'What to change?',
    withJacket: 'Add a jacket',
    both: 'Both',
    stay: (n) => `Stay with ${n}`,
    best: 'Nothing to improve.',
    save: 'Save this look',
    unsave: 'Remove from saved',
    saved: 'Look saved',
    unsaved: 'Look removed from saved',
    changed: 'Changed',
    opened: 'Jacket open',
    closedIt: 'Jacket closed',
    tookOff: (slot) => `Took off the ${EN.theSlots[slot]}`,
  },
  change: {
    titles: { shirt: 'Another shirt', pants: 'Other pants', jacket: 'Another jacket', shoes: 'Other shoes' },
    addJacket: 'Add a jacket',
    two: 'Change two things',
    swap: 'Change it',
    add: 'Add it',
    dontHave: 'I don’t have it',
    notToday: 'Not today',
    whichMissing: 'Which one don’t you have?',
    whichNot: 'What don’t you want today?',
    mine: 'In your closet',
    never: (item, name) => `${name} won’t come up again`,
    later: (item, name) => `${name} won’t come up today`,
    out: 'No more ideas here.',
    tryOther: 'You can change something else:',
    toScore: 'Back to the score',
  },
  closet: {
    title: 'My clothes',
    add: 'Add clothes',
    addWhat: 'What do you want to add?',
    many: 'Add a few at once',
    empty: 'Your closet is empty.',
    rests: () => 'rests today',
    worn: (n) => (n === 0 ? 'Not worn yet' : n === 1 ? 'Worn once' : n === 2 ? 'Worn twice' : `Worn ${n} times`),
    last: (when) => `Last time: ${when}`,
    goesWith: 'Goes with',
    lookWith: 'Make a look with it',
    edit: 'Edit',
    remove: 'Remove from closet',
    removed: (item, name) => `${name} removed`,
  },
  buy: {
    title: 'What to buy',
    gaps: {
      noShoes: 'You have no shoes in your closet.',
      noJacket: 'You don’t have a jacket.',
      darkPants: 'All your pants are dark.',
      darkShirts: 'All your shirts are dark.',
      fewPants: 'You don’t have many pants.',
      fewShirts: 'You don’t have many shirts.',
      noColor: 'You don’t have a colorful shirt.',
      oneShoes: 'You have only one pair of shoes.',
      oneJacket: 'You have only one jacket.',
      more: 'These add the most looks.',
    },
    looks: (n) => (n === 1 ? '1 more look' : `${n} more looks`),
    looksParts: ['', 'more looks'],
    checked: (date) => `Prices checked on ${date}`,
    checkedOne: (date) => `Checked on ${date}`,
    store: 'Go to the store',
    find: 'Search the stores',
    have: 'I already have it',
    needFirst: 'Add a shirt and pants to your closet first.',
    nothing: 'Nothing to add right now.',
    dummy: 'How it looks',
  },
  setup: {
    title: 'What do you have?',
    step: (n, all) => `${n} of ${all}`,
    tees: 'Tees',
    shirts: 'More shirts',
    jeans: 'Jeans',
    pants: 'More pants',
    jackets: 'Jackets',
    shoes: 'Shoes',
    other: 'Other',
    next: 'Next',
    done: 'Done',
    later: 'Later',
  },
  settings: {
    title: 'Settings',
    language: 'Language',
    city: 'City',
    noCity: 'Not set',
    cityTitle: 'Which city?',
    citySearch: 'Search for a city',
    noCityFound: 'That city isn’t on the list.',
    backup: 'Backup',
    backupWhy: 'Everything is saved only on this phone. Clearing Chrome’s data deletes your closet too, so save a backup file.',
    save: 'Save a backup',
    load: 'Load a backup',
    lastSaved: (date) => `Last backup: ${date}`,
    loaded: 'Backup loaded',
    badFile: 'This isn’t a backup file from this app.',
    missing: 'You said you don’t have',
    missingBack: (name) => `Suggest ${name} again`,
    backAgain: (item, name) => `${name} can come up again`,
    wipe: 'Delete everything',
    wipeAsk: 'Delete all your clothes, looks and days?',
    wipeYes: 'Yes, delete',
    wipeNo: 'No',
    wiped: 'Everything is deleted',
    credit: 'Weather by Open-Meteo.com',
  },
  days: {
    title: 'My days',
    saved: 'Saved looks',
    empty: 'What you wear each day will show up here.',
    emptySaved: 'No saved looks yet.',
    remove: 'Delete this day',
    removed: 'Day deleted',
  },
  problem: 'Something went wrong. Your clothes are saved.',
  reload: 'Reopen',

  reasons: {
    same: ({ slots: [x, y] }) => `The ${EN.theSlots[x]} and ${EN.theSlots[y]} are the same color.`,
    close: ({ a, b }) => upper(`${enColor(a)} and ${enColor(b)} are too close.`),
    dark: ({ a, b }) => upper(`${enColor(a)} and ${enColor(b)} are too close.`),
    clash: ({ a, b }) => upper(`${enColor(a)} and ${enColor(b)} clash.`),
    strong: (i) => { const [x, y] = loudFirst(i); return upper(`${enColor(x)} is too strong next to ${enColor(y)}.`); },
    pair: ({ a, b }) => upper(`${enColor(a)} and ${enColor(b)} aren’t the best match.`),
    shoes: ({ a, b }) => (a === b ? 'The shoes and pants are the same color.' : 'The shoe color doesn’t suit the pants.'),
    twoStrong: () => 'Too many strong colors.',
    manyColors: () => 'Too many colors.',
    patterns: () => 'Too many patterns together.',
    patternStrong: () => 'A strong color next to a pattern is too much.',
    loudWork: ({ slots: [x] }, look) => upper(`${enColor(look[x].color)} is too strong for work.`),
    twoLoud: ({ slots: [x] }, look) => (look[x].pattern === 'print' ? 'A print with ripped jeans is too much.' : 'Checks with ripped jeans are too much.'),
    redCheck: ({ slots: [, y] }) => (y === 'shoes' ? 'A red check with brown boots looks like a costume.' : 'A red check with light jeans looks like a costume.'),
    blackWork: () => 'All black looks too heavy for work.',
    whiteEvent: () => 'At a wedding, all white is for the couple.',
    loudJeans: () => 'Bright jeans are hard to wear. Blue, black or grey is easier.',
    fitLoose: (i, look) => (look.pants?.fit === 'slim' ? 'Very loose on top, slim below.' : 'Loose on top and below.'),
    fitSlim: (i, look) => (look.pants?.fit === 'loose' ? 'Slim on top, very loose below.' : 'Slim on top and below.'),
    fitUnder: () => 'The shirt is too loose for a slim jacket.',
    dressy: ({ slots: [x, y] }, look) => {
      const beside = { shirt: 'this shirt', jacket: 'this jacket', shoes: 'these shoes' }[tornWith([x, y], look)];
      return beside ? `Ripped jeans don’t suit ${beside}.` : `The ${EN.theSlots[x]} and ${EN.theSlots[y]} are different styles.`;
    },
    season: ({ slots: [x, y] }) => `The ${EN.theSlots[x]} and ${EN.theSlots[y]} are for different seasons.`,
    schoolShirt: () => 'School needs a plain shirt.',
    tooDressy: () => 'A bit too formal for every day.',
    occasion: ({ slots: [x], occasion }, look) => {
      const item = look[x];
      const place = { out: 'going out', work: 'work', event: 'an event', school: 'school', everyday: 'every day' }[occasion];
      if (item.pattern === 'ripped') return `Ripped jeans don’t suit ${place}.`;
      if (item.type === 'jeans' && item.color === 'denimlight' && occasion !== 'event') return `Dark jeans suit ${place} better.`;
      if (item.pattern === 'print' && x === 'shirt') return `A print doesn’t suit ${place}.`;
      if (logoIsWhy(item, occasion)) return `A logo doesn’t suit ${place}.`;
      const plural = ['mp', 'fp'].includes(typeOf(item).g) || item.slot === 'pants';
      return plural ? upper(`${typeOf(item).en} don’t suit ${place}.`) : `${/^[aeiou]/.test(typeOf(item).en) ? 'An' : 'A'} ${typeOf(item).en} doesn’t suit ${place}.`;
    },
    baseShows: () => 'The layer under the shirt shows.',
    beltShoes: () => 'The belt and shoes are different colors.',
    socksSandals: () => 'Socks don’t go with open shoes.',
    socksDress: () => 'The socks are too light for these shoes.',
    socksShorts: () => 'No-show socks look better with shorts.',
    socksLoafers: () => 'Ankle socks don’t suit these shoes.',
    hatDressy: () => 'The hat doesn’t suit dressy clothes.',
    hatSame: () => 'The hat and shirt are the same strong color.',
    watchSport: () => 'A sport watch doesn’t suit dressy clothes.',
    jewelMix: ({ slots: [x, y] }) => `The ${EN.theSlots[x]} and ${EN.theSlots[y]} are different colors.`,
    jewelCasual: ({ slots: [x] }) => `The ${EN.theSlots[x]} doesn’t suit dressy clothes.`,
    jewelMany: () => 'Too much jewelry at once.',
  },
  why: {
    plainSchool: () => 'Plain, right for school.',
    plain: () => 'One pattern in a look is enough.',
    suits: ({ occasion }) => `Right for ${{ out: 'going out', work: 'work', event: 'an event', school: 'school', everyday: 'every day' }[occasion]}.`,
    suitsMore: ({ occasion }) => `Better for ${{ out: 'going out', work: 'work', event: 'an event', school: 'school', everyday: 'every day' }[occasion]}.`,
    sameStyle: () => 'Now it’s all one style.',
    closerStyle: () => 'Closer in style to the rest.',
    season: () => 'Now it’s all for one season.',
    closerSeason: () => 'Closer in season to the rest.',
    fit: () => 'The fit is more balanced.',
    calm: ({ a, b }) => (b ? upper(`${enColor(a)} is calmer next to ${enColor(b)}.`) : 'A calmer color.'),
    fewer: () => 'Fewer colors in the look.',
    classic: () => 'Goes well with the rest.',
    layer: () => 'An open jacket finishes the look.',
    light: ({ b }) => `Light enough next to ${enColor(b)}.`,
    darkNext: ({ b }) => `Dark enough next to ${enColor(b)}.`,
    stands: ({ a, b }) => upper(`${enColor(a)} stands out next to ${enColor(b)}.`),
  },
};

export const TEXT = { he: HE, en: EN };

// ---------- names ----------

const heShade = (color) => heColor(color).replace('ג׳ינס ', '');
const enShade = (color) => enColor(color).replace(' denim', '');

/** Full name: "צ׳ינו בז׳", "Beige chinos". */
export function nameOf(item, lang) {
  const t = typeOf(item);
  if (lang === 'he') return `${t.he} ${isDenimShade(item) ? heShade(item.color) : COLORS[item.color].he[t.g]}${t.heEnd ? ` ${t.heEnd}` : ''}`;
  return upper(`${isDenimShade(item) ? enShade(item.color) : enColor(item.color)} ${t.en}`);
}

/** Type and color in as few words as possible, for the setup tiles. */
export function briefOf(item, lang) {
  const t = typeOf(item);
  return lang === 'he' && t.brief ? `${t.chip} ${COLORS[item.color].he[t.g]}` : nameOf(item, lang);
}

/** Short name for small tiles, where the picture already shows the type. */
export function shortOf(item, lang) {
  if (item.type === 'jeans') return nameOf(item, lang);
  if (lang === 'he') return isDenimShade(item) ? heShade(item.color) : COLORS[item.color].he[typeOf(item).g];
  return upper(isDenimShade(item) ? enShade(item.color) : enColor(item.color));
}

export const colorName = (id, lang) => (lang === 'he' ? heColor(id) : upper(enColor(id)));
export const typeName = (slot, type, types, lang) => {
  const t = types[type];
  return lang === 'he' ? t.chip || t.he : upper(t.chipEn || t.en);
};

/** The small second line: open or closed for a jacket, the pattern for the rest. */
export function detailOf(item, look, lang) {
  const t = TEXT[lang];
  if (item.slot === 'jacket') return look.open ? t.look.open : t.look.closed;
  if (item.pattern && item.pattern !== 'plain') return t.item.patterns[item.pattern];
  if (item.slot === 'shirt') return lang === 'he' ? fit(item, 'חלק', 'חלקה') : t.item.patterns.plain;
  return '';
}

// ---------- days ----------

const toDate = (date) => new Date(`${date}T12:00:00Z`);
const pad = (n) => String(n).padStart(2, '0');
export const dayOf = (date) => toDate(date).getUTCDay();
export const shortDate = (date) => { const d = toDate(date); return `${d.getUTCDate()}.${pad(d.getUTCMonth() + 1)}`; };

/** "today", "yesterday", "Friday", "9 days ago"... */
export function whenText(date, today, lang) {
  const t = TEXT[lang];
  const n = Math.round((toDate(today) - toDate(date)) / 86400000);
  if (n <= 0) return t.ago.today;
  if (n === 1) return t.ago.yesterday;
  if (n < 7) return t.weekdays[dayOf(date)];
  if (n === 7) return t.ago.week;
  if (n < 14) return t.ago.days(n);
  if (n < 21) return t.ago.twoWeeks;
  if (n < 28) return t.ago.weeks(3);
  if (n < 50) return t.ago.month;
  if (n < 75) return t.ago.twoMonths;
  return t.ago.months(Math.round(n / 30));
}

export function weatherText(weather, lang) {
  const w = TEXT[lang].weather;
  const f = weather.feels;
  const word = weather.rain ? w.rain : f < 8 ? w.freezing : f < 14 ? w.cold : f < 20 ? w.cool : f < 27 ? w.nice : f < 33 ? w.hot : w.veryHot;
  return w.label(Math.round(f), word);
}
