import type { TranslationTrust } from "./page-translations";

// Initial machine-assisted dawah translations for the eight newest editions.
// Every row stays explicitly pending documented human and scholarly review.
type Locale = "gu" | "kn" | "ml" | "uk" | "pl" | "nl" | "ha" | "am";
type Slug = "quran-first-time" | "tell-family" | "objections";
type Row = { title: string; summary: string; body: string };

export const WORLD_DAWAH_LOCALES: { id: Locale; label: string; dir: "ltr" }[] = [
  { id: "gu", label: "ગુજરાતી", dir: "ltr" },
  { id: "kn", label: "ಕನ್ನಡ", dir: "ltr" },
  { id: "ml", label: "മലയാളം", dir: "ltr" },
  { id: "uk", label: "Українська", dir: "ltr" },
  { id: "pl", label: "Polski", dir: "ltr" },
  { id: "nl", label: "Nederlands", dir: "ltr" },
  { id: "ha", label: "Hausa", dir: "ltr" },
  { id: "am", label: "አማርኛ", dir: "ltr" },
];

const PENDING: Record<Locale, string> = {
  gu: "આ અનુવાદ AIની મદદથી તૈયાર થયો છે અને દસ્તાવેજી માનવ તથા શરઈ સમીક્ષાની રાહ જુએ છે. સંદર્ભો દર્શાવવાથી અનુવાદ માન્ય થતો નથી.",
  kn: "ಈ ಅನುವಾದವನ್ನು AI ಸಹಾಯದಿಂದ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ ಮತ್ತು ದಾಖಲಿತ ಮಾನವ ಹಾಗೂ ಶರಿಅತ್ ಪರಿಶೀಲನೆಗಾಗಿ ಕಾಯುತ್ತಿದೆ. ಮೂಲಗಳ ಉಲ್ಲೇಖ ಅನುಮೋದನೆಯಲ್ಲ.",
  ml: "ഈ വിവർത്തനം AI സഹായത്തോടെ തയ്യാറാക്കിയതാണ്; രേഖപ്പെടുത്തിയ മനുഷ്യ-ശറഈ പരിശോധന കാത്തിരിക്കുന്നു. ഉറവിടങ്ങൾ നൽകുന്നത് അംഗീകാരമല്ല.",
  uk: "Цей переклад підготовлено за допомогою ШІ; він очікує задокументованої людської та богословської перевірки. Наявність джерел не є схваленням перекладу.",
  pl: "To tłumaczenie przygotowano z pomocą AI i czeka na udokumentowaną weryfikację przez człowieka oraz uczonego. Podanie źródeł nie oznacza zatwierdzenia.",
  nl: "Deze vertaling is met hulp van AI gemaakt en wacht op gedocumenteerde menselijke en religieus-wetenschappelijke controle. Bronvermelding is geen goedkeuring.",
  ha: "An shirya wannan fassara da taimakon AI; tana jiran tabbataccen bita daga mutum da malamin addini. Ambaton madogarai ba amincewa ba ne.",
  am: "ይህ ትርጉም በAI እገዛ የተዘጋጀ ሲሆን በሰነድ የተረጋገጠ የሰው እና የሸሪዓ ምሁር ግምገማ ይጠብቃል። ምንጮችን መጥቀስ ማጽደቅ አይደለም።",
};

export { PENDING as WORLD_DAWAH_PENDING };

