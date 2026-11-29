import type { TranslationTrust } from "./page-translations";
import { WORLD_DAWAH_LOCALES, WORLD_DAWAH_PENDING } from "./world-dawah-translations";

type Locale = (typeof WORLD_DAWAH_LOCALES)[number]["id"];
type Slug = "patience" | "fasting" | "battles" | "ghurba";
type Text = { title: string; summary: string; body: string };

// Educational translation drafts, not fatwas or documented review approvals.
const DATA: Record<Locale, Record<Slug, Text>> = {
  gu: {
    patience: {
      title: "મુશ્કેલીમાં સબર", summary: "દુઃખનો સામનો અને ધીરજ, સલામતી કે સારવારને અવગણ્યા વિના.",
      body: `સબરનો અર્થ
સબર એટલે અલ્લાહની આજ્ઞામાં સ્થિર રહેવું, પાપથી બચવું અને યોગ્ય પ્રયત્નો સાથે મુશ્કેલીનો સામનો કરવો. તેનો અર્થ પીડા ન અનુભવવી કે લાગણીઓ દબાવવી નથી. કુરાન સબર અને નમાઝ દ્વારા મદદ માગવાનું કહે છે (2:153) અને સબર કરનારાઓ માટે મહાન પુરસ્કાર જણાવે છે (39:10).

દુઃખ અને ઈમાન
પોતાના પુત્ર ઇબ્રાહીમના અવસાન સમયે નબી રડ્યા અને સમજાવ્યું કે આંખ આંસુ વહાવે છે, હૃદય દુઃખી થાય છે, પણ અમે અમારા રબને ગમે તે જ કહીએ છીએ (સહીહ અલ-બુખારી 1303). દુઆ અને સહાય માગવી સબરની વિરુદ્ધ નથી. દરેક આફતનું કારણ આપણે ચોક્કસ કહી શકતા નથી; મુશ્કેલી અલ્લાહ તમને ધિક્કારે છે તેનો પુરાવો નથી.

નાના પગલાં
ક્ષમતા મુજબ નમાઝ પઢો, સાચા દિલથી દુઆ કરો અને વિશ્વાસપાત્ર વ્યક્તિ સાથે વાત કરો. આરામ, સારવાર અને નિષ્ણાતની મદદ લો. આફત વખતે “અમે અલ્લાહના છીએ અને તેની તરફ પાછા ફરીશું” કહી શકો (2:156). ઉપયોગી નાનું પગલું લખવું વ્યવહારુ સૂચન છે, ખાસ ફરજિયાત ઇબાદત નથી.

સબર એટલે હિંસા સ્વીકારવી નહીં
અત્યાચાર સહન કરતા રહેવું, સારવાર છોડવી કે પોતાના હક વિશે ચૂપ રહેવું જરૂરી નથી. રક્ષણ શોધો; તાત્કાલિક જોખમમાં સ્થાનિક કટોકટી સેવાનો સંપર્ક કરો. લાંબા સમયનું દુઃખ જીવનને અસર કરે તો માનસિક આરોગ્ય નિષ્ણાતની મદદ લો. આ સામાન્ય માર્ગદર્શન છે; વ્યક્તિગત શરઈ પ્રશ્ન લાયક વિદ્વાનને પૂછો.`,
    },
    fasting: {
      title: "રોઝા અને રમઝાન", summary: "રમઝાનના રોઝા, માન્ય છૂટછાટો અને સુરક્ષિત રીતે શીખવાની શરૂઆત.",
      body: `રોઝા શું છે?
રમઝાનના રોઝા પુખ્ત, સમજદાર અને સક્ષમ મુસ્લિમ પર ફરજ છે, શરઈ છૂટછાટોને ધ્યાનમાં રાખીને. રોઝાની નિયત સાથે સાચી ફજરથી સૂર્યાસ્ત સુધી રોઝો તોડનારી બાબતોથી દૂર રહેવું પડે છે (2:183–187). જાણી જોઈને ખાવું, પીવું અને જાતીય સંભોગ રોઝો તોડે છે. નિયત અને અન્ય વિગત માટે લાયક શિક્ષકને પૂછો.

સહેરી અને ઇફ્તાર
ફજર પહેલાં સહેરી સુન્નત છે (સહીહ અલ-બુખારી 1923); સૂર્યાસ્તની ખાતરી પછી ઇફ્તાર કરો. વિશ્વાસપાત્ર સ્થાનિક સમયપત્રક લો. દિવસ-રાતનું સામાન્ય ચક્ર ન હોય તેવા પ્રદેશોમાં નિષ્ણાતનું માર્ગદર્શન જરૂરી છે. રોઝાના સમયની બહાર પૂરતું પાણી અને યોગ્ય ખોરાક લો; ખરાબ વર્તનથી પણ બચો.

માન્ય છૂટછાટો
બીમારી અને મુસાફરીમાં છૂટછાટ અને પછી કઝાના નિયમો છે (2:184–185). માસિક કે પ્રસૂતિ પછીના રક્તસ્રાવ દરમિયાન સ્ત્રીઓ રોઝા રાખતી નથી અને પછી કઝા કરે છે. ગર્ભાવસ્થા, સ્તનપાન, વૃદ્ધાવસ્થા અને લાંબી બીમારીમાં પરિસ્થિતિ મુજબ વિગત બદલાય છે. કઝા અને ફિદ્યા વિશે વિદ્વાનને તથા આરોગ્યના જોખમ માટે ડૉક્ટરને પૂછો. સક્ષમ વ્યક્તિ માટે ફિદ્યા રોઝાનો મનપસંદ વિકલ્પ નથી.

દવા અને ભૂલથી ખાવું
ભૂલીને ખાધું કે પીધું હોય તો રોઝો ચાલુ રાખો (સહીહ અલ-બુખારી 1933). દવા, ઇન્જેક્શન અને ઇન્હેલર અંગે વિગતો અને મતભેદ છે; જરૂરી સારવાર જાતે બંધ ન કરો.

ધીમે ધીમે શીખો
નમાઝ, કુરાનનું નિયમિત વાંચન અને લોકો પ્રત્યે ભલાઈ જાળવો. આ શરૂઆતનું સામાન્ય માર્ગદર્શન છે, વ્યક્તિગત ફતવો નથી.`,
    },
    battles: {
      title: "સીરતના સંદર્ભમાં ગઝવાઓ", summary: "બદ્ર, ઉહુદ, ખંદક, હુદૈબિયા અને મક્કા વિજય: ઇતિહાસ અને શરઈ હુકમ વચ્ચેનો ભેદ.",
      body: `ગઝવા શું છે?
સીરતના પુસ્તકોમાં સામાન્ય રીતે નબી જોડાયા હોય તેવી યાત્રા અથવા અભિયાનને ગઝવા કહે છે, લડાઈ થઈ હોય કે ન થઈ હોય. તેઓ ન જોડાયા હોય તેવી ટુકડીની યાત્રા સરિય્યા કહેવાય છે. ગણતરીની પદ્ધતિથી સંખ્યા બદલાય છે. મક્કાના અત્યાચાર, મદીનાની હિજરત, સંબંધો અને કરારોના સંદર્ભમાં વાંચો; આ ખુલ્લી હિંસાની મંજૂરી નથી.

ઇતિહાસના તબક્કા
પ્રચલિત સીરત મુજબ બદ્ર હિજરતના બીજા, ઉહુદ ત્રીજા અને ખંદક પાંચમા વર્ષે થયા. આ તારીખો ઐતિહાસિક વર્ણનોમાંથી છે, કુરાનમાં આપેલી તારીખો નથી. કુરાન બદ્રનો ઉલ્લેખ કરે છે (3:123); 3:152 ઉહુદના સંદર્ભમાં સમજાય છે અને 33:9–27 ઘેરાબંધી સાથે સંબંધિત છે. દરેક ઘટનાનાં કારણો અને પરિણામો અલગ તપાસો.

શાંતિ અને કરારો
હુદૈબિયાનો કરાર છઠ્ઠા અને મક્કા વિજય આઠમા હિજરી વર્ષમાં થયો હોવાનું સીરત જણાવે છે. ઘણા મુફસ્સિરો 48:1ના સ્પષ્ટ વિજયને હુદૈબિયા સાથે જોડે છે; અન્ય અર્થઘટનો પણ છે. સીરતમાં ઇબાદત, શિક્ષણ અને કરારોનું પાલન પણ છે. કુરાન અતિરેકથી રોકે છે (2:190); નબીએ યુદ્ધમાં સ્ત્રીઓ અને બાળકોને મારવાની મનાઈ કરી (સહીહ અલ-બુખારી 3015). આ સંદર્ભો યુદ્ધના તમામ નિયમોનું સંપૂર્ણ વર્ણન નથી.

વર્ણનોની તપાસ
આયત, પ્રમાણિત હદીસ અને તપાસ જરૂરી ઐતિહાસિક વર્ણન અલગ રાખો. વાર્તા લોકપ્રિય હોય એટલે સાચી નથી. “અર-રહીક અલ-મખ્તૂમ” જેવા સીરત ગ્રંથથી શરૂ કરી નિષ્ણાત સ્ત્રોતો તપાસો. ઇતિહાસ વ્યક્તિ કે જૂથને યુદ્ધની સત્તા આપતો નથી. આ પરિચય છે, ફતવો કે યુદ્ધની સૂચના નથી.`,
    },
    ghurba: {
      title: "એકલતા વચ્ચે સ્થિરતા, અલગાવ નહીં", summary: "ઇસ્લામ સ્વીકાર્યા પછી એકલતા, પરિવાર સાથે સંબંધ અને સુરક્ષિત સહાય.",
      body: `ગુરબાનો અર્થ
નબીએ જણાવ્યું કે ઇસ્લામ અજાણ્યો બની શરૂ થયો અને ફરી એવો થશે; અજાણ્યા ગણાતા લોકો માટે શુભ સમાચાર છે (સહીહ મુસ્લિમ 145). આ હદીસનો અર્થ દરેક માનસિક એકલતા નથી, ન તો માત્ર લોકો કરતાં જુદા હોવાથી કોઈની શ્રેષ્ઠતા સાબિત થાય છે. મદદ ઓછી હોય ત્યારે ધર્મમાં સ્થિર રહો, પણ સમાજને તુચ્છ ન ગણો; વિગત માટે હદીસની શરહ જુઓ.

નવા મુસ્લિમની એકલતા
આદતો અને સંબંધો બદલાઈ શકે, પણ તરત બધું શીખવું કે પોતાની માન્ય સંસ્કૃતિ છોડવી જરૂરી નથી. ધીમે ધીમે મૂળ બાબતો શીખો અને પોતાની ભાષામાં વિશ્વાસપાત્ર મસ્જિદ કે સુરક્ષિત સાથી શોધો. કુરાન મજાક અને ખરાબ શંકાથી રોકે છે (49:11–12); એકલતાથી બીજાના ઈમાનનો નિર્ણય ન કરો.

પરિવાર અને સારો વ્યવહાર
ધર્મનો ભેદ માતા-પિતાથી સંબંધ તોડવાનું કારણ નથી. શિર્કમાં આજ્ઞા ન માનતા પણ તેમની સાથે ભલાઈથી રહો (31:15). તમારા ધર્મને કારણે તમારી સામે લડતા કે ઘરેથી કાઢતા ન હોય તેમની સાથે ભલાઈ અને ન્યાય કરો (60:8). કામ, અભ્યાસ અને બધા મિત્રોને છોડવું જરૂરી નથી; ચોક્કસ પરિસ્થિતિ વિશે વિદ્વાનને પૂછો.

સલામતી અને સહાય
તમારી ગોપનીયતા અને મર્યાદાનો આદર કરનારને પસંદ કરો. પરિવારથી અલગ થવા, પૈસા આપવા, ખાનગી માહિતી જણાવવા કે અંધ આજ્ઞાપાલન કરવા દબાણ સ્વીકારશો નહીં. જાહેર કરવાથી જોખમ હોય તો લાયક વ્યક્તિ સાથે સુરક્ષિત યોજના બનાવો; તાત્કાલિક જોખમમાં કટોકટી સેવાને બોલાવો. સતત દુઃખ માટે નિષ્ણાત સહાય જરૂરી હોઈ શકે; તે નબળા ઈમાનનો પુરાવો નથી. આ સામાન્ય માર્ગદર્શન છે.`,
    },
  },
  kn: {
    patience: {
      title: "ಕಷ್ಟದ ಸಮಯದಲ್ಲಿ ಸಬ್ರ್", summary: "ದುಃಖವನ್ನು ಎದುರಿಸಿ ಸ್ಥಿರವಾಗಿರುವುದು; ಸುರಕ್ಷತೆ ಮತ್ತು ಚಿಕಿತ್ಸೆಯನ್ನು ಕಡೆಗಣಿಸದೆ.",
      body: `ಸಬ್ರ್ ಎಂದರೇನು?
ಸಬ್ರ್ ಎಂದರೆ ಅಲ್ಲಾಹನ ಆಜ್ಞೆಯಲ್ಲಿ ಸ್ಥಿರತೆ, ಪಾಪದಿಂದ ದೂರವಿರುವುದು ಮತ್ತು ಸೂಕ್ತ ಪ್ರಯತ್ನಗಳೊಂದಿಗೆ ಕಷ್ಟವನ್ನು ಎದುರಿಸುವುದು. ನೋವು ಅನುಭವಿಸದಿರುವುದು ಅಥವಾ ಭಾವನೆಗಳನ್ನು ಒತ್ತಿಹಿಡಿಯುವುದು ಅಲ್ಲ. ಕುರ್‌ಆನ್ ತಾಳ್ಮೆ ಮತ್ತು ನಮಾಝ್ ಮೂಲಕ ಸಹಾಯ ಕೇಳಲು ಹೇಳುತ್ತದೆ (2:153); ತಾಳ್ಮೆಯವರಿಗೆ ದೊಡ್ಡ ಪ್ರತಿಫಲವಿದೆ (39:10).

ದುಃಖ ಮತ್ತು ನಂಬಿಕೆ
ತಮ್ಮ ಮಗ ಇಬ್ರಾಹೀಮ್ ನಿಧನರಾದಾಗ ನಬಿ ಅತ್ತರು; ಕಣ್ಣು ಕಣ್ಣೀರು ಸುರಿಸುತ್ತದೆ, ಹೃದಯ ದುಃಖಿಸುತ್ತದೆ, ಆದರೆ ನಮ್ಮ ಪ್ರಭುವಿಗೆ ಮೆಚ್ಚುವ ಮಾತನ್ನೇ ಹೇಳುತ್ತೇವೆ ಎಂದರು (ಸಹೀಹ್ ಅಲ್-ಬುಖಾರಿ 1303). ದುಆ ಮಾಡುವುದು ಮತ್ತು ನೆರವು ಕೇಳುವುದು ಸಬ್ರ್‌ಗೆ ವಿರುದ್ಧವಲ್ಲ. ಪ್ರತಿಯೊಂದು ವಿಪತ್ತಿನ ಕಾರಣ ನಮಗೆ ಖಚಿತವಾಗಿ ತಿಳಿಯದು; ಕಷ್ಟವು ಅಲ್ಲಾಹ್ ನಿಮ್ಮನ್ನು ದ್ವೇಷಿಸುತ್ತಾನೆ ಎಂಬ ಸಾಕ್ಷಿಯಲ್ಲ.

ಸಣ್ಣ ಹೆಜ್ಜೆಗಳು
ಸಾಧ್ಯವಾದಂತೆ ನಮಾಝ್ ಕಾಪಾಡಿ, ಪ್ರಾಮಾಣಿಕವಾಗಿ ಪ್ರಾರ್ಥಿಸಿ, ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ. ವಿಶ್ರಾಂತಿ, ಚಿಕಿತ್ಸೆ ಮತ್ತು ತಜ್ಞರ ನೆರವು ಪಡೆಯಿರಿ. ವಿಪತ್ತಿನಲ್ಲಿ “ನಾವು ಅಲ್ಲಾಹನಿಗೆ ಸೇರಿದವರು; ಅವನ ಬಳಿಗೆ ಮರಳುತ್ತೇವೆ” ಎನ್ನಬಹುದು (2:156). ಉಪಯುಕ್ತ ಹೆಜ್ಜೆಯನ್ನು ಬರೆದಿಡುವುದು ಪ್ರಾಯೋಗಿಕ ಸಲಹೆ, ವಿಶೇಷ ಕಡ್ಡಾಯ ಆರಾಧನೆಯಲ್ಲ.

ಸಬ್ರ್ ಎಂದರೆ ಹಾನಿಯನ್ನು ಒಪ್ಪಿಕೊಳ್ಳುವುದಲ್ಲ
ಹಿಂಸೆ ಅಥವಾ ದುರುಪಯೋಗದಲ್ಲಿ ಉಳಿಯಬೇಕಾಗಿಲ್ಲ; ಚಿಕಿತ್ಸೆ ಬಿಡುವುದು ಅಥವಾ ನಿಮ್ಮ ಹಕ್ಕಿನ ಬಗ್ಗೆ ಮೌನವಾಗಿರುವುದು ಅಗತ್ಯವಿಲ್ಲ. ರಕ್ಷಣೆ ಪಡೆಯಿರಿ; ತಕ್ಷಣದ ಅಪಾಯದಲ್ಲಿ ಸ್ಥಳೀಯ ತುರ್ತು ಸೇವೆಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ. ದೀರ್ಘ ದುಃಖ ಜೀವನಕ್ಕೆ ಅಡ್ಡಿಯಾದರೆ ಮಾನಸಿಕ ಆರೋಗ್ಯ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ. ಇದು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ; ವೈಯಕ್ತಿಕ ಧಾರ್ಮಿಕ ತೀರ್ಪಿಗೆ ಅರ್ಹ ವಿದ್ವಾಂಸರನ್ನು ಕೇಳಿ.`,
    },
    fasting: {
      title: "ಉಪವಾಸ ಮತ್ತು ರಮಝಾನ್", summary: "ರಮಝಾನ್ ಉಪವಾಸ, ಮಾನ್ಯ ವಿನಾಯಿತಿಗಳು ಮತ್ತು ಸುರಕ್ಷಿತ ಕಲಿಕೆಯ ಪರಿಚಯ.",
      body: `ಉಪವಾಸ ಎಂದರೇನು?
ಧಾರ್ಮಿಕ ವಿನಾಯಿತಿಗಳನ್ನು ಪರಿಗಣಿಸಿ, ಪ್ರೌಢ, ವಿವೇಕವಂತ ಮತ್ತು ಸಮರ್ಥ ಮುಸ್ಲಿಮರಿಗೆ ರಮಝಾನ್ ಉಪವಾಸ ಕಡ್ಡಾಯ. ನಿಯ್ಯತ್‌ನೊಂದಿಗೆ ನಿಜವಾದ ಮುಂಜಾನೆಯಿಂದ ಸೂರ್ಯಾಸ್ತದವರೆಗೆ ಉಪವಾಸ ಮುರಿಯುವ ಕ್ರಿಯೆಗಳಿಂದ ದೂರವಿರಿ (2:183–187). ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ತಿನ್ನುವುದು, ಕುಡಿಯುವುದು ಮತ್ತು ಲೈಂಗಿಕ ಸಂಭೋಗ ಉಪವಾಸ ಮುರಿಯುತ್ತವೆ. ನಿಯ್ಯತ್ ಮತ್ತು ಇತರ ವಿವರಗಳಿಗೆ ಅರ್ಹ ಶಿಕ್ಷಕರನ್ನು ಕೇಳಿ.

ಸಹರಿ ಮತ್ತು ಇಫ್ತಾರ್
ಮುಂಜಾನೆಗೂ ಮುನ್ನ ಸಹರಿ ಸುನ್ನತ್ (ಸಹೀಹ್ ಅಲ್-ಬುಖಾರಿ 1923); ಸೂರ್ಯಾಸ್ತ ಖಚಿತವಾದಾಗ ಇಫ್ತಾರ್ ಮಾಡಿ. ವಿಶ್ವಾಸಾರ್ಹ ಸ್ಥಳೀಯ ವೇಳಾಪಟ್ಟಿ ಬಳಸಿ. ಸಾಮಾನ್ಯ ಹಗಲು-ರಾತ್ರಿ ಚಕ್ರವಿಲ್ಲದ ಪ್ರದೇಶಗಳಿಗೆ ತಜ್ಞರ ಮಾರ್ಗದರ್ಶನ ಬೇಕು. ಉಪವಾಸದ ಹೊರಗಿನ ಸಮಯದಲ್ಲಿ ಸಾಕಷ್ಟು ನೀರು ಮತ್ತು ಸೂಕ್ತ ಆಹಾರ ಪಡೆಯಿರಿ; ಕೆಟ್ಟ ವರ್ತನೆಯಿಂದಲೂ ದೂರವಿರಿ.

ವಿನಾಯಿತಿಗಳು
ಅನಾರೋಗ್ಯ ಮತ್ತು ಪ್ರಯಾಣಕ್ಕೆ ವಿನಾಯಿತಿ ಹಾಗೂ ನಂತರ ಕಝಾ ಮಾಡುವ ನಿಯಮಗಳಿವೆ (2:184–185). ಮಾಸಿಕ ಅಥವಾ ಪ್ರಸವಾನಂತರ ರಕ್ತಸ್ರಾವದ ಸಮಯದಲ್ಲಿ ಉಪವಾಸ ಮಾಡುವುದಿಲ್ಲ; ನಂತರ ಆ ದಿನಗಳನ್ನು ಕಝಾ ಮಾಡಬೇಕು. ಗರ್ಭಿಣಿಯರು, ಹಾಲುಣಿಸುವವರು, ವೃದ್ಧರು ಮತ್ತು ದೀರ್ಘಕಾಲದ ರೋಗಿಗಳು ತಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ತಕ್ಕ ವಿವರಗಳನ್ನು ಕೇಳಬೇಕು. ಕಝಾ ಮತ್ತು ಫಿದ್ಯಾ ಬಗ್ಗೆ ವಿದ್ವಾಂಸರನ್ನು, ಆರೋಗ್ಯದ ಅಪಾಯದ ಬಗ್ಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ. ಉಪವಾಸ ಮಾಡಲು ಸಮರ್ಥರಾದವರಿಗೆ ಫಿದ್ಯಾ ಐಚ್ಛಿಕ ಬದಲಿಯಲ್ಲ.

ಔಷಧಿ ಮತ್ತು ಮರೆತು ತಿನ್ನುವುದು
ಮರೆತು ತಿಂದರೆ ಅಥವಾ ಕುಡಿದರೆ ಉಪವಾಸ ಮುಂದುವರಿಸಿ (ಸಹೀಹ್ ಅಲ್-ಬುಖಾರಿ 1933). ಔಷಧಿ, ಚುಚ್ಚುಮದ್ದು ಮತ್ತು ಇನ್ಹೇಲರ್‌ಗಳಿಗೆ ವಿವರಗಳು ಮತ್ತು ಭಿನ್ನಾಭಿಪ್ರಾಯಗಳಿವೆ; ಅಗತ್ಯ ಚಿಕಿತ್ಸೆಯನ್ನು ಸ್ವತಃ ನಿಲ್ಲಿಸಬೇಡಿ.

ಹಂತ ಹಂತವಾಗಿ ಕಲಿಯಿರಿ
ನಮಾಝ್, ನಿಯಮಿತ ಕುರ್‌ಆನ್ ಓದು ಮತ್ತು ಜನರೊಂದಿಗೆ ಒಳ್ಳೆಯ ವರ್ತನೆ ಕಾಪಾಡಿ. ಇದು ಆರಂಭಿಕ ಸಾಮಾನ್ಯ ಪರಿಚಯ, ವೈಯಕ್ತಿಕ ಫತ್ವಾ ಅಲ್ಲ.`,
    },
    battles: {
      title: "ಸೀರತ್‌ನ ಸಂದರ್ಭದಲ್ಲಿ ಗಝ್ವಾಗಳು", summary: "ಬದ್ರ್, ಉಹುದ್, ಖಂದಕ್, ಹುದೈಬಿಯ್ಯಾ ಮತ್ತು ಮಕ್ಕಾ ವಿಜಯ: ಇತಿಹಾಸ ಮತ್ತು ಧಾರ್ಮಿಕ ತೀರ್ಪಿನ ವ್ಯತ್ಯಾಸ.",
      body: `ಗಝ್ವಾ ಎಂದರೇನು?
ಸೀರತ್ ಗ್ರಂಥಗಳಲ್ಲಿ ನಬಿ ಭಾಗವಹಿಸಿದ ಕಾರ್ಯಾಚರಣೆಯನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಗಝ್ವಾ ಎನ್ನುತ್ತಾರೆ; ಯುದ್ಧ ನಡೆದಿರಬೇಕೆಂದಿಲ್ಲ. ಅವರು ಭಾಗವಹಿಸದ ದಳದ ಕಾರ್ಯಾಚರಣೆ ಸರಿಯ್ಯಾ. ಎಣಿಸುವ ವಿಧಾನದಿಂದ ಸಂಖ್ಯೆಗಳು ಬದಲಾಗುತ್ತವೆ. ಮಕ್ಕಾದ ಹಿಂಸೆ, ಮದೀನಾಗೆ ಹಿಜ್ರತ್, ಸಮುದಾಯಗಳ ಸಂಬಂಧಗಳು ಮತ್ತು ಒಪ್ಪಂದಗಳ ಸಂದರ್ಭದಲ್ಲಿ ಓದಿ; ಇದು ಅನಿಯಂತ್ರಿತ ಹಿಂಸೆಯ ಅನುಮತಿಯಲ್ಲ.

ಐತಿಹಾಸಿಕ ಹಂತಗಳು
ಪ್ರಚಲಿತ ಸೀರತ್ ಪ್ರಕಾರ ಬದ್ರ್ ಎರಡನೇ, ಉಹುದ್ ಮೂರನೇ, ಖಂದಕ್ ಐದನೇ ಹಿಜ್ರಿ ವರ್ಷದಲ್ಲಿ ನಡೆದವು. ಈ ದಿನಾಂಕಗಳು ಐತಿಹಾಸಿಕ ವರದಿಗಳಿಂದ, ಕುರ್‌ಆನ್ ನೀಡಿದ ದಿನಾಂಕಗಳಲ್ಲ. ಕುರ್‌ಆನ್ ಬದ್ರ್ ಅನ್ನು ಹೆಸರಿಸುತ್ತದೆ (3:123); 3:152 ಅನ್ನು ಉಹುದ್ ಸಂದರ್ಭದಲ್ಲಿ ವಿವರಿಸಲಾಗುತ್ತದೆ, 33:9–27 ಮುತ್ತಿಗೆಗೆ ಸಂಬಂಧಿಸಿದೆ. ಪ್ರತಿ ಘಟನೆಯ ಕಾರಣ ಮತ್ತು ಪರಿಣಾಮವನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಪರಿಶೀಲಿಸಿ.

ಶಾಂತಿ ಮತ್ತು ಒಪ್ಪಂದಗಳು
ಸೀರತ್ ಪ್ರಕಾರ ಹುದೈಬಿಯ್ಯಾ ಒಪ್ಪಂದ ಆರನೇ, ಮಕ್ಕಾ ವಿಜಯ ಎಂಟನೇ ಹಿಜ್ರಿ ವರ್ಷದಲ್ಲಿ. ಅನೇಕ ತಫ್ಸೀರ್ ವಿದ್ವಾಂಸರು 48:1ರ ಸ್ಪಷ್ಟ ವಿಜಯವನ್ನು ಹುದೈಬಿಯ್ಯಾಗೆ ಸಂಬಂಧಿಸುತ್ತಾರೆ; ಇತರ ವ್ಯಾಖ್ಯಾನಗಳೂ ಇವೆ. ಸೀರತ್‌ನಲ್ಲಿ ಆರಾಧನೆ, ಶಿಕ್ಷಣ ಮತ್ತು ಒಪ್ಪಂದಗಳ ಪಾಲನೆಯೂ ಇದೆ. ಕುರ್‌ಆನ್ ಅತಿಕ್ರಮಣವನ್ನು ನಿಷೇಧಿಸುತ್ತದೆ (2:190); ನಬಿ ಯುದ್ಧದಲ್ಲಿ ಮಹಿಳೆ ಮತ್ತು ಮಕ್ಕಳನ್ನು ಕೊಲ್ಲುವುದನ್ನು ನಿಷೇಧಿಸಿದರು (ಸಹೀಹ್ ಅಲ್-ಬುಖಾರಿ 3015). ಇವು ಯುದ್ಧದ ಎಲ್ಲ ನಿಯಮಗಳ ಸಂಪೂರ್ಣ ವಿವರಣೆಯಲ್ಲ.

ವರದಿಗಳ ಪರಿಶೀಲನೆ
ಆಯತ್, ಪ್ರಮಾಣಿತ ಹದೀಸ್ ಮತ್ತು ಪರಿಶೀಲಿಸಬೇಕಾದ ಐತಿಹಾಸಿಕ ವರದಿಯನ್ನು ಬೇರ್ಪಡಿಸಿ. ಜನಪ್ರಿಯ ಕಥೆ ಎಂದರೆ ನಿಜವಾದ ಕಥೆ ಎಂದಲ್ಲ. “ಅರ್-ರಹೀಕ್ ಅಲ್-ಮಖ್ತೂಮ್” ಮುಂತಾದ ಸೀರತ್ ಗ್ರಂಥದಿಂದ ಆರಂಭಿಸಿ ತಜ್ಞ ಮೂಲಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ಇತಿಹಾಸ ವ್ಯಕ್ತಿ ಅಥವಾ ಗುಂಪಿಗೆ ಯುದ್ಧ ಮಾಡುವ ಅಧಿಕಾರ ನೀಡುವುದಿಲ್ಲ. ಇದು ಪರಿಚಯ, ಫತ್ವಾ ಅಥವಾ ಯುದ್ಧದ ಸೂಚನೆ ಅಲ್ಲ.`,
    },
    ghurba: {
      title: "ಒಂಟಿತನದಲ್ಲಿ ಸ್ಥಿರತೆ, ಪ್ರತ್ಯೇಕತೆ ಅಲ್ಲ", summary: "ಇಸ್ಲಾಂ ಸ್ವೀಕರಿಸಿದ ನಂತರ ಒಂಟಿತನ, ಕುಟುಂಬದ ಸಂಬಂಧ ಮತ್ತು ಸುರಕ್ಷಿತ ನೆರವು.",
      body: `ಘುರ್ಬಾ ಎಂದರೇನು?
ಇಸ್ಲಾಂ ಅಪರಿಚಿತವಾಗಿ ಆರಂಭವಾಯಿತು ಮತ್ತು ಮತ್ತೆ ಹಾಗೆಯೇ ಆಗಲಿದೆ; ಅಪರಿಚಿತರೆಂದು ಕಾಣುವವರಿಗೆ ಶುಭಸುದ್ದಿ ಎಂದು ನಬಿ ಹೇಳಿದರು (ಸಹೀಹ್ ಮುಸ್ಲಿಂ 145). ಈ ಹದೀಸ್ ಎಲ್ಲ ಮಾನಸಿಕ ಒಂಟಿತನಕ್ಕೂ ಸಮಾನಾರ್ಥವಲ್ಲ. ಜನರಿಗಿಂತ ಭಿನ್ನವಾಗಿರುವುದರಿಂದ ಮಾತ್ರ ವ್ಯಕ್ತಿ ಅಥವಾ ಗುಂಪು ಶ್ರೇಷ್ಠವೆಂದು ಸಾಬೀತಾಗುವುದಿಲ್ಲ. ನೆರವು ಕಡಿಮೆಯಾದಾಗ ಧರ್ಮದಲ್ಲಿ ಸ್ಥಿರವಾಗಿರಿ, ಸಮಾಜವನ್ನು ತಿರಸ್ಕರಿಸಬೇಡಿ; ವಿವರಕ್ಕೆ ಹದೀಸ್ ವ್ಯಾಖ್ಯಾನ ನೋಡಿ.

ಹೊಸ ಮುಸ್ಲಿಮರ ಒಂಟಿತನ
ಅಭ್ಯಾಸಗಳು ಮತ್ತು ಸಂಬಂಧಗಳು ಬದಲಾಗಬಹುದು. ಆದರೆ ತಕ್ಷಣ ಎಲ್ಲವನ್ನೂ ಕಲಿಯುವುದು ಅಥವಾ ಅನುಮತಿತ ಸಂಸ್ಕೃತಿಯನ್ನು ಅಳಿಸುವುದು ಅಗತ್ಯವಿಲ್ಲ. ಮೂಲಭೂತ ವಿಷಯಗಳನ್ನು ಕ್ರಮೇಣ ಕಲಿತು, ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ವಿಶ್ವಾಸಾರ್ಹ ಮಸೀದಿ ಅಥವಾ ಸುರಕ್ಷಿತ ಸಂಗಾತಿಗಳನ್ನು ಹುಡುಕಿ. ಕುರ್‌ಆನ್ ಹಾಸ್ಯ ಮತ್ತು ಕೆಟ್ಟ ಅನುಮಾನವನ್ನು ನಿಷೇಧಿಸುತ್ತದೆ (49:11–12); ಒಂಟಿತನದ ಕಾರಣದಿಂದ ಇತರರ ನಂಬಿಕೆಯನ್ನು ತೀರ್ಮಾನಿಸಬೇಡಿ.

ಕುಟುಂಬ ಮತ್ತು ಸದ್ವರ್ತನೆ
ಧರ್ಮಭೇದವು ತಂದೆ-ತಾಯಿಯ ಸಂಬಂಧವನ್ನು ಕಡಿದುಕೊಳ್ಳುವ ಕಾರಣವಲ್ಲ. ಶಿರ್ಕ್‌ನಲ್ಲಿ ಅವರ ಆಜ್ಞೆ ಪಾಲಿಸದೆ, ಅವರೊಂದಿಗೆ ಒಳ್ಳೆಯ ರೀತಿಯಲ್ಲಿ ಇರಿ (31:15). ನಿಮ್ಮ ಧರ್ಮಕ್ಕಾಗಿ ನಿಮ್ಮ ವಿರುದ್ಧ ಹೋರಾಡದ ಅಥವಾ ಮನೆಯಿಂದ ಹೊರಹಾಕದವರೊಂದಿಗೆ ಒಳ್ಳೆಯತನ ಮತ್ತು ನ್ಯಾಯ ತೋರಿಸಿ (60:8). ಕೆಲಸ, ಅಧ್ಯಯನ ಅಥವಾ ಎಲ್ಲ ಸ್ನೇಹಿತರನ್ನು ಬಿಡಬೇಕಾಗಿಲ್ಲ; ನಿರ್ದಿಷ್ಟ ಸಂದರ್ಭಕ್ಕೆ ವಿದ್ವಾಂಸರನ್ನು ಕೇಳಿ.

ಸುರಕ್ಷಿತ ಬೆಂಬಲ
ನಿಮ್ಮ ಗೌಪ್ಯತೆ ಮತ್ತು ಮಿತಿಗಳನ್ನು ಗೌರವಿಸುವವರನ್ನು ಆರಿಸಿ. ಕುಟುಂಬದಿಂದ ದೂರವಾಗಲು, ಹಣ ಕೊಡಲು, ಖಾಸಗಿ ಮಾಹಿತಿ ನೀಡಲು ಅಥವಾ ಕುರುಡು ವಿಧೇಯತೆಗೆ ಒತ್ತಡವನ್ನು ಸ್ವೀಕರಿಸಬೇಡಿ. ಇಸ್ಲಾಂ ಸ್ವೀಕಾರವನ್ನು ತಿಳಿಸುವುದು ಅಪಾಯಕಾರಿಯಾದರೆ ಅರ್ಹ ವ್ಯಕ್ತಿಯೊಂದಿಗೆ ಸುರಕ್ಷಿತ ಯೋಜನೆ ಮಾಡಿ; ತಕ್ಷಣದ ಅಪಾಯದಲ್ಲಿ ತುರ್ತು ಸೇವೆಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ. ನಿರಂತರ ದುಃಖಕ್ಕೆ ತಜ್ಞರ ನೆರವು ಬೇಕಾಗಬಹುದು; ಅದು ದುರ್ಬಲ ನಂಬಿಕೆಯ ಸಾಕ್ಷಿಯಲ್ಲ. ಇದು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ.`,
    },
  },
  ml: {
    patience: {
      title: "പ്രയാസങ്ങളിൽ സബ്റ്", summary: "സുരക്ഷയും ചികിത്സയും അവഗണിക്കാതെ ദുഃഖത്തെ നേരിടുകയും ഉറച്ചുനിൽക്കുകയും ചെയ്യുക.",
      body: `സബ്റിന്റെ അർഥം
അല്ലാഹുവിനെ അനുസരിക്കുന്നതിൽ ഉറച്ചുനിൽക്കുക, പാപം ഒഴിവാക്കുക, വേണ്ട ശ്രമങ്ങളോടെ പരീക്ഷണങ്ങളെ നേരിടുക എന്നിവയാണ് സബ്റ്. വേദന അനുഭവിക്കാതിരിക്കലോ വികാരങ്ങൾ അടിച്ചമർത്തലോ അല്ല. ക്ഷമയും നമസ്കാരവും വഴി സഹായം തേടാൻ ഖുർആൻ പറയുന്നു (2:153); ക്ഷമിക്കുന്നവർക്ക് മഹത്തായ പ്രതിഫലമുണ്ട് (39:10).

ദുഃഖവും വിശ്വാസവും
മകൻ ഇബ്രാഹീം മരിച്ചപ്പോൾ നബി കരഞ്ഞു; കണ്ണ് കണ്ണുനീർ പൊഴിക്കുന്നു, ഹൃദയം ദുഃഖിക്കുന്നു, എന്നാൽ നമ്മുടെ റബ്ബിനെ തൃപ്തിപ്പെടുത്തുന്ന വാക്കുകളേ പറയൂ എന്ന് വ്യക്തമാക്കി (സ്വഹീഹുൽ ബുഖാരി 1303). പ്രാർഥനയും സഹായം തേടലും സബ്റിന് വിരുദ്ധമല്ല. ഓരോ ദുരന്തത്തിന്റെയും കാരണം നമുക്ക് ഉറപ്പിച്ചു പറയാനാവില്ല; കഷ്ടപ്പാട് അല്ലാഹു നിങ്ങളെ വെറുക്കുന്നു എന്നതിന് തെളിവല്ല.

ചെറിയ ചുവടുകൾ
കഴിവനുസരിച്ച് നമസ്കരിക്കുക, ആത്മാർഥമായി പ്രാർഥിക്കുക, വിശ്വസ്തരുമായി സംസാരിക്കുക. വിശ്രമം, ചികിത്സ, വിദഗ്ധസഹായം എന്നിവ സ്വീകരിക്കുക. ദുരന്തസമയത്ത് “ഞങ്ങൾ അല്ലാഹുവിന്റേതാണ്; അവനിലേക്കാണ് മടങ്ങുന്നത്” എന്നു പറയാം (2:156). ഉപകാരപ്രദമായ ഒരു ചുവട് എഴുതിവയ്ക്കുന്നത് പ്രായോഗിക നിർദേശം മാത്രമാണ്; പ്രത്യേക നിർബന്ധ ആരാധനയല്ല.

സബ്റ് ഉപദ്രവം സമ്മതിക്കലല്ല
അക്രമമോ ചൂഷണമോ സഹിച്ച് തുടരേണ്ടതില്ല; ചികിത്സ ഉപേക്ഷിക്കുകയോ അവകാശത്തെക്കുറിച്ച് മിണ്ടാതിരിക്കുകയോ വേണ്ട. സംരക്ഷണം തേടുക; അടിയന്തര അപകടത്തിൽ പ്രാദേശിക അടിയന്തര സേവനങ്ങളെ വിളിക്കുക. നീണ്ടുനിൽക്കുന്ന ദുഃഖം ജീവിതത്തെ ബാധിച്ചാൽ മാനസികാരോഗ്യ വിദഗ്ധനെ സമീപിക്കുക. ഇത് പൊതുവായ മാർഗനിർദേശമാണ്; വ്യക്തിപരമായ മതവിധിക്ക് യോഗ്യനായ പണ്ഡിതനെ ചോദിക്കുക.`,
    },
    fasting: {
      title: "നോമ്പും റമദാനും", summary: "റമദാൻ നോമ്പ്, അനുവദിച്ച ഇളവുകൾ, സുരക്ഷിതമായ പഠനത്തിന്റെ തുടക്കം.",
      body: `നോമ്പ് എന്താണ്?
മതപരമായ ഇളവുകൾ പരിഗണിച്ച്, പ്രായപൂർത്തിയും ബുദ്ധിസ്ഥിരതയും കഴിവുമുള്ള മുസ്ലിമിന് റമദാൻ നോമ്പ് നിർബന്ധമാണ്. നിയ്യത്തോടെ യഥാർഥ പ്രഭാതം മുതൽ സൂര്യാസ്തമയം വരെ നോമ്പ് മുറിക്കുന്ന കാര്യങ്ങൾ ഒഴിവാക്കണം (2:183–187). മനഃപൂർവം ഭക്ഷിക്കലും കുടിക്കലും ലൈംഗികബന്ധവും നോമ്പ് മുറിക്കും. നിയ്യത്തിന്റെയും മറ്റ് കാര്യങ്ങളുടെയും വിശദാംശങ്ങൾ യോഗ്യനായ അധ്യാപകനോട് ചോദിക്കുക.

അത്താഴവും ഇഫ്താറും
പ്രഭാതത്തിന് മുമ്പുള്ള അത്താഴം സുന്നത്താണ് (സ്വഹീഹുൽ ബുഖാരി 1923); സൂര്യാസ്തമയം ഉറപ്പായാൽ നോമ്പ് തുറക്കുക. വിശ്വസനീയ പ്രാദേശിക സമയപ്പട്ടിക ഉപയോഗിക്കുക. സാധാരണ രാവും പകലും ഇല്ലാത്ത പ്രദേശങ്ങൾക്ക് വിദഗ്ധ മാർഗനിർദേശം വേണം. നോമ്പില്ലാത്ത സമയത്ത് ആവശ്യത്തിന് വെള്ളവും അനുയോജ്യമായ ഭക്ഷണവും കഴിക്കുക; മോശം പെരുമാറ്റവും ഒഴിവാക്കുക.

ഇളവുകളും പ്രത്യേക സാഹചര്യങ്ങളും
രോഗത്തിനും യാത്രയ്ക്കും ഇളവുകളും പിന്നീട് ഖദാ ചെയ്യാനുള്ള നിയമങ്ങളുമുണ്ട് (2:184–185). ആർത്തവത്തിലും പ്രസവാനന്തര രക്തസ്രാവത്തിലും നോമ്പെടുക്കില്ല; പിന്നീട് ആ ദിവസങ്ങൾ ഖദാ ചെയ്യണം. ഗർഭിണികൾ, മുലയൂട്ടുന്നവർ, വയോധികർ, ദീർഘകാല രോഗികൾ എന്നിവരുടെ സാഹചര്യങ്ങൾക്ക് വിശദീകരണം വേണം. ഖദാ, ഫിദ്യ എന്നിവയ്ക്ക് പണ്ഡിതനെയും ആരോഗ്യ അപകടങ്ങൾക്ക് ഡോക്ടറെയും സമീപിക്കുക. നോമ്പെടുക്കാൻ കഴിയുന്നവർക്ക് ഫിദ്യ ഇഷ്ടാനുസൃത പകരമല്ല.

മരുന്നും മറന്നുള്ള ഭക്ഷണവും
മറന്ന് ഭക്ഷിക്കുകയോ കുടിക്കുകയോ ചെയ്താൽ നോമ്പ് തുടരുക (സ്വഹീഹുൽ ബുഖാരി 1933). മരുന്നുകൾ, കുത്തിവയ്പുകൾ, ഇൻഹേലറുകൾ എന്നിവയിൽ വിശദാംശങ്ങളും അഭിപ്രായവ്യത്യാസങ്ങളുമുണ്ട്; ആവശ്യമായ ചികിത്സ സ്വയം നിർത്തരുത്.

പടിപടിയായി പഠിക്കുക
നമസ്കാരം, സ്ഥിരമായ ഖുർആൻ വായന, ആളുകളോടുള്ള നന്മ എന്നിവ പാലിക്കുക. ഇത് തുടക്കക്കാർക്കുള്ള പൊതുവായ പരിചയമാണ്, വ്യക്തിപരമായ ഫത്‌വയല്ല.`,
    },
    battles: {
      title: "സീറയുടെ പശ്ചാത്തലത്തിൽ ഗസ്‌വകൾ", summary: "ബദ്റ്, ഉഹുദ്, ഖന്ദഖ്, ഹുദൈബിയ്യ, മക്കാ വിജയം: ചരിത്രവും മതവിധിയും വേർതിരിക്കുക.",
      body: `ഗസ്‌വ എന്താണ്?
നബി പങ്കെടുത്ത സൈനികയാത്രയെ സീറ ഗ്രന്ഥങ്ങൾ സാധാരണ ഗസ്‌വ എന്നു വിളിക്കുന്നു; പോരാട്ടം നടന്നിരിക്കണമെന്നില്ല. നബി പങ്കെടുക്കാത്ത സംഘത്തിന്റെ യാത്ര സരിയ്യ എന്നാണ്. എണ്ണുന്ന രീതിയനുസരിച്ച് എണ്ണം മാറാം. മക്കയിലെ പീഡനം, മദീനയിലേക്കുള്ള ഹിജ്റ, സമൂഹങ്ങളുടെ ബന്ധങ്ങൾ, ഉടമ്പടികൾ എന്നിവയുടെ പശ്ചാത്തലത്തിൽ വായിക്കുക; ഇത് പരിധിയില്ലാത്ത അക്രമാനുമതിയല്ല.

ചരിത്രത്തിലെ ഘട്ടങ്ങൾ
പ്രചാരമുള്ള സീറ വിവരണമനുസരിച്ച് ബദ്റ് രണ്ടാം, ഉഹുദ് മൂന്നാം, ഖന്ദഖ് അഞ്ചാം ഹിജ്റ വർഷത്തിലാണ്. ഈ തീയതികൾ ചരിത്രവിവരണങ്ങളിൽ നിന്നാണ്; ഖുർആൻ നൽകിയ തീയതികളല്ല. ഖുർആൻ ബദ്റിനെ പേരെടുത്ത് പറയുന്നു (3:123); 3:152 ഉഹുദിന്റെ പശ്ചാത്തലത്തിൽ വിശദീകരിക്കപ്പെടുന്നു, 33:9–27 ഉപരോധവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു. ഓരോ സംഭവത്തിന്റെയും കാരണവും ഫലവും പ്രത്യേകം പഠിക്കുക.

സമാധാനവും ഉടമ്പടികളും
സീറ പ്രകാരം ഹുദൈബിയ്യ ഉടമ്പടി ആറാം വർഷത്തിലും മക്കാ വിജയം എട്ടാം വർഷത്തിലും നടന്നു. 48:1ലെ വ്യക്തമായ വിജയത്തെ പല വ്യാഖ്യാതാക്കളും ഹുദൈബിയ്യയുമായി ബന്ധിപ്പിക്കുന്നു; മറ്റ് വ്യാഖ്യാനങ്ങളുമുണ്ട്. സീറയിൽ ആരാധനയും പഠനവും ഉടമ്പടിപാലനവും ഉൾപ്പെടുന്നു. അതിക്രമം ഖുർആൻ വിലക്കുന്നു (2:190); യുദ്ധത്തിൽ സ്ത്രീകളെയും കുട്ടികളെയും കൊല്ലുന്നത് നബി നിരോധിച്ചു (സ്വഹീഹുൽ ബുഖാരി 3015). ഇവ യുദ്ധനിയമങ്ങളുടെ സമ്പൂർണ അവതരണമല്ല.

വിവരണങ്ങൾ പരിശോധിക്കുക
ആയത്ത്, സ്ഥിരീകരിച്ച ഹദീസ്, പരിശോധിക്കേണ്ട ചരിത്രവിവരണം എന്നിവ വേർതിരിക്കുക. കഥയുടെ പ്രസിദ്ധി സത്യത്തിന്റെ തെളിവല്ല. “അർ-റഹീഖുൽ മഖ്തൂം” പോലുള്ള സീറ ഗ്രന്ഥത്തിൽ തുടങ്ങി വിദഗ്ധ ഉറവിടങ്ങൾ പരിശോധിക്കുക. ചരിത്രം വ്യക്തികൾക്കോ സംഘങ്ങൾക്കോ യുദ്ധാധികാരം നൽകുന്നില്ല. ഇത് പരിചയമാണ്, ഫത്‌വയോ യുദ്ധനിർദേശമോ അല്ല.`,
    },
    ghurba: {
      title: "ഏകാന്തതയിൽ ഉറപ്പ്, ഒറ്റപ്പെടലല്ല", summary: "ഇസ്ലാം സ്വീകരിച്ചതിനുശേഷമുള്ള ഏകാന്തത, കുടുംബബന്ധം, സുരക്ഷിത പിന്തുണ.",
      body: `ഗുർബയുടെ അർഥം
ഇസ്ലാം അപരിചിതമായി ആരംഭിച്ചു, വീണ്ടും അങ്ങനെയാകും; അപരിചിതരായി കണക്കാക്കപ്പെടുന്നവർക്ക് സന്തോഷവാർത്ത എന്ന് നബി പറഞ്ഞു (സ്വഹീഹ് മുസ്ലിം 145). ഈ ഹദീസ് എല്ലാ മാനസിക ഏകാന്തതയ്ക്കും സമാനമല്ല; ആളുകളിൽ നിന്ന് വ്യത്യസ്തനായതുകൊണ്ട് മാത്രം ഒരാളുടെയോ സംഘത്തിന്റെയോ ശ്രേഷ്ഠത തെളിയുന്നില്ല. സഹായം കുറയുമ്പോഴും മതത്തിൽ ഉറച്ചുനിൽക്കുക; സമൂഹത്തെ നിന്ദിക്കരുത്. വിശദാംശങ്ങൾക്ക് ഹദീസ് വ്യാഖ്യാനം നോക്കുക.

പുതിയ മുസ്ലിമിന്റെ ഏകാന്തത
ശീലങ്ങളും ബന്ധങ്ങളും മാറാം. എന്നാൽ ഉടൻ എല്ലാം പഠിക്കുകയോ അനുവദനീയമായ സ്വന്തം സംസ്കാരം ഇല്ലാതാക്കുകയോ വേണ്ട. അടിസ്ഥാനങ്ങൾ ക്രമേണ പഠിച്ച്, സ്വന്തം ഭാഷയിൽ വിശ്വസ്ത പള്ളിയോ സുരക്ഷിത കൂട്ടുകാരെയോ കണ്ടെത്തുക. പരിഹാസവും ദുഷ്‌ചിന്തയും ഖുർആൻ വിലക്കുന്നു (49:11–12); ഏകാന്തതകൊണ്ട് മറ്റുള്ളവരുടെ വിശ്വാസത്തെ വിധിക്കരുത്.

കുടുംബവും നല്ല പെരുമാറ്റവും
മതവ്യത്യാസം മാതാപിതാക്കളുമായുള്ള ബന്ധം വിച്ഛേദിക്കാൻ കാരണമല്ല. ശിർക്കിൽ അനുസരിക്കാതെ അവരോട് നല്ല രീതിയിൽ സഹവസിക്കുക (31:15). മതത്തിന്റെ പേരിൽ നിങ്ങളോട് യുദ്ധം ചെയ്യുകയോ വീടുകളിൽ നിന്ന് പുറത്താക്കുകയോ ചെയ്യാത്തവരോട് നന്മയും നീതിയും പുലർത്തുക (60:8). ജോലി, പഠനം, എല്ലാ സുഹൃത്തുക്കൾ എന്നിവ ഉപേക്ഷിക്കേണ്ടതില്ല; പ്രത്യേക സാഹചര്യത്തിൽ പണ്ഡിതനോട് ചോദിക്കുക.

സുരക്ഷിത സഹായം
സ്വകാര്യതയും അതിരുകളും മാനിക്കുന്നവരെ തിരഞ്ഞെടുക്കുക. കുടുംബത്തിൽ നിന്ന് വേർപെടാൻ, പണം നൽകാൻ, സ്വകാര്യ വിവരം വെളിപ്പെടുത്താൻ, അന്ധമായി അനുസരിക്കാൻ ഉള്ള സമ്മർദം സ്വീകരിക്കരുത്. ഇസ്ലാം സ്വീകരിച്ചത് അറിയിക്കുന്നത് അപകടമാണെങ്കിൽ യോഗ്യനായ വ്യക്തിയുമായി സുരക്ഷിത പദ്ധതി തയ്യാറാക്കുക; അടിയന്തര അപകടത്തിൽ പ്രാദേശിക സേവനങ്ങളെ വിളിക്കുക. തുടർച്ചയായ ദുഃഖത്തിന് വിദഗ്ധ സഹായം വേണ്ടിവരാം; അത് വിശ്വാസദൗർബല്യത്തിന്റെ തെളിവല്ല. ഇത് പൊതുവായ മാർഗനിർദേശമാണ്.`,
    },
  },
  uk: {
    patience: {
      title: "Терпіння у випробуваннях", summary: "Як переживати смуток і зберігати стійкість, не нехтуючи безпекою та лікуванням.",
      body: `Що означає сабр?
Сабр — це стійкість у покорі Аллаху, уникнення гріха й подолання випробувань із належними зусиллями. Це не відсутність болю і не придушення почуттів. Коран закликає шукати допомоги через терпіння та молитву (2:153) і обіцяє терплячим велику винагороду (39:10).

Смуток і віра
Коли помер його син Ібрагім, Пророк плакав і пояснив: очі проливають сльози, серце сумує, але ми говоримо лише те, що задовольняє нашого Господа (Сахіх аль-Бухарі 1303). Молитися й просити підтримки не суперечить терпінню. Ми не можемо достеменно назвати причину кожного лиха; тяжке випробування не доводить, що Аллах вас ненавидить.

Малі кроки
Моліться відповідно до можливостей, щиро звертайтеся до Аллаха й поговоріть із надійною людиною. Використовуйте відпочинок, лікування та професійну допомогу. У біді можна сказати: «Ми належимо Аллаху й до Нього повернемося» (2:156). Записати корисний маленький крок — практична порада, а не окремий обов’язковий обряд.

Терпіння не означає прийняття насильства
Не потрібно залишатися в умовах насильства, відмовлятися від лікування чи мовчати про свої права. Шукайте захисту; за негайної небезпеки звертайтеся до місцевих екстрених служб. Якщо тривалий смуток заважає життю, зверніться до фахівця з психічного здоров’я. Це загальне пояснення; особисті релігійні питання потребують кваліфікованого вченого.`,
    },
    fasting: {
      title: "Піст і Рамадан", summary: "Вступ до посту, дозволених винятків і безпечного навчання для нового мусульманина.",
      body: `Що таке піст?
Піст Рамадану обов’язковий для повнолітнього, розсудливого мусульманина, здатного постити, з урахуванням релігійних винятків. Із наміром посту утримуються від дій, які його порушують, від справжнього світанку до заходу сонця (2:183–187). Навмисне вживання їжі, пиття й статевий акт порушують піст. Про намір та інші подробиці запитайте кваліфікованого наставника.

Сухур та іфтар
Передсвітанкова їжа — сунна (Сахіх аль-Бухарі 1923); розговляйтеся після підтвердженого заходу сонця. Користуйтеся надійним місцевим розкладом. Місцевості без звичайної зміни дня й ночі потребують спеціального керівництва. Поза часом посту пийте достатньо води й харчуйтеся належно; також уникайте поганої поведінки.

Винятки й особливі випадки
Для хвороби та подорожі існують дозволені винятки й правила подальшого відшкодування днів посту (2:184–185). Під час менструації та післяпологової кровотечі не постять, а пропущені дні відшкодовують пізніше. Вагітність, годування грудьми, старість і хронічна хвороба потребують індивідуального пояснення. Про відшкодування та фідью запитайте вченого, про ризики здоров’ю — лікаря. Фідья не є довільною заміною посту для того, хто здатний постити.

Ліки та забудькуватість
Якщо поїли чи попили через забудькуватість, продовжуйте піст (Сахіх аль-Бухарі 1933). Щодо ліків, ін’єкцій та інгаляторів є подробиці й розбіжності; не припиняйте необхідне лікування самостійно.

Навчайтеся поступово
Зберігайте молитву, регулярне читання Корану й доброзичливість. Це загальний вступ для початківців, не особиста фетва.`,
    },
    battles: {
      title: "Походи в контексті сіри", summary: "Бадр, Ухуд, Хандак, Худайбія та взяття Мекки: відрізняємо історію від релігійного припису.",
      body: `Що таке газва?
У книгах сіри газва зазвичай означає похід, у якому брав участь Пророк, незалежно від того, чи відбувся бій. Похід загону без його участі називають сарійя. Кількість залежить від способу підрахунку. Читайте про події в контексті переслідувань у Мецці, переселення до Медіни, відносин громад і договорів, а не як необмежений дозвіл на насильство.

Історичні етапи
За поширеними повідомленнями сіри Бадр відбувся другого, Ухуд третього, Хандак п’ятого року гіджри. Це дати з історичних переказів, а не дати, наведені Кораном. Коран називає Бадр (3:123); 3:152 пояснюють у контексті Ухуду, а 33:9–27 стосується облоги. Причини й наслідки кожної події досліджують окремо.

Мир і договори
За сірою Худайбійський договір уклали шостого року, а Мекку взяли восьмого. Багато тлумачів пов’язують явну перемогу в 48:1 із Худайбією; є й інші тлумачення. Сіра містить також поклоніння, навчання та дотримання договорів. Коран забороняє переступати межі (2:190); Пророк заборонив убивати жінок і дітей на війні (Сахіх аль-Бухарі 3015). Це посилання, а не повний виклад законів війни.

Перевіряйте повідомлення
Розрізняйте аят, достовірний хадіс та історичний переказ, який потребує перевірки. Популярність оповіді не доводить її правдивості. Почніть із книги сіри, як-от «Ар-Рахік аль-Махтум», і звертайтеся до спеціалізованих джерел. Історія не надає людям чи групам повноважень вести війну. Це вступ, не фетва й не інструкція до бойових дій.`,
    },
    ghurba: {
      title: "Стійкість без ізоляції", summary: "Відчуття чужинця після прийняття ісламу, родинні зв’язки та безпечна підтримка.",
      body: `Що означає гурба?
Пророк сказав, що іслам почався чужим і знову стане таким; добра звістка — чужинцям (Сахіх Муслім 145). Цей хадіс не є синонімом будь-якої психологічної самотності й не доводить переваги людини чи групи лише через відмінність від інших. Зберігайте віру за браку підтримки, але не зневажайте суспільство; подробиці шукайте в коментарях до хадісу.

Самотність нового мусульманина
Звички й стосунки можуть змінитися. Не потрібно одразу опанувати все чи відмовитися від дозволених елементів своєї культури. Вивчайте основи поступово, шукайте надійну мечеть або безпечне коло спілкування вашою мовою. Коран забороняє глузування й погані підозри (49:11–12); самотність не виправдовує суджень про чужу віру.

Сім’я та добрі стосунки
Різниця в релігії не вимагає розриву з батьками. Не слухаючись у багатобожжі, поводьтеся з ними доброзичливо (31:15). Будьте добрими й справедливими до тих, хто не воює проти вас через релігію й не виганяє з дому (60:8). Не потрібно залишати роботу, навчання чи всіх друзів; конкретні випадки обговорюйте з ученим.

Безпечна підтримка
Обирайте тих, хто поважає приватність і межі. Не приймайте тиску ізолюватися від сім’ї, давати гроші, розкривати особисті дані чи сліпо підкорятися. Якщо повідомлення про іслам загрожує небезпекою, складіть безпечний план із компетентною людиною; за негайної загрози звертайтеся до екстрених служб. Тривалий смуток може потребувати фахової допомоги й не доводить слабкості віри. Це загальне керівництво.`,
    },
  },
  pl: {
    patience: {
      title: "Cierpliwość w trudnościach", summary: "Jak przeżywać smutek i zachować wytrwałość bez zaniedbywania bezpieczeństwa i leczenia.",
      body: `Czym jest sabr?
Sabr oznacza wytrwałość w posłuszeństwie Allahowi, unikanie grzechu i mierzenie się z trudnościami przy podejmowaniu właściwych działań. Nie oznacza braku bólu ani tłumienia uczuć. Koran zachęca do szukania pomocy przez cierpliwość i modlitwę (2:153) i obiecuje cierpliwym wielką nagrodę (39:10).

Smutek a wiara
Po śmierci syna Ibrahima Prorok płakał i wyjaśnił, że oczy ronią łzy, serce się smuci, lecz mówimy tylko to, co zadowala naszego Pana (Sahih al-Buchari 1303). Modlitwa i proszenie o wsparcie nie przeczą cierpliwości. Nie znamy z pewnością przyczyny każdego nieszczęścia; trudna próba nie dowodzi, że Allah cię nienawidzi.

Małe kroki
Módl się według możliwości, zwracaj się szczerze do Allaha i porozmawiaj z godną zaufania osobą. Korzystaj z odpoczynku, leczenia i pomocy specjalistów. W nieszczęściu możesz powiedzieć: „Należymy do Allaha i do Niego powrócimy” (2:156). Zapisanie małego pomocnego kroku jest praktyczną sugestią, nie odrębnym obowiązkowym obrzędem.

Cierpliwość nie oznacza zgody na krzywdę
Nie musisz pozostawać w przemocy, rezygnować z leczenia ani milczeć o swoich prawach. Szukaj ochrony; w bezpośrednim zagrożeniu skontaktuj się z lokalnymi służbami ratunkowymi. Jeśli długotrwały smutek utrudnia życie, zwróć się do specjalisty zdrowia psychicznego. To ogólne wskazówki; osobistą kwestię religijną omów z kompetentnym uczonym.`,
    },
    fasting: {
      title: "Post i Ramadan", summary: "Wprowadzenie do postu, uzasadnionych wyjątków i bezpiecznej nauki dla nowego muzułmanina.",
      body: `Czym jest post?
Post Ramadanu obowiązuje dorosłego, rozumnego i zdolnego do niego muzułmanina, z uwzględnieniem religijnych wyjątków. Z intencją postu powstrzymuje się on od czynności, które go unieważniają, od prawdziwego świtu do zachodu słońca (2:183–187). Świadome jedzenie, picie i stosunek seksualny przerywają post. O intencję i pozostałe szczegóły zapytaj kompetentnego nauczyciela.

Suhur i iftar
Posiłek przed świtem jest sunną (Sahih al-Buchari 1923); zakończ post po potwierdzonym zachodzie słońca. Korzystaj z wiarygodnego lokalnego rozkładu. Regiony bez zwykłego cyklu dnia i nocy wymagają specjalistycznych wskazówek. Poza godzinami postu pij wystarczająco dużo wody i jedz odpowiednio; unikaj też złego zachowania.

Wyjątki i szczególne sytuacje
Choroba i podróż mają zasady ulg oraz późniejszego odrobienia dni (2:184–185). Podczas miesiączki i krwawienia poporodowego nie pości się, a dni odrabia później. Ciąża, karmienie piersią, podeszły wiek i przewlekła choroba wymagają wyjaśnień zależnych od sytuacji. O odrobienie i fidję zapytaj uczonego, o ryzyko zdrowotne — lekarza. Fidja nie jest dowolnym zamiennikiem postu dla osoby zdolnej pościć.

Leki i zapomnienie
Jeśli zjesz lub wypijesz przez zapomnienie, kontynuuj post (Sahih al-Buchari 1933). Leki, zastrzyki i inhalatory mają szczegółowe zasady i są przedmiotem rozbieżności; nie odstawiaj koniecznego leczenia samodzielnie.

Ucz się stopniowo
Dbaj o modlitwę, regularne czytanie Koranu i dobroć wobec ludzi. To ogólne wprowadzenie dla początkujących, nie osobista fatwa.`,
    },
    battles: {
      title: "Wyprawy w kontekście sīry", summary: "Badr, Uhud, Chandaq, Hudajbijja i zdobycie Mekki: historia a norma religijna.",
      body: `Czym jest ghazwa?
W księgach sīry ghazwa zwykle oznacza wyprawę, w której uczestniczył Prorok, niezależnie od tego, czy doszło do walki. Wyprawę oddziału bez niego nazywa się sarijja. Liczba zależy od sposobu liczenia. Czytaj o wydarzeniach w kontekście prześladowań w Mekce, hidżry do Medyny, relacji społeczności i umów, nie jako o nieograniczonym przyzwoleniu na przemoc.

Etapy historyczne
Według powszechnych przekazów sīry Badr miał miejsce w drugim, Uhud w trzecim, a Chandaq w piątym roku hidżry. Daty pochodzą z przekazów historycznych, nie z dat podanych w Koranie. Koran wymienia Badr (3:123); 3:152 wyjaśnia się w kontekście Uhud, a 33:9–27 dotyczy oblężenia. Przyczyny i skutki każdego wydarzenia badaj oddzielnie.

Pokój i umowy
Według sīry układ w Hudajbijji zawarto w szóstym roku, a Mekkę zdobyto w ósmym. Wielu komentatorów wiąże wyraźne zwycięstwo w 48:1 z Hudajbijją; istnieją inne interpretacje. Sīra obejmuje też kult, nauczanie i dotrzymywanie umów. Koran zakazuje przekraczania granic (2:190); Prorok zabronił zabijania kobiet i dzieci podczas wojny (Sahih al-Buchari 3015). Te odsyłacze nie są pełnym wykładem prawa wojny.

Sprawdzaj przekazy
Odróżniaj werset, wiarygodny hadis i przekaz historyczny wymagający sprawdzenia. Popularność opowieści nie dowodzi jej prawdziwości. Zacznij od księgi sīry, takiej jak „Ar-Rahiq al-Machtum”, i sięgaj do źródeł specjalistycznych. Historia nie upoważnia osób ani grup do prowadzenia wojny. To wprowadzenie, nie fatwa ani instrukcja walki.`,
    },
    ghurba: {
      title: "Wytrwałość bez izolacji", summary: "Poczucie obcości po przyjęciu islamu, więzi rodzinne i bezpieczne wsparcie.",
      body: `Co oznacza ghurba?
Prorok powiedział, że islam rozpoczął się jako coś obcego i znów taki będzie; dobra nowina dla tych, którzy są postrzegani jako obcy (Sahih Muslim 145). Hadis nie jest synonimem każdej psychologicznej samotności ani dowodem wyższości osoby lub grupy tylko dlatego, że różni się od innych. Trwaj przy religii przy małym wsparciu, ale nie gardź społeczeństwem; szczegóły znajdziesz w komentarzach do hadisu.

Samotność nowego muzułmanina
Zwyczaje i relacje mogą się zmienić. Nie musisz od razu opanować wszystkiego ani porzucać dozwolonych elementów własnej kultury. Ucz się podstaw stopniowo, szukaj wiarygodnego meczetu lub bezpiecznych znajomości w swoim języku. Koran zabrania wyśmiewania i złych podejrzeń (49:11–12); samotność nie uzasadnia osądzania cudzej wiary.

Rodzina i dobre traktowanie
Różnica religii nie wymaga zerwania z rodzicami. Nie słuchając ich w politeizmie, towarzysz im z dobrocią (31:15). Okazuj dobro i sprawiedliwość tym, którzy nie walczą z tobą z powodu religii ani nie wypędzają cię z domu (60:8). Nie trzeba rezygnować z pracy, nauki czy wszystkich przyjaciół; konkretne sytuacje omów z uczonym.

Bezpieczna pomoc
Wybieraj osoby szanujące prywatność i granice. Nie przyjmuj nacisku, by izolować się od rodziny, oddawać pieniądze, ujawniać prywatne dane lub ślepo słuchać. Jeśli ogłoszenie przyjęcia islamu grozi niebezpieczeństwem, opracuj bezpieczny plan z kompetentną osobą; w nagłym zagrożeniu wezwij lokalne służby. Długotrwały smutek może wymagać pomocy specjalisty i nie dowodzi słabej wiary. To ogólne wskazówki.`,
    },
  },
  nl: {
    patience: {
      title: "Geduld bij beproevingen", summary: "Omgaan met verdriet en standvastig blijven zonder veiligheid of behandeling te verwaarlozen.",
      body: `Wat betekent sabr?
Sabr is standvastigheid in gehoorzaamheid aan Allah, het vermijden van zonden en het omgaan met tegenslag met passende inspanningen. Het betekent niet dat je geen pijn voelt of emoties onderdrukt. De Koran moedigt aan hulp te zoeken door geduld en gebed (2:153) en belooft geduldigen een grote beloning (39:10).

Verdriet en geloof
Toen zijn zoon Ibrahim stierf, huilde de Profeet. Hij legde uit dat de ogen tranen laten en het hart verdriet heeft, maar dat wij alleen zeggen wat onze Heer behaagt (Sahih al-Bukhari 1303). Bidden en steun vragen zijn niet in strijd met geduld. Wij kunnen niet met zekerheid de oorzaak van elke ramp noemen; een zware beproeving bewijst niet dat Allah je haat.

Kleine stappen
Blijf naar vermogen bidden, spreek oprecht tot Allah en praat met iemand die je vertrouwt. Maak gebruik van rust, behandeling en professionele hulp. Bij tegenslag kun je zeggen: “Wij behoren aan Allah en tot Hem keren wij terug” (2:156). Een nuttige kleine stap opschrijven is een praktische suggestie, geen afzonderlijk verplicht ritueel.

Geduld betekent niet dat je schade moet accepteren
Je hoeft niet in geweld of misbruik te blijven, behandeling op te geven of over je rechten te zwijgen. Zoek bescherming; bel bij direct gevaar de plaatselijke hulpdiensten. Als aanhoudend verdriet je dagelijks leven belemmert, zoek geestelijke gezondheidszorg. Dit is algemene begeleiding; persoonlijke religieuze vragen vereisen een bevoegde geleerde.`,
    },
    fasting: {
      title: "Vasten en Ramadan", summary: "Een eerste kennismaking met vasten, geldige uitzonderingen en veilig leren voor nieuwe moslims.",
      body: `Wat is vasten?
Het vasten van Ramadan is verplicht voor een volwassen, verstandelijk bekwame moslim die ertoe in staat is, met inachtneming van religieuze uitzonderingen. Met de intentie om te vasten vermijd je van de werkelijke dageraad tot zonsondergang handelingen die het vasten verbreken (2:183–187). Opzettelijk eten, drinken en geslachtsgemeenschap verbreken het vasten. Vraag een bevoegde leraar naar de intentie en overige details.

Suhoor en iftar
De maaltijd vóór de dageraad is sunna (Sahih al-Bukhari 1923); verbreek het vasten na vastgestelde zonsondergang. Gebruik een betrouwbare plaatselijke tijdtabel. Gebieden zonder gewone afwisseling van dag en nacht vereisen gespecialiseerde begeleiding. Drink buiten de vastentijd voldoende water en eet passend; vermijd ook slecht gedrag.

Uitzonderingen en bijzondere situaties
Bij ziekte en reizen bestaan uitzonderingen en regels voor het later inhalen van dagen (2:184–185). Tijdens menstruatie en kraambloeding wordt niet gevast; de dagen worden later ingehaald. Zwangerschap, borstvoeding, ouderdom en chronische ziekte vragen uitleg die bij de situatie past. Vraag een geleerde naar inhalen en fidya, en een arts naar gezondheidsrisico’s. Fidya is geen vrije vervanging van vasten voor wie kan vasten.

Medicijnen en vergeten te vasten
Als je uit vergeetachtigheid eet of drinkt, ga dan door met vasten (Sahih al-Bukhari 1933). Voor medicijnen, injecties en inhalatoren bestaan details en meningsverschillen; stop noodzakelijke behandeling niet op eigen initiatief.

Leer geleidelijk
Onderhoud het gebed, lees regelmatig de Koran en behandel mensen goed. Dit is een algemene inleiding voor beginners, geen persoonlijke fatwa.`,
    },
    battles: {
      title: "Veldtochten in de context van de sira", summary: "Badr, Uhud, Khandaq, Hudaybiyya en de inname van Mekka: geschiedenis is niet hetzelfde als een religieuze regel.",
      body: `Wat is een ghazwa?
In de sira betekent ghazwa meestal een tocht waaraan de Profeet deelnam, of er nu werd gevochten of niet. Een tocht van een eenheid zonder hem heet sariyya. Aantallen verschillen naar telmethode. Lees de gebeurtenissen binnen de context van vervolging in Mekka, de migratie naar Medina, gemeenschapsrelaties en verdragen, niet als onbeperkte toestemming voor geweld.

Historische momenten
Volgens gangbare sira-overleveringen vond Badr in het tweede, Uhud in het derde en Khandaq in het vijfde jaar na de hidjra plaats. Deze dateringen komen uit historische overleveringen, niet uit door de Koran genoemde jaartallen. De Koran noemt Badr (3:123); 3:152 wordt in de context van Uhud uitgelegd en 33:9–27 betreft de belegering. Onderzoek de oorzaken en gevolgen van elke gebeurtenis afzonderlijk.

Vrede en verdragen
Volgens de sira werd het verdrag van Hudaybiyya in het zesde jaar gesloten en Mekka in het achtste ingenomen. Veel uitleggers verbinden de duidelijke overwinning in 48:1 met Hudaybiyya; er zijn ook andere interpretaties. De sira omvat ook aanbidding, onderwijs en het nakomen van verdragen. De Koran verbiedt grensoverschrijding (2:190); de Profeet verbood het doden van vrouwen en kinderen in oorlog (Sahih al-Bukhari 3015). Deze verwijzingen zijn geen volledige behandeling van het oorlogsrecht.

Controleer overleveringen
Onderscheid een vers, een betrouwbare hadith en een historisch bericht dat onderzoek vereist. Bekendheid bewijst geen juistheid. Begin met een sira-boek zoals “Ar-Rahiq al-Makhtum” en raadpleeg gespecialiseerde bronnen. Geschiedenis geeft personen of groepen geen bevoegdheid om oorlog te voeren. Dit is een inleiding, geen fatwa of gevechtsinstructie.`,
    },
    ghurba: {
      title: "Standvastigheid zonder isolatie", summary: "Je een vreemde voelen na het aannemen van de islam, familiebanden en veilige steun.",
      body: `Wat betekent ghurba?
De Profeet zei dat de islam als iets vreemds begon en opnieuw zo zal worden; goed nieuws voor de vreemdelingen (Sahih Muslim 145). Deze hadith is geen synoniem voor elke psychologische eenzaamheid en bewijst geen superioriteit van een persoon of groep alleen omdat die anders is. Blijf trouw aan je geloof bij weinig steun, maar veracht de samenleving niet; raadpleeg hadithcommentaren voor uitleg.

Eenzaamheid als nieuwe moslim
Gewoonten en relaties kunnen veranderen. Je hoeft niet onmiddellijk alles te beheersen of toegestane onderdelen van je cultuur te wissen. Leer de basis geleidelijk en zoek een betrouwbare moskee of veilige contacten in je taal. De Koran verbiedt spot en slechte vermoedens (49:11–12); eenzaamheid rechtvaardigt geen oordeel over andermans geloof.

Familie en goed gedrag
Religieverschil vereist geen breuk met je ouders. Gehoorzaam hen niet in veelgodendom, maar behandel hen goed (31:15). Wees goed en rechtvaardig tegenover wie je niet vanwege je geloof bestrijdt of uit je huis verdrijft (60:8). Je hoeft niet je werk, studie of alle vrienden op te geven; bespreek concrete situaties met een geleerde.

Veilige hulp
Kies mensen die je privacy en grenzen respecteren. Accepteer geen druk om je van familie af te zonderen, geld af te staan, privégegevens te delen of blind te gehoorzamen. Als bekendmaken van je islam gevaar oplevert, maak met een bevoegde persoon een veilig plan; bel bij direct gevaar de lokale hulpdiensten. Aanhoudend verdriet kan professionele hulp vereisen en bewijst geen zwak geloof. Dit is algemene begeleiding.`,
    },
  },
  ha: {
    patience: {
      title: "Haƙuri a lokacin jarabawa", summary: "Fuskantar baƙin ciki da dagewa ba tare da sakaci da aminci ko magani ba.",
      body: `Ma’anar haƙuri
Haƙuri shi ne dagewa wajen biyayya ga Allah, nisantar zunubi, da fuskantar wahala tare da ɗaukar matakan da suka dace. Ba yana nufin rashin jin zafi ko danne motsin rai ba. Alƙur’ani ya ce a nemi taimako da haƙuri da sallah (2:153), kuma ya yi wa masu haƙuri alkawarin lada mai girma (39:10).

Baƙin ciki da imani
Lokacin da ɗansa Ibrahim ya rasu, Annabi ya yi kuka. Ya bayyana cewa ido yana zubar da hawaye, zuciya tana baƙin ciki, amma muna faɗin abin da Ubangijinmu ya yarda da shi kawai (Sahih al-Bukhari 1303). Addu’a da neman taimako ba sa saɓa wa haƙuri. Ba za mu iya tabbatar da dalilin kowace masifa ba; tsananin jarabawa ba hujja ba ne cewa Allah yana ƙin ka.

Ƙananan matakai
Ka kula da sallah gwargwadon iko, ka yi addu’a da gaskiya, ka tattauna da amintaccen mutum. Ka yi amfani da hutu, magani da taimakon ƙwararre. A lokacin masifa za ka iya cewa: “Mu na Allah ne, kuma zuwa gare Shi za mu koma” (2:156). Rubuta ƙaramin mataki mai amfani shawara ce ta rayuwa, ba wata ibada ta musamman da aka wajabta ba.

Haƙuri ba yarda da cutarwa ba ne
Ba dole ka ci gaba da zama cikin tashin hankali ko cin zarafi ba, ko ka bar magani ko ka yi shiru game da haƙƙinka. Ka nemi kariya; a haɗarin gaggawa ka tuntuɓi hukumomin agajin yankinka. Idan baƙin ciki ya daɗe yana hana rayuwa, nemi ƙwararren lafiyar kwakwalwa. Wannan jagora ne na gama gari; tambayar addini ta kanka tana buƙatar malami mai ilimi.`,
    },
    fasting: {
      title: "Azumi da Ramadan", summary: "Gabatarwa ga azumin Ramadan, uzurai da aka yarda da su, da koyo cikin aminci.",
      body: `Menene azumi?
Azumin Ramadan wajibi ne ga Musulmi baligi mai hankali da iko, tare da la’akari da uzuran shari’a. Da niyyar azumi, ana barin abubuwan da ke karya shi daga fitowar alfijir na gaskiya zuwa faɗuwar rana (2:183–187). Cin abinci, shan ruwa da jima’i da gangan suna karya azumi. Ka tambayi malami game da niyya da sauran bayanai.

Sahur da buɗe baki
Sahur kafin alfijir sunna ne (Sahih al-Bukhari 1923); a buɗe baki bayan tabbatar da faɗuwar rana. Ka yi amfani da amintaccen jadawalin yankinka. Wuraren da ba su da sauyin dare da rana na yau da kullum suna buƙatar jagoranci na musamman. A lokacin da ba azumi, sha isasshen ruwa ka ci abinci mai dacewa; ka guji munanan halaye.

Uzurai da yanayi na musamman
Rashin lafiya da tafiya suna da rangwame da ƙa’idojin rama kwanaki daga baya (2:184–185). Mace mai haila ko jinin haihuwa ba ta azumi, kuma tana rama kwanakin daga baya. Mai ciki, mai shayarwa, tsoho da mai rashin lafiya mai ɗorewa suna buƙatar bayani bisa halinsu. Ka tambayi malami game da rama da fidya, likita kuma game da haɗarin lafiya. Fidya ba zaɓin maye gurbin azumi ba ce ga mai ikon yin azumi.

Magani da mantuwa
Idan ka ci ko ka sha saboda mantuwa, ka ci gaba da azumi (Sahih al-Bukhari 1933). Magunguna, allurai da na’urar shaƙar magani suna da bayanai da saɓanin ra’ayi; kada ka dakatar da maganin da kake buƙata da kanka.

Koyo a hankali
Ka kiyaye sallah, karatun Alƙur’ani na yau da kullum, da kyautata wa mutane. Wannan gabatarwa ce ta gama gari ga mai farawa, ba fatawa ta mutum ɗaya ba.`,
    },
    battles: {
      title: "Yaƙe-yaƙe a mahallin sira", summary: "Badr, Uhud, Khandaq, Hudaybiyya da buɗe Makka: bambanci tsakanin tarihi da hukuncin addini.",
      body: `Menene ghazwa?
A littattafan sira, ghazwa yawanci ita ce tafiyar runduna da Annabi ya halarta, ko an yi faɗa ko ba a yi ba. Tafiyar runduna da bai halarta ba ana kiranta sariyya. Yawan ya danganta da hanyar ƙidaya. A karanta abubuwan cikin mahallin tsanantawa a Makka, hijira zuwa Madina, hulɗar al’ummomi da yarjejeniyoyi; ba izinin tashin hankali marar iyaka ba ne.

Muhimman lokutan tarihi
Bisa sanannun riwayoyin sira, Badr ya faru a shekara ta biyu bayan hijira, Uhud ta uku, Khandaq ta biyar. Waɗannan kwanakin daga riwayoyin tarihi ne, ba ranakun da Alƙur’ani ya bayar ba. Alƙur’ani ya ambaci Badr (3:123); ana bayyana 3:152 cikin mahallin Uhud, kuma 33:9–27 ya shafi kewaye birni. A binciki dalilai da sakamakon kowace faɗa dabam.

Sulhu da yarjejeniyoyi
Bisa sira, yarjejeniyar Hudaybiyya ta kasance a shekara ta shida, buɗe Makka kuma ta takwas. Masu tafsiri da yawa sun danganta nasara bayyananniya a 48:1 da Hudaybiyya; akwai wasu bayanai. Sira ta ƙunshi ibada, koyarwa da cika yarjejeniyoyi. Alƙur’ani ya hana ƙetare iyaka (2:190); Annabi ya hana kashe mata da yara a yaƙi (Sahih al-Bukhari 3015). Waɗannan nassoshi ba cikakken bayanin dokokin yaƙi ba ne.

Binciken riwayoyi
A bambanta aya, ingantaccen hadisi da riwayar tarihi mai buƙatar bincike. Shaharar labari ba hujjar ingancinsa ba ce. Ka fara da littafin sira kamar “Ar-Rahiq al-Makhtum”, sannan ka duba madogarai na ƙwararru. Tarihi ba ya ba mutum ko ƙungiya ikon yin yaƙi. Wannan gabatarwa ce, ba fatawa ko umarnin yaƙi ba.`,
    },
    ghurba: {
      title: "Dagewa ba tare da keɓewa ba", summary: "Jin baƙunci bayan karɓar Musulunci, zumuncin iyali da taimako mai aminci.",
      body: `Ma’anar ghurba
Annabi ya ce Musulunci ya fara a matsayin baƙo kuma zai koma haka; albishir ga baƙin (Sahih Muslim 145). Hadisin ba ya nufin kowace kaɗaici ta zuciya, kuma bambanta da mutane kawai ba ya tabbatar da fifikon mutum ko ƙungiya. Ka dage a addini idan taimako ya yi kaɗan, amma kada ka raina al’umma; ka duba sharhin hadisi don cikakken bayani.

Kaɗaicin sabon Musulmi
Halaye da hulɗa za su iya sauyawa. Ba sai ka iya komai nan take ko ka kawar da al’adunka da aka yarda da su ba. Ka koyi tushe a hankali, ka nemi amintaccen masallaci ko abokai masu aminci a harshenka. Alƙur’ani ya hana izgili da mummunan zato (49:11–12); kaɗaici ba dalilin hukunta imanin wasu ba ne.

Iyali da kyautatawa
Bambancin addini ba ya wajabta yanke hulɗa da iyaye. Kada ka bi su cikin shirka, amma ka zauna da su cikin alheri (31:15). Ka kyautata kuma ka yi adalci ga waɗanda ba sa yaƙar ka saboda addini ko fitar da kai daga gidanka (60:8). Ba dole ka bar aiki, karatu ko duk abokai ba; ka tambayi malami game da takamaiman hali.

Taimako da aminci
Ka zaɓi masu mutunta sirrinka da iyakokinka. Kada ka yarda da matsin lamba na keɓewa daga iyali, bayar da kuɗi, bayyana sirri ko biyayya makaho. Idan bayyana Musuluncinka yana jawo haɗari, shirya hanya mai aminci da wanda ya dace; a gaggawa ka kira agajin yankinka. Baƙin ciki mai ɗorewa na iya buƙatar ƙwararre, ba hujjar raunin imani ba ne. Wannan jagora ne na gama gari.`,
    },
  },
  am: {
    patience: {
      title: "በፈተና ወቅት ትዕግሥት", summary: "ደህንነትንና ሕክምናን ሳይተዉ ሐዘንን መቋቋምና ጽናትን መጠበቅ።",
      body: `ሰብር ምንድን ነው?
ሰብር አላህን በመታዘዝ መጽናት፣ ከኃጢአት መራቅና ተገቢ ጥረት እያደረጉ ፈተናን መቋቋም ነው። ሕመም አለመሰማት ወይም ስሜትን ማፈን አይደለም። ቁርአን በትዕግሥትና በሶላት እርዳታ እንድንፈልግ ያዛል (2:153)፤ ለታጋሾችም ታላቅ ምንዳ ይገልጻል (39:10)።

ሐዘንና እምነት
ልጃቸው ኢብራሂም ሲሞት ነቢዩ አለቀሱ። ዓይን እንባ ታፈሳለች፣ ልብ ያዝናል፣ ግን ጌታችንን የሚያስደስት ብቻ እንናገራለን ብለው ገለጹ (ሰሒሕ አል-ቡኻሪ 1303)። ዱዓ ማድረግና እርዳታ መጠየቅ ትዕግሥትን አይቃረንም። የእያንዳንዱን መከራ ምክንያት በእርግጥ ማወቅ አንችልም፤ ከባድ ፈተና አላህ እንደሚጠላዎት ማስረጃ አይደለም።

ትንንሽ እርምጃዎች
እንደ አቅምዎ ሶላትን ይጠብቁ፣ በቅንነት ዱዓ ያድርጉ፣ ከታመነ ሰው ጋር ይነጋገሩ። እረፍት፣ ሕክምናና የባለሙያ ድጋፍ ይጠቀሙ። በመከራ ጊዜ “እኛ የአላህ ነን፣ ወደ እርሱም እንመለሳለን” ማለት ይችላሉ (2:156)። ጠቃሚ ትንሽ እርምጃ መጻፍ ተግባራዊ ሐሳብ ነው፣ ልዩ ግዴታ የሆነ አምልኮ አይደለም።

ትዕግሥት ጉዳትን መቀበል አይደለም
በጥቃት ወይም በበደል ውስጥ መቆየት፣ ሕክምናን መተው ወይም ስለ መብትዎ ዝም ማለት አያስፈልግም። ጥበቃ ይፈልጉ፤ አፋጣኝ አደጋ ሲኖር የአካባቢዎን የአደጋ ጊዜ አገልግሎት ያግኙ። ረጅም ሐዘን ሕይወትን ካስተጓጎለ የአእምሮ ጤና ባለሙያን ያማክሩ። ይህ አጠቃላይ መመሪያ ነው፤ የግል ሃይማኖታዊ ጥያቄ ብቁ ምሁር ይፈልጋል።`,
    },
    fasting: {
      title: "ጾምና ረመዳን", summary: "ስለ ረመዳን ጾም፣ ስለ ተፈቀዱ ልዩ ሁኔታዎችና በደህና ስለ መማር መግቢያ።",
      body: `ጾም ምንድን ነው?
ሃይማኖታዊ ልዩ ፈቃዶችን በመጠበቅ፣ የረመዳን ጾም በአቅመ አዳም የደረሰ፣ አእምሮው ጤነኛና መጾም በሚችል ሙስሊም ላይ ግዴታ ነው። በጾም ኒያ ከእውነተኛው ጎህ እስከ ፀሐይ መጥለቅ ጾምን ከሚያፈርሱ ነገሮች ይታቀቡ (2:183–187)። ሆን ብሎ መብላት፣ መጠጣትና ወሲባዊ ግንኙነት ጾምን ያፈርሳሉ። ስለ ኒያና ሌሎች ዝርዝሮች ብቁ አስተማሪን ይጠይቁ።

ሱሑርና ኢፍጣር
ከጎህ በፊት የሚበላው ሱሑር ሱና ነው (ሰሒሕ አል-ቡኻሪ 1923)፤ ፀሐይ መጥለቋ ሲረጋገጥ ጾምን ይፍቱ። የታመነ የአካባቢ የጊዜ ሰሌዳ ይጠቀሙ። መደበኛ የቀንና የሌሊት ተለዋዋጭነት የሌላቸው አካባቢዎች ልዩ መመሪያ ይፈልጋሉ። ከጾም ሰዓት ውጭ በቂ ውኃና ተገቢ ምግብ ይውሰዱ፤ መጥፎ ጠባይንም ያስወግዱ።

ልዩ ሁኔታዎች
ሕመምና ጉዞ ፈቃዶችና ቀናትን በኋላ የመተካት ደንቦች አሏቸው (2:184–185)። በወር አበባና ከወሊድ በኋላ በሚኖር ደም ጊዜ አይጾምም፤ ቀናቱ በኋላ ይተካሉ። እርግዝና፣ ጡት ማጥባት፣ እርጅናና ሥር የሰደደ ሕመም እንደ ሁኔታው ዝርዝር ይፈልጋሉ። ስለ ቀናት መተካትና ፊድያ ምሁርን፣ ስለ ጤና አደጋ ሐኪምን ያማክሩ። መጾም ለሚችል ሰው ፊድያ በምርጫ የሚተካ አማራጭ አይደለም።

መድኃኒትና በመርሳት መብላት
በመርሳት ከበሉ ወይም ከጠጡ ጾምዎን ይቀጥሉ (ሰሒሕ አል-ቡኻሪ 1933)። መድኃኒት፣ መርፌና ኢንሄለር ዝርዝሮችና የምሁራን ልዩነቶች አሏቸው፤ አስፈላጊ ሕክምናን በራስዎ አያቁሙ።

በደረጃ ይማሩ
ሶላትን፣ መደበኛ የቁርአን ንባብንና ለሰዎች መልካም መሆንን ይጠብቁ። ይህ ለጀማሪ አጠቃላይ መግቢያ ነው፣ የግል ፈትዋ አይደለም።`,
    },
    battles: {
      title: "ዘመቻዎች በሲራ አውድ", summary: "በድር፣ ኡሑድ፣ ኸንደቅ፣ ሑደይቢያና የመካ ድል፤ ታሪክን ከሃይማኖታዊ ፍርድ መለየት።",
      body: `ገዝዋ ምንድን ነው?
በሲራ መጻሕፍት ገዝዋ ብዙውን ጊዜ ነቢዩ የተሳተፉበት ዘመቻ ነው፣ ጦርነት ቢኖርም ባይኖርም። እሳቸው ያልተሳተፉበት የቡድን ዘመቻ ሰሪያ ይባላል። ቁጥሩ እንደ አቆጣጠሩ ይለያያል። ክስተቶቹን በመካ ስደት፣ ወደ መዲና ሂጅራ፣ በማኅበረሰቦች ግንኙነትና ስምምነቶች አውድ ያንብቡ፤ ያልተገደበ የጥቃት ፈቃድ አይደለም።

የታሪክ ደረጃዎች
በታወቁ የሲራ ትረካዎች በድር በሁለተኛው፣ ኡሑድ በሦስተኛው፣ ኸንደቅ በአምስተኛው የሂጅራ ዓመት ተከሰቱ። እነዚህ ዓመታት ከታሪክ ትረካ ናቸው፣ ቁርአን የሰጣቸው ቀናት አይደሉም። ቁርአን በድርን በስም ይጠቅሳል (3:123)፤ 3:152 በኡሑድ አውድ ይብራራል፣ 33:9–27 ደግሞ ከከበባው ጋር ይያያዛል። የእያንዳንዱን ክስተት ምክንያትና ውጤት ለየብቻ ይመርምሩ።

ሰላምና ስምምነቶች
በሲራ መሠረት የሑደይቢያ ስምምነት በስድስተኛው፣ የመካ ድል በስምንተኛው ዓመት ነበሩ። ብዙ ተፍሲር ምሁራን በ48:1 ያለውን ግልጽ ድል ከሑደይቢያ ጋር ያያይዛሉ፤ ሌሎች ትርጓሜዎችም አሉ። ሲራ አምልኮን፣ ትምህርትንና ስምምነት መጠበቅንም ያካትታል። ቁርአን ድንበር ማለፍን ይከለክላል (2:190)፤ ነቢዩ በጦርነት ሴቶችንና ሕፃናትን መግደል ከለከሉ (ሰሒሕ አል-ቡኻሪ 3015)። እነዚህ ማጣቀሻዎች የጦርነት ሕግ ሙሉ ማብራሪያ አይደሉም።

ትረካዎችን ያረጋግጡ
አንቀጽን፣ የተረጋገጠ ሐዲስንና ምርመራ የሚፈልግ የታሪክ ትረካን ይለዩ። የታሪክ ተወዳጅነት ለእውነቱ ማስረጃ አይደለም። እንደ “አር-ረሒቅ አል-መኽቱም” ባለ የሲራ መጽሐፍ ይጀምሩ፣ ልዩ ምንጮችንም ይመልከቱ። ታሪክ ለግለሰቦች ወይም ቡድኖች ጦርነት የማድረግ ሥልጣን አይሰጥም። ይህ መግቢያ ነው፣ ፈትዋ ወይም የጦርነት መመሪያ አይደለም።`,
    },
    ghurba: {
      title: "ያለ መገለል ጽናት", summary: "እስልምናን ከተቀበሉ በኋላ ብቸኝነት፣ የቤተሰብ ግንኙነትና ደህንነቱ የተጠበቀ ድጋፍ።",
      body: `ጉርባ ምን ማለት ነው?
ነቢዩ እስልምና እንደ እንግዳ ጀመረ፣ እንደገናም እንዲሁ ይሆናል፤ ለእንግዶች የምሥራች ብለዋል (ሰሒሕ ሙስሊም 145)። ይህ ሐዲስ ሁሉንም የስነ ልቦና ብቸኝነት አይወክልም። ከሌሎች መለየት ብቻ የሰው ወይም የቡድን ብልጫ ማስረጃ አይደለም። ድጋፍ ሲያንስ በእምነት ይጽኑ፣ ግን ማኅበረሰብን አይናቁ፤ ለዝርዝር የሐዲስ ማብራሪያን ይመልከቱ።

የአዲስ ሙስሊም ብቸኝነት
ልማዶችና ግንኙነቶች ሊለወጡ ይችላሉ። ግን ሁሉንም ወዲያው ማወቅ ወይም የተፈቀዱ የባህልዎን ክፍሎች መተው አያስፈልግም። መሠረታዊ ነገሮችን ቀስ በቀስ ይማሩ፣ በቋንቋዎ የታመነ መስጊድ ወይም ደህንነቱ የተጠበቀ ወዳጅነት ይፈልጉ። ቁርአን መሳለቅንና መጥፎ ጥርጣሬን ይከለክላል (49:11–12)፤ ብቸኝነት በሌሎች እምነት ላይ ለመፍረድ ምክንያት አይደለም።

ቤተሰብና መልካም ግንኙነት
የሃይማኖት ልዩነት ከወላጆች ጋር ግንኙነት መቁረጥን አያስገድድም። በሽርክ ሳይታዘዙአቸው በመልካም አብረዋቸው ይኑሩ (31:15)። በሃይማኖትዎ ምክንያት የማይዋጉዎትን ወይም ከቤትዎ የማያስወጡዎትን በበጎነትና በፍትሕ ይያዙ (60:8)። ሥራን፣ ትምህርትን ወይም ሁሉንም ጓደኞች መተው አያስፈልግም፤ ስለ ተወሰነ ሁኔታ ምሁርን ይጠይቁ።

ደህንነትና እርዳታ
የግል መረጃዎንና ድንበሮችዎን የሚያከብሩ ሰዎች ይምረጡ። ከቤተሰብ ለመለየት፣ ገንዘብ ለመስጠት፣ የግል መረጃ ለመግለጥ ወይም በጭፍን ለመታዘዝ ግፊትን አይቀበሉ። እስልምናዎን ማሳወቅ አደጋ ካመጣ ከብቁ ሰው ጋር ደህንነቱ የተጠበቀ ዕቅድ ያዘጋጁ፤ በአፋጣኝ አደጋ የአካባቢዎን አገልግሎቶች ይጥሩ። ቀጣይ ሐዘን የባለሙያ ድጋፍ ሊፈልግ ይችላል፣ የደካማ እምነት ማስረጃ አይደለም። ይህ አጠቃላይ መመሪያ ነው።`,
    },
  },
};

export const WORLD_GUIDANCE_TRANSLATIONS: (Text & {
  slug: Slug; locale: Locale; trust: TranslationTrust; reviewNote: string;
})[] = WORLD_DAWAH_LOCALES.flatMap(({ id: locale }) =>
  (Object.keys(DATA[locale]) as Slug[]).map((slug) => ({
    ...DATA[locale][slug], slug, locale,
    trust: { translator: "", reviewer: "", reviewedAt: "", certainty: "informational", sources: 0 },
    reviewNote: WORLD_DAWAH_PENDING[locale],
  })),
);