// Real things to buy in Israeli stores, up to 300 shekels. Every one was opened on its own page:
// the color comes from the photo (store color names often say something else), and at least
// three sizes were in stock. Prices change, so the app shows when they were checked.
export const CHECKED = '2026-12-26';

// slot, type, color, fit, the store's own name for it, price, page
const CASTRO = [
  ['shirt', 'tee', 'white', 'loose', 'טי-שירט חלקה Relaxed Fit', '79.90', 'חולצות/קצרות/טי-שירט-חלקה-relaxed-fit-לבן-7173708'],
  ['shirt', 'tee', 'beige', 'loose', 'טי-שירט אובר סייז חלקה', '59.90', 'חולצות/קצרות/טי-שירט-אובר-סייז-חלקה-גרייג-7173788'],
  ['shirt', 'tee', 'lightblue', 'loose', 'טי-שירט אובר סייז חלקה', '59.90', 'חולצות/קצרות/טי-שירט-אובר-סייז-חלקה-תכלת-7173788'],
  ['shirt', 'tee', 'lightgrey', 'regular', 'טי שירט בייסיק Regular Fit', '39.90', 'חולצות/קצרות/טי-שירט-בייסיק-regular-fit-מוס-7173778'],
  ['shirt', 'tee', 'charcoal', 'regular', 'טי שירט שטופה עם כיס קידמי', '79.90', 'חולצות/קצרות/טי-שירט-שטופה-עם-כיס-קידמי-פחם-7173734'],
  ['shirt', 'tee', 'cream', 'regular', 'טי שירט', '129.90', 'חולצות/קצרות/טי-שירט-בז-כהה-7173841'],
  ['shirt', 'button', 'white', 'regular', 'חולצה מכופתרת ארוכה REGULAR', '99.90', 'חולצות/מכופתרות/חולצה-מכופתרת-ארוכה-regular-לבן-8071047'],
  ['shirt', 'button', 'lightblue', 'regular', 'חולצה מכופתרת ארוכה REGULAR', '99.90', 'חולצות/מכופתרות/חולצה-מכופתרת-ארוכה-regular-קרח-8071047'],
  ['shirt', 'button', 'maroon', 'regular', 'חולצה מכופתרת ארוכה REGULAR', '99.90', 'חולצות/מכופתרות/חולצה-מכופתרת-ארוכה-regular-יין-עמוק-8071047'],
  ['shirt', 'polo', 'white', 'regular', 'פולו בייסיק', '49.90', 'חולצות/פולו/פולו-בייסיק-לבן-7770379'],
  ['shirt', 'polo', 'black', 'regular', 'פולו בייסיק', '49.90', 'חולצות/פולו/פולו-בייסיק-שחור-7770379'],
  ['shirt', 'polo', 'lightgrey', 'regular', 'חולצת פולו בייסיק Regular Fit', '49.90', 'חולצות/פולו/חולצת-פולו-בייסיק-regular-fit-אפור-בהיר-מלאנז-7770546'],
  ['shirt', 'polo', 'darkgreen', 'regular', 'חולצת פולו בייסיק Regular Fit', '49.90', 'חולצות/פולו/חולצת-פולו-בייסיק-regular-fit-ירוק-כהה-7770546'],
  ['shirt', 'sweatshirt', 'black', 'regular', 'סווטשירט בסיסי גזרת רגולר', '99.90', 'סריגים-ופוטרים/פוטרים/סווטשירט-בסיסי-גזרת-רגולר-שחור-7470640'],
  ['shirt', 'hoodie', 'black', 'regular', 'קפוצ׳ון עם כיס קידמי', '99.90', 'סריגים-ופוטרים/פוטרים/קפוצון-עם-כיס-קידמי-שחור-7470638'],
  ['shirt', 'hoodie', 'beige', 'loose', 'קפוצ׳ון בגזרה משוחררת', '99.90', 'סריגים-ופוטרים/פוטרים/קפוצון-בגזרה-משוחררת-אגוז-7470639'],
  ['shirt', 'knit', 'navy', 'regular', 'סריג צווארון עגול', '99.90', 'סריגים-ופוטרים/סריגים/סריג-צווארון-עגול-נייבי-4070374'],
  ['shirt', 'knit', 'cream', 'regular', 'סריג ארוך חלק', '99.90', 'סריגים-ופוטרים/סריגים/סריג-ארוך-חלק-בז-4070369'],
  ['shirt', 'knit', 'black', 'regular', 'סריג ארוך חלק', '99.90', 'סריגים-ופוטרים/סריגים/סריג-ארוך-חלק-שחור-4070369'],

  ['pants', 'jeans', 'denim', 'slim', 'ג׳ינס בגזרת STRAIGHT SLIM', '189.90', 'גינס/ישר/גינס-בגזרת-straight-slim-דנים-2071297'],
  ['pants', 'jeans', 'grey', 'slim', 'ג׳ינס בגזרת STRAIGHT SLIM', '189.90', 'גינס/ישר/גינס-בגזרת-straight-slim-אפור-2071297'],
  ['pants', 'jeans', 'denimdark', 'regular', 'ג׳ינס בגזרה ישרה', '229.90', 'גינס/ישר/גינס-בגזרה-ישרה-גינס-כחול-שחור-2071369'],
  ['pants', 'jeans', 'black', 'slim', 'ג׳ינס בגזרת SLIM', '189.90', 'גינס/סלים/גינס-בגזרת-slim-שחור-2071353'],
  ['pants', 'jeans', 'white', 'slim', 'ג׳ינס בגזרת SLIM', '189.90', 'גינס/סלים/גינס-בגזרת-slim-אופוויט-2071353'],
  ['pants', 'chinos', 'charcoal', 'regular', 'מכנסיים ארוגים', '59.90', 'מכנסיים/ארוכים/מכנסיים-ארוגים-אנטרציט-3070608'],
  ['pants', 'chinos', 'cream', 'loose', 'מכנסיים מחוייטים עם קפלים', '99.90', 'מכנסיים/ארוכים/מכנסיים-מחוייטים-עם-קפלים-בז-כהה-3t70255'],
  ['pants', 'chinos', 'navy', 'slim', 'מכנס SUPER SLIM', '229.90', 'מכנסיים/ארוכים/מכנס-super-slim-נייבי-3070537'],
  ['pants', 'cargo', 'beige', 'regular', 'מכנסי CARGO JOGGER', '99.90', 'מכנסיים/ארוכים/מכנסי-cargo-jogger-בז-כהה-3070675'],
  ['pants', 'shorts', 'beige', 'regular', 'ברמודה עם טקסטורה', '99.90', 'מכנסיים/קצרים/ברמודה-עם-טקסטורה-אבן-בהיר-3470376'],

  ['jacket', 'overshirt', 'beige', 'regular', 'ג׳קט טקסטורה עם כיס קידמי', '99.90', 'מעילים-וגקטים/גקטים/גקט-טקסטורה-עם-כיס-קידמי-גרייג-1570240'],
  ['jacket', 'overshirt', 'charcoal', 'regular', 'אוברשירט מחוייט עם כיסים', '149.90', 'מעילים-וגקטים/גקטים/אוברשירט-מחוייט-עם-כיסים-פחם-1570196'],
  ['jacket', 'overshirt', 'brown', 'regular', 'חולצת over shirt מבד קורדרוי', '149.90', 'מעילים-וגקטים/גקטים/חולצת-over-shirt-מבד-קורדרוי-חום-כהה-8071239'],
  ['jacket', 'overshirt', 'black', 'regular', 'חולצת over shirt מבד קורדרוי', '149.90', 'מעילים-וגקטים/גקטים/חולצת-over-shirt-מבד-קורדרוי-שחור-8071239'],
  ['jacket', 'bomber', 'beige', 'regular', 'ג׳קט בומבר', '149.90', 'מעילים-וגקטים/גקטים/גקט-בומבר-אגוז-1570222'],
  ['jacket', 'bomber', 'cream', 'regular', 'ג׳קט בומבר', '149.90', 'מעילים-וגקטים/גקטים/גקט-בומבר-גרייג-1570222'],
  ['jacket', 'ziphoodie', 'lightgrey', 'regular', 'עליונית עם רוכסן וקפוצ׳ון', '99.90', 'סריגים-ופוטרים/פוטרים/עליונית-עם-רוכסן-וקפוצון-אפור-מלאנז-7670238'],
  ['jacket', 'ziphoodie', 'black', 'regular', 'עליונית עם רוכסן וקפוצ׳ון', '99.90', 'סריגים-ופוטרים/פוטרים/עליונית-עם-רוכסן-וקפוצון-שחור-7670238'],
  ['jacket', 'cardigan', 'charcoal', 'regular', 'סריג קרדיגן עם רוכסן', '99.90', 'סריגים-ופוטרים/סריגים/סריג-קרדיגן-עם-רוכסן-פחם-4470082'],
  ['jacket', 'puffer', 'black', 'regular', 'מעיל פאף', '149.90', 'מעילים-וגקטים/מעילים/מעיל-פאף-שחור-1670167'],

  ['shoes', 'sneakers', 'white', '', 'סניקרס קלאסי לגברים', '138.93', 'נעליים/סנירקס-קלאסי-לגברים-לבן-f770452'],
  ['shoes', 'sneakers', 'black', '', 'סניקרס קלאסי לגברים', '138.93', 'נעליים/סנירקס-קלאסי-לגברים-שחור-f770452'],
  ['shoes', 'sneakers', 'beige', '', 'סניקרס קלאסי לגברים', '138.93', 'נעליים/סנירקס-קלאסי-לגברים-בז-f770453'],
  ['shoes', 'sneakers', 'grey', '', 'סניקרס קלאסי לגברים', '138.93', 'נעליים/סנירקס-קלאסי-לגברים-אפור-f770453'],
  ['shoes', 'sneakers', 'cream', '', 'סניקרס קנבס לגברים', '138.93', 'נעליים/סניקרס-קנבס-לגברים-אופוויט-f770458'],
  ['shoes', 'boots', 'black', '', 'מגפי צ׳לסי דמוי עור', '194.53', 'נעליים/מגפי-צלסי-דמוי-עור-שחור-f470093'],
  ['shoes', 'loafers', 'black', '', 'נעל אוקספורד דמוי עור', '180.63', 'נעליים/נעל-אוקספורד-דמוי-עור-שחור-f170134'],
  ['shoes', 'loafers', 'camel', '', 'נעלי מוקסין', '180.63', 'נעליים/נעלי-מוקסין-אלון-f270073'],
  ['shoes', 'dress', 'black', '', 'נעליים אלגנטיות דמוי עור', '180.63', 'נעליים/נעליים-אלגנטיות-דמוי-עור-שחור-f170131'],
  ['shoes', 'dress', 'brown', '', 'נעליים אלגנטיות דמוי עור', '180.63', 'נעליים/נעליים-אלגנטיות-דמוי-עור-חום-כהה-f170131'],
];