const DATA: Record<Locale, Record<Slug, Row>> = {
  gu: {
    "quran-first-time": { title: "પહેલી વાર કુરાન", summary: "કુરાનને સમજવાની શાંત શરૂઆત: અર્થ-અનુવાદ પસંદ કરો અને આયતો સંદર્ભમાં વાંચો.", body: `ક્યાંથી શરૂ કરવું?
અલ-ફાતિહા (1), યૂસુફ (12), મર્યમ (19), અર-રહમાન (55) અને છેલ્લા જુઝની સૂરતોથી શરૂ કરી શકો. આ સૂચન છે, ફરજિયાત ક્રમ નથી.

અનુવાદ પસંદ કરવો
અનુવાદ અરબી લખાણના અર્થની માનવ સમજૂતી છે, કુરાનનું મૂળ લખાણ નથી. જાણીતા અનુવાદકનો અનુવાદ લો અને મુશ્કેલ આયત માટે વિશ્વસનીય તફસીર તથા લાયક શિક્ષકની મદદ લો.

સંદર્ભ પહેલાં
આયતની આગળ-પાછળ વાંચો. કોઈ એક વાક્ય પરથી નિર્ણય ન લો; પ્રશ્ન લખી રાખો.

નિયમિત વાંચન
રોજ થોડું વાંચો અને વિચાર કરો (38:29). ન જાણતા હો તો જ્ઞાનીઓને પૂછો (16:43). આ વાંચન માર્ગદર્શન છે, ફતવો નથી.` },
    "tell-family": { title: "પરિવારને કેવી રીતે કહું?", summary: "માતા-પિતાનો આદર અને સલામતીને પ્રાથમિકતા આપતી શાંત વાતચીત.", body: `સમય સમજદારીથી પસંદ કરો
ઇસ્લામ સ્વીકારવા માટે જાહેર ઘોષણા જરૂરી નથી. જોખમ હોય તો ઉતાવળ ન કરો અને લાયક વિદ્વાનને પૂછો.

ભલાઈ અને આદર
ધર્મમાં મતભેદ હોય તો પણ કુરાન માતા-પિતા સાથે ભલાઈથી રહેવાનું કહે છે (31:14–15).

શું કહી શકો?
"મેં વિચારીને ઇસ્લામ પસંદ કર્યો છે. તમારા માટેનો મારો પ્રેમ બદલાયો નથી." તેમને પ્રશ્ન પૂછવાનો સમય આપો; પહેલી વાતને ચર્ચા કે હુમલામાં ન ફેરવો.

ધમકી હોય તો
હિંસા કે ઘરમાંથી કાઢવાની ધમકી હોય તો સુરક્ષિત જગ્યા અને વિશ્વસનીય સ્થાનિક મદદ શોધો; તાત્કાલિક જોખમમાં કટોકટી સેવાનો સંપર્ક કરો.` },
    objections: { title: "ઇસ્લામ વિશે પ્રશ્નો અને વાંધાઓ", summary: "શ્રદ્ધા, ગ્રંથો અને સમાજ વિશેના પ્રશ્નોને સ્ત્રોતો સાથે સમજવાનો નકશો.", body: `અલ્લાહ અને શ્રદ્ધા
પહેલાં તમારો પ્રશ્ન સ્પષ્ટ કરો. ઇસ્લામ વિચાર કરવા બોલાવે છે; ઇબાદત માણસના ભલા માટે છે, અલ્લાહને તેની જરૂર નથી (35:15).

કુરાન અને સુન્નત
આયતનો અર્થ અને બદલાઈ શકે તેવો વૈજ્ઞાનિક સિદ્ધાંત અલગ રાખો. હદીસમાં સનદ અને વિદ્વાનોની તપાસ જુઓ.

શરીઅત અને સમાજ
સ્ત્રી, જિહાદ, ગુલામીનો ઇતિહાસ અને ઇર્તિદાદ જેવા પ્રશ્નોમાં ગ્રંથ, ઇતિહાસ અને ફિકહની વિગત જરૂરી છે. આ પૃષ્ઠ ધમકી કે હિંસાનું સમર્થન નથી.

સંવાદ
ધર્મમાં જબરદસ્તી નથી (2:256). ચોક્કસ મુદ્દા માટે નિષ્ણાતને પૂછો.` },
  },
  kn: {
    "quran-first-time": { title: "ಮೊದಲ ಬಾರಿಗೆ ಕುರ್‌ಆನ್", summary: "ಅರ್ಥಾನುವಾದ ಆಯ್ಕೆ ಮತ್ತು ಸಂದರ್ಭದೊಂದಿಗೆ ಓದುವ ಶಾಂತ ಆರಂಭ.", body: `ಎಲ್ಲಿ ಆರಂಭಿಸಬೇಕು?
ಅಲ್-ಫಾತಿಹಾ (1), ಯೂಸುಫ್ (12), ಮರ್ಯಮ್ (19), ಅರ್-ರಹ್ಮಾನ್ (55) ಮತ್ತು ಕೊನೆಯ ಜುಝ್‌ನ ಸೂರಾಗಳಿಂದ ಆರಂಭಿಸಬಹುದು. ಇದು ಸಲಹೆ ಮಾತ್ರ.

ಅನುವಾದ
ಅನುವಾದವು ಅರ್ಥದ ಮಾನವ ವಿವರಣೆ, ಕುರ್‌ಆನ್‌ನ ಮೂಲ ಪಠ್ಯವಲ್ಲ. ಕಷ್ಟದ ಆಯತ್‌ಗೆ ವಿಶ್ವಾಸಾರ್ಹ ತಫ್ಸೀರ್ ಮತ್ತು ಅರ್ಹ ಶಿಕ್ಷಕರ ಸಹಾಯ ಪಡೆಯಿರಿ.

ಸಂದರ್ಭ
ಹಿಂದಿನ ಮತ್ತು ಮುಂದಿನ ಆಯತ್‌ಗಳನ್ನು ಓದಿ; ಒಂದು ವಾಕ್ಯದಿಂದ ತೀರ್ಮಾನಿಸಬೇಡಿ.

ನಿರಂತರ ಓದು
ಚಿಂತನೆ ಮಾಡಿ (38:29); ತಿಳಿಯದಿದ್ದರೆ ಜ್ಞಾನಿಗಳನ್ನು ಕೇಳಿ (16:43). ಇದು ಫತ್ವಾ ಅಲ್ಲ.` },
    "tell-family": { title: "ಕುಟುಂಬಕ್ಕೆ ಹೇಗೆ ಹೇಳಲಿ?", summary: "ತಂದೆ-ತಾಯಿಯ ಗೌರವ ಮತ್ತು ಸುರಕ್ಷತೆಗೆ ಆದ್ಯತೆ ನೀಡುವ ಶಾಂತ ಮಾತುಕತೆ.", body: `ಸಮಯವನ್ನು ಜಾಣ್ಮೆಯಿಂದ ಆರಿಸಿ
ಸಾರ್ವಜನಿಕ ಘೋಷಣೆ ಅಗತ್ಯವಿಲ್ಲ. ಅಪಾಯವಿದ್ದರೆ ಆತುರಪಡಬೇಡಿ; ಅರ್ಹ ವಿದ್ವಾಂಸರನ್ನು ಕೇಳಿ.

ಸದ್ವರ್ತನೆ
ಧರ್ಮದಲ್ಲಿ ಭಿನ್ನಾಭಿಪ್ರಾಯವಿದ್ದರೂ ತಂದೆ-ತಾಯಿಯೊಂದಿಗೆ ಒಳ್ಳೆಯ ರೀತಿಯಲ್ಲಿ ಇರಿ (31:14–15).

ಏನು ಹೇಳಬಹುದು?
"ನಾನು ಯೋಚಿಸಿ ಇಸ್ಲಾಂ ಆರಿಸಿಕೊಂಡಿದ್ದೇನೆ. ನಿಮ್ಮ ಮೇಲಿನ ಪ್ರೀತಿ ಬದಲಾಗಿಲ್ಲ." ಪ್ರಶ್ನೆ ಕೇಳಲು ಸಮಯ ಕೊಡಿ.

ಬೆದರಿಕೆ ಇದ್ದರೆ
ಹಿಂಸೆ ಅಥವಾ ಮನೆಯಿಂದ ಹೊರಹಾಕುವ ಬೆದರಿಕೆ ಇದ್ದರೆ ಸುರಕ್ಷಿತ ಸ್ಥಳ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಸ್ಥಳೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ; ತುರ್ತು ಸೇವೆಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.` },
    objections: { title: "ಇಸ್ಲಾಂ ಕುರಿತ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಆಕ್ಷೇಪಗಳು", summary: "ನಂಬಿಕೆ, ಗ್ರಂಥಗಳು ಮತ್ತು ಸಮಾಜದ ಪ್ರಶ್ನೆಗಳನ್ನು ಮೂಲಗಳೊಂದಿಗೆ ತಿಳಿಯುವ ನಕ್ಷೆ.", body: `ಅಲ್ಲಾಹ್ ಮತ್ತು ನಂಬಿಕೆ
ಮೊದಲು ಪ್ರಶ್ನೆಯನ್ನು ಸ್ಪಷ್ಟಪಡಿಸಿ. ಆರಾಧನೆ ಮನುಷ್ಯನ ಒಳಿತಿಗಾಗಿ; ಅಲ್ಲಾಹನಿಗೆ ಅದರ ಅಗತ್ಯವಿಲ್ಲ (35:15).

ಕುರ್‌ಆನ್ ಮತ್ತು ಸುನ್ನತ್
ಆಯತ್‌ನ ಅರ್ಥ ಮತ್ತು ಬದಲಾಗಬಹುದಾದ ವೈಜ್ಞಾನಿಕ ಸಿದ್ಧಾಂತವನ್ನು ಬೇರ್ಪಡಿಸಿ. ಹದೀಸ್‌ನ ಸನದ್ ಮತ್ತು ವಿದ್ವಾಂಸರ ಪರಿಶೀಲನೆ ನೋಡಿ.

ಶರೀಅತ್ ಮತ್ತು ಸಮಾಜ
ಮಹಿಳೆ, ಜಿಹಾದ್, ಗುಲಾಮಗಿರಿಯ ಇತಿಹಾಸ, ಇರ್ತಿದಾದ್ ಪ್ರಶ್ನೆಗಳಿಗೆ ಗ್ರಂಥ, ಇತಿಹಾಸ ಮತ್ತು ಫಿಕ್ಹ್ ವಿವರ ಬೇಕು. ಈ ಪುಟ ಹಿಂಸೆಗೆ ಸಮರ್ಥನೆಯಲ್ಲ.

ಸಂವಾದ
ಧರ್ಮದಲ್ಲಿ ಬಲವಂತವಿಲ್ಲ (2:256). ನಿರ್ದಿಷ್ಟ ವಿಷಯಕ್ಕೆ ತಜ್ಞರನ್ನು ಕೇಳಿ.` },
  },
  ml: {
    "quran-first-time": { title: "ആദ്യമായി ഖുർആൻ", summary: "അർഥവിവർത്തനം തിരഞ്ഞെടുത്ത് ആയത്തുകൾ സന്ദർഭത്തോടെ വായിക്കാനുള്ള ശാന്തമായ തുടക്കം.", body: `എവിടെ തുടങ്ങാം?
അൽ-ഫാതിഹ (1), യൂസുഫ് (12), മർയം (19), അർ-റഹ്മാൻ (55), അവസാന ജുസ്ഇലെ സൂറകൾ എന്നിവയിൽ തുടങ്ങാം. ഇത് നിർദേശം മാത്രം.

വിവർത്തനം
വിവർത്തനം അർഥത്തിന്റെ മനുഷ്യ വിശദീകരണമാണ്, ഖുർആനിന്റെ മൂലപാഠമല്ല. പ്രയാസമുള്ള ആയത്തിന് വിശ്വസനീയ തഫ്സീറും യോഗ്യനായ അധ്യാപകനും സഹായിക്കും.

സന്ദർഭം
മുമ്പും ശേഷവുമുള്ള ആയത്തുകൾ വായിക്കുക; ഒരു വാചകം കൊണ്ട് വിധിക്കരുത്.

തുടർ വായന
ചിന്തിക്കുക (38:29); അറിയില്ലെങ്കിൽ അറിവുള്ളവരോട് ചോദിക്കുക (16:43). ഇത് ഫത്‌വയല്ല.` },
    "tell-family": { title: "കുടുംബത്തോട് എങ്ങനെ പറയും?", summary: "മാതാപിതാക്കളോടുള്ള ആദരവും സുരക്ഷയും മുൻനിർത്തിയുള്ള ശാന്തമായ സംസാരം.", body: `സമയം വിവേകത്തോടെ
പരസ്യ പ്രഖ്യാപനം ആവശ്യമില്ല. അപകടമുണ്ടെങ്കിൽ തിടുക്കം വേണ്ട; യോഗ്യനായ പണ്ഡിതനോട് ചോദിക്കുക.

നന്മയും ആദരവും
മതത്തിൽ ഭിന്നതയുണ്ടെങ്കിലും മാതാപിതാക്കളോട് നല്ല നിലയിൽ പെരുമാറുക (31:14–15).

എന്ത് പറയാം?
"ആലോചിച്ചാണ് ഞാൻ ഇസ്‌ലാം തിരഞ്ഞെടുത്തത്. നിങ്ങളോടുള്ള സ്നേഹം മാറിയിട്ടില്ല." ചോദ്യങ്ങൾക്ക് സമയം നൽകുക.

ഭീഷണിയുണ്ടെങ്കിൽ
അക്രമമോ വീട്ടിൽ നിന്ന് പുറത്താക്കലോ ഭീഷണിയുണ്ടെങ്കിൽ സുരക്ഷിത സ്ഥലവും വിശ്വസ്ത പ്രാദേശിക സഹായവും തേടുക; അടിയന്തര സേവനങ്ങളെ ബന്ധപ്പെടുക.` },
    objections: { title: "ഇസ്‌ലാമിനെക്കുറിച്ചുള്ള ചോദ്യങ്ങളും വിമർശനങ്ങളും", summary: "വിശ്വാസം, ഗ്രന്ഥങ്ങൾ, സമൂഹം എന്നിവയെക്കുറിച്ചുള്ള ചോദ്യങ്ങൾ ഉറവിടങ്ങളോടെ.", body: `അല്ലാഹുവും വിശ്വാസവും
ആദ്യം ചോദ്യം വ്യക്തമാക്കുക. ആരാധന മനുഷ്യന്റെ നന്മയ്ക്കാണ്; അല്ലാഹുവിന് അത് ആവശ്യമില്ല (35:15).

ഖുർആനും സുന്നത്തും
ആയത്തിന്റെ അർഥവും മാറാവുന്ന ശാസ്ത്രീയ സിദ്ധാന്തവും വേർതിരിക്കുക. ഹദീസിന്റെ സനദും പണ്ഡിത പരിശോധനയും നോക്കുക.

ശരീഅത്തും സമൂഹവും
സ്ത്രീ, ജിഹാദ്, അടിമത്ത ചരിത്രം, ഇർതിദാദ് എന്നിവയ്ക്ക് ഗ്രന്ഥ-ചരിത്ര-ഫിഖ്ഹ് വിശദാംശങ്ങൾ വേണം. ഈ പേജ് അക്രമത്തിനുള്ള ന്യായീകരണമല്ല.

സംവാദം
മതത്തിൽ നിർബന്ധമില്ല (2:256). നിർദിഷ്ട വിഷയത്തിന് വിദഗ്ധനോട് ചോദിക്കുക.` },
  },
  uk: {
    "quran-first-time": { title: "Коран уперше", summary: "Спокійний початок: вибір перекладу смислів і читання аятів у контексті.", body: `З чого почати?
Можна почати з аль-Фатіхи (1), Юсуфа (12), Марʼям (19), ар-Рахмана (55) та сур останнього джузу. Це порада, а не обовʼязковий порядок.

Вибір перекладу
Переклад — це людське пояснення смислів арабського тексту, а не сам Коран. Обирайте відомого перекладача; для складних аятів звертайтеся до надійного тафсиру та кваліфікованого вчителя.

Спершу контекст
Читайте аяти до і після. Не робіть висновків з одного речення — запишіть питання.

Регулярне читання
Коран закликає до роздумів (38:29); питайте знаючих, якщо не знаєте (16:43). Це порада для читання, а не фетва.` },
    "tell-family": { title: "Як сказати родині?", summary: "Спокійна розмова з повагою до батьків і пріоритетом безпеки.", body: `Обирайте час мудро
Публічне оголошення не потрібне. Якщо є реальна небезпека, не поспішайте й порадьтеся з кваліфікованим ученим.

Доброта і повага
Коран велить добре ставитися до батьків навіть за розбіжностей у вірі (31:14–15).

Що можна сказати?
«Я довго шукав відповіді й після роздумів обрав іслам. Моя любов до вас не змінилася». Дайте їм час на запитання; не перетворюйте першу розмову на суперечку.

Якщо є погрози
Якщо погрожують насильством чи вигнанням з дому, шукайте безпечне місце й надійну місцеву допомогу; за безпосередньої небезпеки звертайтеся до екстрених служб.` },
    objections: { title: "Питання та заперечення щодо ісламу", summary: "Карта питань про віру, тексти та суспільство з посиланням на джерела.", body: `Аллах і віра
Спершу уточніть своє питання. Поклоніння — для блага людини; Аллах його не потребує (35:15).

Коран і Сунна
Відрізняйте зміст аята від сучасного тлумачення та наукової теорії, що може змінитися. У хадисах дивіться на існад і висновки знавців.

Шаріат і суспільство
Питання про жінок, джихад, історію рабства й віровідступництво потребують деталей текстів, історії та фікху. Ця сторінка не виправдовує погроз чи насильства.

Діалог
У релігії немає примусу (2:256). З конкретним питанням звертайтеся до фахівця.` },
  },
  pl: {
    "quran-first-time": { title: "Koran po raz pierwszy", summary: "Spokojny początek: wybór przekładu znaczeń i czytanie wersetów w kontekście.", body: `Od czego zacząć?
Można zacząć od al-Fatihy (1), Jusufa (12), Marjam (19), ar-Rahmana (55) i sur ostatniego dżuzu. To sugestia, nie obowiązkowa kolejność.

Wybór przekładu
Przekład to ludzkie objaśnienie znaczeń arabskiego tekstu, a nie sam Koran. Wybierz znanego tłumacza; przy trudnych wersetach sięgnij po rzetelny tafsir i wykwalifikowanego nauczyciela.

Najpierw kontekst
Czytaj wersety przed i po. Nie wyciągaj wniosków z jednego zdania — zapisz pytanie.

Regularna lektura
Koran zachęca do rozważania (38:29); pytaj wiedzących, gdy nie wiesz (16:43). To wskazówka do czytania, nie fatwa.` },
    "tell-family": { title: "Jak powiedzieć rodzinie?", summary: "Spokojna rozmowa z szacunkiem dla rodziców i bezpieczeństwem na pierwszym miejscu.", body: `Wybierz czas z rozwagą
Publiczne ogłoszenie nie jest potrzebne. Jeśli grozi ci niebezpieczeństwo, nie spiesz się i poradź się wykwalifikowanego uczonego.

Dobroć i szacunek
Koran nakazuje dobre traktowanie rodziców nawet przy różnicy wiary (31:14–15).

Co można powiedzieć?
„Długo szukałem odpowiedzi i po namyśle wybrałem islam. Moja miłość do was się nie zmieniła”. Daj im czas na pytania; nie zamieniaj pierwszej rozmowy w spór.

Gdy pojawiają się groźby
Przy groźbach przemocy lub wyrzucenia z domu szukaj bezpiecznego miejsca i zaufanej lokalnej pomocy; w bezpośrednim zagrożeniu dzwoń po służby ratunkowe.` },
    objections: { title: "Pytania i zarzuty wobec islamu", summary: "Mapa pytań o wiarę, teksty i społeczeństwo z odwołaniem do źródeł.", body: `Bóg i wiara
Najpierw doprecyzuj pytanie. Kult służy dobru człowieka; Bóg go nie potrzebuje (35:15).

Koran i Sunna
Odróżniaj znaczenie wersetu od współczesnej interpretacji i zmiennej teorii naukowej. Przy hadisach sprawdzaj isnad i ocenę znawców.

Szariat i społeczeństwo
Pytania o kobiety, dżihad, historię niewolnictwa i apostazję wymagają szczegółów tekstów, historii i fikhu. Ta strona nie usprawiedliwia gróźb ani przemocy.

Dialog
Nie ma przymusu w religii (2:256). W konkretnej sprawie zapytaj specjalistę.` },
  },
  nl: {
    "quran-first-time": { title: "De Koran voor het eerst", summary: "Een rustige start: een vertaling van de betekenissen kiezen en verzen in context lezen.", body: `Waar begin je?
Je kunt beginnen met al-Fatiha (1), Yusuf (12), Maryam (19), ar-Rahman (55) en de soera's van het laatste deel. Dit is een suggestie, geen verplichte volgorde.

Een vertaling kiezen
Een vertaling is een menselijke uitleg van de betekenis van de Arabische tekst, niet de Koran zelf. Kies een bekende vertaler; raadpleeg bij moeilijke verzen een betrouwbare tafsir en een bevoegde leraar.

Eerst de context
Lees de verzen ervoor en erna. Trek geen conclusie uit één zin — noteer je vraag.

Regelmatig lezen
De Koran nodigt uit tot nadenken (38:29); vraag het aan wie kennis heeft (16:43). Dit is leesbegeleiding, geen fatwa.` },
    "tell-family": { title: "Hoe vertel ik het mijn familie?", summary: "Een rustig gesprek met respect voor ouders en veiligheid voorop.", body: `Kies het moment wijs
Een openbare aankondiging is niet nodig. Is er echt gevaar, haast je dan niet en raadpleeg een bevoegde geleerde.

Goedheid en respect
De Koran draagt op ouders goed te behandelen, ook bij verschil in geloof (31:14–15).

Wat kun je zeggen?
"Ik heb lang naar antwoorden gezocht en na nadenken voor de islam gekozen. Mijn liefde voor jullie is niet veranderd." Geef ruimte voor vragen; maak van het eerste gesprek geen debat.

Bij bedreiging
Bij dreiging met geweld of uit huis zetten: zoek een veilige plek en betrouwbare hulp in de buurt; bel bij direct gevaar de hulpdiensten.` },
    objections: { title: "Vragen en bezwaren over de islam", summary: "Een kaart van vragen over geloof, teksten en samenleving, met bronnen.", body: `God en geloof
Maak eerst je vraag helder. Aanbidding is tot nut van de mens; God heeft haar niet nodig (35:15).

Koran en Soenna
Onderscheid de betekenis van een vers van moderne uitleg en veranderlijke wetenschappelijke theorie. Kijk bij hadith naar de isnad en het oordeel van kenners.

Sharia en samenleving
Vragen over vrouwen, jihad, de geschiedenis van slavernij en afvalligheid vragen om details uit teksten, geschiedenis en fiqh. Deze pagina rechtvaardigt geen bedreiging of geweld.

Dialoog
Er is geen dwang in de godsdienst (2:256). Vraag een specialist om een concreet vraagstuk.` },
  },
  ha: {
    "quran-first-time": { title: "Alƙur'ani a karon farko", summary: "Fara cikin nutsuwa: zaɓar fassarar ma'anoni da karanta ayoyi a cikin mahallinsu.", body: `Daga ina zan fara?
Za ka iya farawa da al-Fatiha (1), Yusuf (12), Maryam (19), ar-Rahman (55) da surorin izu na ƙarshe. Wannan shawara ce, ba tsari na wajibi ba.

Zaɓar fassara
Fassara bayanin ɗan adam ne na ma'anonin rubutun Larabci, ba Alƙur'ani kansa ba. Zaɓi sanannen mai fassara; ga aya mai wuya, nemi tafsiri amintacce da malami ƙwararre.

Mahalli da farko
Karanta ayoyin da ke gaba da baya. Kada ka yanke hukunci daga jimla ɗaya — rubuta tambayarka.

Karatu akai-akai
Alƙur'ani yana kira zuwa tunani (38:29); ka tambayi masu ilimi idan ba ka sani ba (16:43). Wannan jagorar karatu ce, ba fatawa ba.` },
    "tell-family": { title: "Yaya zan gaya wa iyalina?", summary: "Tattaunawa cikin nutsuwa tare da girmama iyaye da fifita tsaro.", body: `Zaɓi lokaci da hikima
Ba dole ba ne ka yi sanarwa a bainar jama'a. Idan akwai haɗari, kada ka yi gaggawa; tambayi malami ƙwararre.

Kyautatawa da girmamawa
Alƙur'ani ya umarci kyautata wa iyaye ko da an saɓa a addini (31:14–15).

Me za ka iya cewa?
"Na daɗe ina neman amsoshi, kuma bayan tunani na zaɓi Musulunci. Ƙaunata gare ku ba ta canja ba." Ba su lokacin yin tambayoyi; kada ka mayar da tattaunawar farko jayayya.

Idan akwai barazana
Idan ana barazanar tashin hankali ko kora daga gida, nemi wuri mai aminci da taimakon gida amintacce; a haɗari na gaggawa, kira ma'aikatan agajin gaggawa.` },
    objections: { title: "Tambayoyi da ƙalubale game da Musulunci", summary: "Taswirar tambayoyi kan imani, nassoshi da al'umma tare da madogarai.", body: `Allah da imani
Da farko fayyace tambayarka. Ibada don amfanin bawa ce; Allah ba ya bukatarta (35:15).

Alƙur'ani da Sunna
Bambanta ma'anar aya da fassarar zamani ko ka'idar kimiyya mai iya canzawa. A hadisi, duba isnadi da hukuncin malaman hadisi.

Shari'a da al'umma
Tambayoyi kan mata, jihadi, tarihin bauta da ridda suna bukatar cikakken bayanin nassoshi, tarihi da fiƙihu. Wannan shafi ba hujjar barazana ko tashin hankali ba ne.

Tattaunawa
Babu tilastawa a addini (2:256). Tambayi ƙwararre game da takamaiman batu.` },
  },
  am: {
    "quran-first-time": { title: "ቁርኣንን ለመጀመሪያ ጊዜ", summary: "የትርጉም ምርጫና አንቀጾችን በዐውዳቸው ማንበብ — የተረጋጋ ጅምር።", body: `ከየት ልጀምር?
በአል-ፋቲሓ (1)፣ ዩሱፍ (12)፣ መርየም (19)፣ አር-ረሕማን (55) እና በመጨረሻው ጁዝ ሱራዎች መጀመር ይቻላል። ይህ ምክር እንጂ ግዴታ ቅደም ተከተል አይደለም።

ትርጉም መምረጥ
ትርጉም የዐረብኛውን ጽሑፍ ትርጉም የሰው ማብራሪያ እንጂ ቁርኣኑ ራሱ አይደለም። ለከባድ አንቀጽ ታማኝ ተፍሲርና ብቁ መምህር ይጠቀሙ።

መጀመሪያ ዐውድ
ከአንቀጹ በፊትና በኋላ ያሉትን ያንብቡ፤ ከአንድ ዓረፍተ ነገር ፍርድ አይስጡ።

የዘወትር ንባብ
ቁርኣን ወደ ማስተንተን ይጠራል (38:29)፤ ካላወቁ ዐዋቂዎችን ይጠይቁ (16:43)። ይህ የንባብ መመሪያ እንጂ ፈትዋ አይደለም።` },
    "tell-family": { title: "ለቤተሰቤ እንዴት ልንገር?", summary: "ወላጆችን የሚያከብርና ደህንነትን የሚያስቀድም የተረጋጋ ውይይት።", body: `ጊዜውን በጥበብ ይምረጡ
ይፋዊ ማስታወቂያ አያስፈልግም። እውነተኛ አደጋ ካለ አይቸኩሉ፤ ብቁ ዓሊምን ያማክሩ።

መልካምነትና አክብሮት
በሃይማኖት ቢለያዩም ቁርኣን ወላጆችን በመልካም መያዝን ያዛል (31:14–15)።

ምን ማለት ይቻላል?
"መልስ ስፈልግ ቆይቼ ካሰብኩበት በኋላ እስልምናን መርጫለሁ። ለእናንተ ያለኝ ፍቅር አልተለወጠም።" ለጥያቄ ጊዜ ይስጧቸው።

ዛቻ ካለ
የጥቃት ወይም ከቤት የማስወጣት ዛቻ ካለ ደህንነቱ የተጠበቀ ቦታና ታማኝ የአካባቢ እርዳታ ይፈልጉ፤ በአስቸኳይ አደጋ የድንገተኛ አገልግሎትን ያግኙ።` },
    objections: { title: "ስለ እስልምና ጥያቄዎችና ተቃውሞዎች", summary: "ስለ እምነት፣ ጽሑፎችና ማኅበረሰብ ጥያቄዎችን ከምንጮች ጋር የሚያሳይ ካርታ።", body: `አላህና እምነት
መጀመሪያ ጥያቄዎን ያብራሩ። አምልኮ ለሰው ጥቅም ነው፤ አላህ አያስፈልገውም (35:15)።

ቁርኣንና ሱንና
የአንቀጹን ትርጉም ከዘመናዊ ትርጓሜና ሊለወጥ ከሚችል ሳይንሳዊ ንድፈ ሐሳብ ይለዩ። በሐዲስ ኢስናድንና የዐዋቂዎችን ፍርድ ይመልከቱ።

ሸሪዓና ማኅበረሰብ
ስለ ሴቶች፣ ጂሃድ፣ የባርነት ታሪክና ክህደት ጥያቄዎች የጽሑፍ፣ የታሪክና የፊቅህ ዝርዝር ይፈልጋሉ። ይህ ገጽ ለዛቻ ወይም ለጥቃት ማመካኛ አይደለም።

ውይይት
በሃይማኖት ማስገደድ የለም (2:256)። ለተለየ ጉዳይ ባለሙያን ይጠይቁ።` },
  },
};

export const WORLD_DAWAH_TRANSLATIONS = Object.entries(DATA).flatMap(([locale, pages]) =>
  Object.entries(pages).map(([slug, text]) => ({
    slug, locale, ...text,
    reviewNote: PENDING[locale as Locale],
    trust: { translator: "", reviewer: "", reviewedAt: "", certainty: "informational", sources: 0 } satisfies TranslationTrust,
  })),
);