const TERMINAL_X = [
  ['shirt', 'tee', 'black', 'regular', 'טי שירט בייסיק חלקה, GAP', '55.93', 'gap/Z721146086'],
  ['shirt', 'tee', 'navy', 'regular', 'טי שירט בייסיק חלקה, GAP', '55.93', 'gap/Z721140027'],
  ['shirt', 'tee', 'olive', 'regular', 'טי שירט חלקה, JACK AND JONES', '47.94', 'jack-and-jones/Z087266452'],
  ['shirt', 'longtee', 'lightgrey', 'loose', 'טי שירט שרוול ארוך בגזרה רחבה, ONLY & SONS', '79.90', 'only-and-sons/K268930003'],
  ['shirt', 'sweatshirt', 'lightgrey', 'regular', 'סווטשירט בייסיק חלק, JACK AND JONES', '159.90', 'jack-and-jones/W078020008'],
  ['shirt', 'sweatshirt', 'navy', 'regular', 'סווטשירט בייסיק חלק, JACK AND JONES', '159.90', 'jack-and-jones/W078020001'],

  ['pants', 'jeans', 'denimlight', 'regular', 'מכנסי PHIL, JACK AND JONES', '129.90', 'jack-and-jones/K268590001'],
  ['pants', 'chinos', 'beige', 'regular', 'מכנסי צ׳ינו OG STRAIGHT, AMERICAN EAGLE', '139.95', 'american-eagle/K350605281'],
  ['pants', 'chinos', 'black', 'regular', 'מכנסי צ׳ינו OG STRAIGHT, AMERICAN EAGLE', '139.95', 'american-eagle/K350605064'],
  ['pants', 'chinos', 'camel', 'regular', 'מכנסי צ׳ינו בגזרה רגילה, FUNKY BUDDHA', '199.90', 'funky-buddha/K408630002'],
  ['pants', 'chinos', 'brown', 'regular', 'מכנסי צ׳ינו בגזרה רגילה, FUNKY BUDDHA', '199.90', 'funky-buddha/K408630003'],
  ['pants', 'chinos', 'olive', 'loose', 'מכנסיים ארוכים מחויטים', '99.95', 'terminal-x/R894350002'],

  ['jacket', 'overshirt', 'navy', 'regular', 'ג׳קט בשילוב כיסים', '134.95', 'terminal-x/R817580002'],
  ['jacket', 'overshirt', 'cream', 'regular', 'אוברשירט עם כיסים', '67.96', 'terminal-x/R894360001'],
  ['jacket', 'denimjacket', 'denim', 'regular', 'ז׳קט ג׳ינס עם כפתורים', '174.93', 'terminal-x/K031870002'],
  ['jacket', 'bomber', 'black', 'regular', 'ג׳קט בומבר, JACK AND JONES', '189.90', 'jack-and-jones/K269450001'],
  ['jacket', 'cardigan', 'navy', 'regular', 'קרדיגן סרוג', '135.92', 'terminal-x/R925130002'],

  ['shoes', 'boots', 'brown', '', 'מגפי שרוכים לגברים, JACK AND JONES', '239.90', 'jack-and-jones/K307350002'],
  ['shoes', 'boots', 'camel', '', 'מגפון דגם סתיו, TRAK', '164.93', 'trak/R040866374'],
];

const from = (store, link, rows) =>
  rows.map(([slot, type, color, fit, name, price, page]) => ({ slot, type, color, ...(fit && { fit }), name, store, price, url: link(page) }));

export const PRODUCTS = [
  ...from('Castro', (page) => `https://www.castro.com/${encodeURI(`גברים/${page}`)}`, CASTRO),
  ...from('Terminal X', (page) => `https://www.terminalx.com/brands/${page}`, TERMINAL_X),
];

/** Used when there's no checked product for a piece. */
export const searchLink = (name) => `https://www.google.com/search?q=${encodeURIComponent(`${name} לגבר עד 300 שקל`)}`;
