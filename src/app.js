"use strict";
/* ---------- Settings filled in by the build ---------- */
const ABOUT = /*__ABOUT__*/;   // { author, linkedin, github, repo, version, tailor }  (tailor = the tailoring server address, empty turns step 2 off)
const MUNIS = /*__MUNIS__*/;   // [municipality, county] for every Swedish municipality
const TITLES = /*__TITLES__*/;   // [[english titles], [swedish words]] for common jobs, from src/titles.txt

/* ---------- Words in both languages ---------- */
const I18N = {
  "eyebrow": ["Live job ads", "Lediga jobb just nu"],
  "pal": ["Colours", "Färger"], "pal.seafoam": ["Seafoam and sunshine", "Havsgrönt och solsken"], "pal.lavender": ["Lavender and peach", "Lavendel och persika"],
  "pal.ocean": ["Ocean and mint", "Havsblått och mint"], "pal.terracotta": ["Terracotta and sand", "Terrakotta och sand"],
  "h1": ["Find who's hiring", "Hitta vem som anställer"],
  "lede": ["Pick a place and add the words that describe the work you want, like a job title, a skill or a method. The app searches Platsbanken and other job sites, groups the ads by employer and keeps track of where you've applied.",
    "Välj en ort och skriv orden som beskriver jobbet du vill ha, till exempel en yrkestitel, en kunskap eller en metod. Appen söker i Platsbanken och på andra jobbsajter, grupperar annonserna per arbetsgivare och håller koll på var du har sökt."],
  "country": ["Country", "Land"], "place": ["City or county", "Ort eller län"],
  "place.ph": ["e.g. Göteborg or Skåne län, empty for the whole country", "t.ex. Göteborg eller Skåne län, tomt för hela landet"],
  "addr.else": ["address given: {m}", "angiven adress: {m}"],
  "distance": ["Distance", "Avstånd"], "r0": ["Only this municipality", "Bara den här kommunen"], "r10": ["Within 10 km", "Inom 10 km"], "r25": ["Within 25 km", "Inom 25 km"], "r50": ["Within 50 km", "Inom 50 km"], "r100": ["Within 100 km", "Inom 100 km"],
  "published": ["Published", "Publicerad"], "anytime": ["Any time", "När som helst"], "d1": ["Last 24 hours", "Senaste dygnet"], "d7": ["Last 7 days", "Senaste 7 dagarna"], "d30": ["Last 30 days", "Senaste 30 dagarna"],
  "keywords": ["Keywords", "Sökord"], "kw.ph": ["Press Enter or type a comma after each one, e.g. project manager, Python, FMEA", "Tryck Enter eller skriv komma efter varje, t.ex. projektledare, Python, FMEA"],
  "kw.typing": ["This is searched as one exact phrase. To search for different things, press Enter or type a comma between them.", "Det här söks som en exakt fras. Vill du söka på olika saker, tryck Enter eller skriv komma mellan dem."],
  "split.text0": ["No ads in Sweden use the exact phrase \"{phrase}\". Search for {parts} as separate keywords instead?", "Inga annonser i Sverige har den exakta frasen \"{phrase}\". Vill du söka på {parts} som separata sökord i stället?"],
  "split.text1": ["Only 1 ad in Sweden uses the exact phrase \"{phrase}\". Search for {parts} as separate keywords instead?", "Bara 1 annons i Sverige har den exakta frasen \"{phrase}\". Vill du söka på {parts} som separata sökord i stället?"],
  "split.textN": ["Only {n} ads in Sweden use the exact phrase \"{phrase}\". Search for {parts} as separate keywords instead?", "Bara {n} annonser i Sverige har den exakta frasen \"{phrase}\". Vill du söka på {parts} som separata sökord i stället?"],
  "split.yes": ["Search them separately", "Sök på dem var för sig"], "split.no": ["Keep the phrase", "Behåll frasen"],
  "split.done": ["Now searching {parts} separately and showing ads that mention all of them. Untick Ads with every keyword to see ads with any of them.", "Söker nu på {parts} var för sig och visar annonser som nämner alla. Bocka ur Annonser med alla sökord för att se annonser med något av dem."],
  "alt.title": ["Swedish ads use this word for {term}, so it's searched too", "Svenska annonser använder det här ordet för {term}, så det söks också"],
  "alt.remove": ["Don't search {t}", "Sök inte på {t}"],
  "exclude": ["Leave out ads with", "Uteslut annonser med"], "ex.ph": ["e.g. senior, säljare", "t.ex. senior, säljare"],
  "o.links": ["Include other job sites", "Ta med andra jobbsajter"], "o.remote": ["Remote work possible", "Distansarbete möjligt"], "o.noexp": ["No experience needed", "Ingen erfarenhet krävs"],
  "search": ["Search", "Sök"],
  "s.co": ["employers", "arbetsgivare"], "s.op": ["matching roles", "matchande jobb"], "s.new": ["new since your last search", "nya sedan din senaste sökning"], "s.app": ["roles you're tracking", "jobb du följer"],
  "tabs.label": ["Views", "Vyer"], "tab.res": ["Find jobs", "Hitta jobb"], "tab.app": ["My applications", "Mina ansökningar"], "tab.mentor": ["Mentor", "Mentor"],
  "app.eyebrow": ["Saved in this browser", "Sparat i den här webbläsaren"], "app.h1": ["My applications", "Mina ansökningar"],
  "app.lede": ["Every role you've saved or applied for, with your notes. They stay here when you search for something else. They're stored only in this browser on this device, so keep a copy.", "Alla jobb du har sparat eller sökt, med dina anteckningar. De ligger kvar här när du söker efter något annat. De sparas bara i den här webbläsaren på den här enheten, så spara en kopia."],
  "filters.label": ["Filter the results", "Filtrera resultaten"], "filter": ["Filter", "Filtrera"], "filter.ph": ["Employer, role, place or contact", "Arbetsgivare, jobb, ort eller kontakt"],
  "field": ["Field", "Yrkesområde"], "allfields": ["All fields", "Alla yrkesområden"], "employment": ["Employment", "Anställning"], "any": ["Any", "Alla"], "perm": ["Permanent", "Tillsvidare"], "temp": ["Temporary", "Tidsbegränsad"],
  "sort": ["Sort", "Sortera"], "sort.roles": ["Most matching roles", "Flest matchande jobb"], "sort.newest": ["Newest ad", "Nyaste annonsen"], "sort.deadline": ["Closing soonest", "Sista ansökningsdag först"], "sort.name": ["A–Z", "A–Ö"],
  "showonly": ["Show only", "Visa bara"], "f.all": ["Ads with every keyword", "Annonser med alla sökord"], "f.new": ["New since last search", "Nya sedan senaste sökningen"], "f.direct": ["Employers hiring directly", "Arbetsgivare som anställer direkt"], "f.hidden": ["Show employers I've hidden", "Visa dolda arbetsgivare"],
  "expand": ["Expand all", "Öppna alla"], "collapse": ["Collapse all", "Stäng alla"], "expand.confirm": ["Open all {n}? Click again", "Öppna alla {n}? Klicka igen"], "export": ["Export CSV", "Exportera CSV"], "export.xlsx": ["Excel file", "Excel-fil"],
  "count.hidden": ["{n} roles hidden by {f}", "{n} jobb dolda av {f}"], "count.clear": ["Clear filters", "Rensa filter"],
  "edit.search": ["Edit search", "Ändra sökningen"],
  "next.label": ["Next:", "Nästa steg:"], "next.mail": ["Email {name}", "Mejla {name}"], "next.copy": ["Copy a message to send", "Kopiera ett meddelande"],
  "next.applied": ["If you haven't heard back in a week or two, follow up. The card at the top will remind you.", "Har du inte hört något om en vecka eller två, hör av dig. Kortet överst påminner dig."],
  "next.applied.body": ["Hi{name},\n\nI applied for the {role} role and wanted to ask how the recruitment is going. I'm still very interested and happy to tell you more.\n\nKind regards", "Hej{name}!\n\nJag sökte tjänsten som {role} och ville höra hur rekryteringen går. Jag är fortfarande mycket intresserad och berättar gärna mer.\n\nVänliga hälsningar"],
  "next.interview": ["Prepare with likely questions and answers from your own CV.", "Förbered dig med troliga frågor och svar från ditt eget CV."], "next.prep": ["Interview prep", "Intervjuförberedelse"],
  "next.rejected": ["Ask what made the difference. A short, friendly email often gets an answer, and it helps with the next one.", "Fråga vad som avgjorde. Ett kort och vänligt mejl får ofta svar, och det hjälper inför nästa ansökan."],
  "next.fb.subject": ["Feedback on my application for {role}", "Återkoppling på min ansökan till {role}"],
  "next.rejected.body": ["Hi{name},\n\nThank you for letting me know about the {role} role. If you have a moment, could you tell me briefly what made the difference, or what I could do better next time? It would help me a lot.\n\nKind regards", "Hej{name}!\n\nTack för beskedet om tjänsten som {role}. Har du möjlighet att kort berätta vad som avgjorde, eller vad jag kan göra bättre till nästa gång? Det skulle hjälpa mig mycket.\n\nVänliga hälsningar"],
  "next.offer": ["Congratulations! Before you say yes, get the salary, start date, hours and kind of employment in writing.", "Grattis! Innan du tackar ja, få lön, startdatum, arbetstid och anställningsform skriftligt."],
  "fn.title": ["How it's going", "Så går det"], "fn.sent": ["applications sent", "skickade ansökningar"], "fn.talks": ["interviews or offers", "intervjuer eller erbjudanden"],
  "fn.offers": ["offers", "erbjudanden"], "fn.no": ["said no", "nej"], "fn.waiting": ["waiting to hear", "väntar på svar"],
  "fn.line": ["{talks} of your {sent} applications have reached an interview or an offer.", "{talks} av dina {sent} ansökningar har lett till intervju eller erbjudande."],
  "fn.line0": ["None of your {sent} applications has reached an interview yet. Most job searches take many applications, so this is common.", "Ingen av dina {sent} ansökningar har lett till intervju ännu. De flesta behöver söka många jobb, så det är vanligt."], "filters.btn": ["Filter and sort", "Filtrera och sortera"],
  "how": ["How this works", "Så fungerar det"],
  "foot.sources": ["<b>Sources.</b> Sweden: live ads on Platsbanken (Arbetsförmedlingen) and other Swedish job sites collected by JobTech, such as The Hub and Ledigajobb. Each search goes straight from your browser to those open services. More countries can be added later.",
    "<b>Källor.</b> Sverige: aktuella annonser i Platsbanken (Arbetsförmedlingen) och från andra svenska jobbsajter som JobTech samlar in, till exempel The Hub och Ledigajobb. Varje sökning går direkt från din webbläsare till de öppna tjänsterna. Fler länder kan läggas till senare."],
  "foot.keywords": ["<b>Keywords.</b> Each keyword is searched on its own and the results are combined, so an ad shows up if it matches any of them. Write a phrase like software engineer as it is and it's searched as a phrase. The green tags on a role show which of your keywords appear in the ad. A grey tag means Platsbanken matched the ad on a related word instead, for example a synonym or the occupation. Turn on Ads with every keyword to keep only ads that mention all of them. Most ads on Platsbanken are in Swedish, so when you write a common job title in English, like project manager, the word Swedish ads use, like projektledare, is searched too. It shows next to your keyword, and its × removes it.",
    "<b>Sökord.</b> Varje sökord söks för sig och resultaten slås ihop, så en annons visas om den matchar något av dem. Skriv en fras som undersköterska natt som den är, så söks den som en fras. De gröna etiketterna på ett jobb visar vilka av dina sökord som finns i annonsen. En grå etikett betyder att Platsbanken matchade annonsen på ett närliggande ord, till exempel en synonym eller yrket. Slå på Annonser med alla sökord för att bara behålla annonser som nämner alla. Skriver du en vanlig yrkestitel på engelska, som project manager, söks också ordet som svenska annonser använder, som projektledare. Det syns bredvid ditt sökord och tas bort med sitt ×."],
  "foot.place": ["<b>Place.</b> Pick a municipality and a distance, or a whole county. Distance is measured from the centre of the place you pick, so neighbouring municipalities are included.",
    "<b>Ort.</b> Välj en kommun och ett avstånd, eller ett helt län. Avståndet räknas från mitten av orten du väljer, så närliggande kommuner kommer med."],
  "foot.history": ["<b>Hiring history.</b> When you open an employer, the app checks Platsbanken's archive for the past two years. It shows how often they've advertised similar roles, which tells you whether this kind of job comes up there regularly. Know before you apply points out patterns worth asking about: the same job advertised again and again, hiring that has slowed or grown, and how many of their jobs are fixed-term. Each comes with a question for the interview. It's worked out in your browser from their ads alone, with no AI.",
    "<b>Tidigare annonser.</b> När du öppnar en arbetsgivare kollar appen Platsbankens arkiv för de senaste två åren. Där ser du hur ofta de har annonserat liknande jobb, och alltså om den sortens jobb brukar dyka upp hos dem. Bra att veta innan du söker pekar ut mönster som är värda att fråga om: samma jobb som annonseras om och om igen, anställningar som har minskat eller ökat och hur många av jobben som är visstid. Till varje hör en fråga att ställa på intervjun. Det räknas ut i din webbläsare enbart från deras annonser, utan AI."],
  "foot.data": ["<b>Your data.</b> Saved roles, statuses, notes and contacts you add stay in the browser you use. Nobody else sees them and they aren't sent anywhere. Download a copy now and then to keep them safe.",
    "<b>Dina uppgifter.</b> Sparade jobb, statusar, anteckningar och kontakter du lägger till stannar i webbläsaren du använder. Ingen annan ser dem och de skickas ingenstans. Ladda ner en kopia ibland så att de inte försvinner."],
  "foot.backup": ["Back up or restore your saved data", "Säkerhetskopiera eller läs in dina sparade uppgifter"],
  "tab.res.s": ["Jobs", "Jobb"], "tab.app.s": ["Applications", "Ansökningar"],
  "about": ["About Job Finder", "Om Job Finder"],
  "about.indep": ["Job Finder is a free, independent tool. It is not made by, affiliated with or endorsed by Arbetsförmedlingen. Job ads come from Arbetsförmedlingen's open data, published through <a href=\"https://jobtechdev.se\" target=\"_blank\" rel=\"noopener\">JobTech Dev</a>. Always check the original ad before you apply.",
    "Job Finder är ett gratis och fristående verktyg. Det är inte gjort av, kopplat till eller godkänt av Arbetsförmedlingen. Annonserna kommer från Arbetsförmedlingens öppna data, som publiceras via <a href=\"https://jobtechdev.se\" target=\"_blank\" rel=\"noopener\">JobTech Dev</a>. Kontrollera alltid originalannonsen innan du söker."],
  "about.privacy": ["<b>Privacy.</b> No account, no cookies, no tracking. The only things that leave your browser are your searches and employer logos, which go directly to Arbetsförmedlingen's open job ad services. To show fairs and events, it also downloads the public event calendars of Stockholmsmässan, Kistamässan, Malmömässan and Visit Sweden; your search words are not sent to them. Everything you save stays on your device.",
    "<b>Integritet.</b> Inget konto, inga kakor, ingen spårning. Det enda som lämnar din webbläsare är dina sökningar och arbetsgivarnas logotyper, som hämtas direkt från Arbetsförmedlingens öppna annonstjänster. För att visa mässor och evenemang hämtar appen också de öppna evenemangskalendrarna hos Stockholmsmässan, Kistamässan, Malmömässan och Visit Sweden; dina sökord skickas inte dit. Allt du sparar stannar på din enhet."],
  "credit": ["Made by {name}.", "Gjord av {name}."], "credit.code": ["Source code on GitHub", "Källkoden på GitHub"], "version": ["Version {v}", "Version {v}"],

  // Step 2: tailoring an application
  "about.privacy.ai": ["<b>Privacy.</b> No account, no cookies, no tracking. Your searches and employer logos go directly to Arbetsförmedlingen's open job ad services. To show fairs and events, the app also downloads the public event calendars of Stockholmsmässan, Kistamässan, Malmömässan and Visit Sweden; your search words are not sent to them. If you use Translate ad, only the job ad text is sent to the Job Finder server and an AI model hosted by Scaleway in Paris; your CV is not needed or sent. Your CV leaves your browser only when you press Generate in step 2 or Get advice in the Mentor, together with the job ad for step 2. The server keeps no copy. Everything you save stays on your device.",
    "<b>Integritet.</b> Inget konto, inga kakor, ingen spårning. Dina sökningar och arbetsgivarnas logotyper hämtas direkt från Arbetsförmedlingens öppna annonstjänster. För att visa mässor och evenemang hämtar appen också de öppna evenemangskalendrarna hos Stockholmsmässan, Kistamässan, Malmömässan och Visit Sweden; dina sökord skickas inte dit. Om du översätter en annons skickas bara annonstexten till Job Finders server och en AI-modell hos Scaleway i Paris; ditt CV behövs inte och skickas inte. Ditt CV lämnar webbläsaren bara när du trycker på Skapa i steg 2 eller Få råd i Mentorn, tillsammans med annonsen i steg 2. Servern sparar ingen kopia. Allt du sparar stannar på din enhet."],
  "tl.open": ["Tailor my application", "Anpassa min ansökan"],
  "tr.btn": ["Translate ad to English", "Översätt annonsen till svenska"], "tr.again": ["Translate again", "Översätt igen"], "tr.busy": ["Translating…", "Översätter…"], "tr.go": ["Translate", "Översätt"],
  "tr.ask": ["Enter your access code to translate. Your CV is not needed or sent.", "Skriv in din åtkomstkod för att översätta. Ditt CV behövs inte och skickas inte."],
  "tr.wait": ["Translating the full ad…", "Översätter hela annonsen…"],
  "tr.note": ["AI translation. Check the original ad before you apply.", "AI-översättning. Kontrollera originalannonsen innan du söker."],
  "tr.e.code": ["That access code wasn't accepted. Check it or ask for a new one.", "Åtkomstkoden godkändes inte. Kontrollera den eller be om en ny."],
  "tr.e.limit": ["This code has reached its translation limit ({perHour} an hour, {perDay} a day). Try again later. Tailoring and the Mentor are counted separately.", "Koden har nått sin gräns för översättningar ({perHour} i timmen, {perDay} per dag). Försök igen senare. Anpassning och Mentorn räknas för sig."],
  "tr.e.ad": ["The full ad could not be retrieved. Open the original ad and try again.", "Hela annonsen kunde inte hämtas. Öppna originalannonsen och försök igen."],
  "tr.e.big": ["This ad is too long to translate in one go. Open the original ad instead.", "Annonsen är för lång för att översättas på en gång. Öppna originalannonsen i stället."],
  "tr.e.origin": ["The translation service doesn't accept requests from this page yet.", "Översättningstjänsten tar inte emot anrop från den här sidan än."],
  "tr.e.timeout": ["The translation took too long. Try again.", "Översättningen tog för lång tid. Försök igen."],
  "tr.e.network": ["Couldn't reach the translation service. Check your connection and try again.", "Kunde inte nå översättningstjänsten. Kontrollera uppkopplingen och försök igen."],
  "tr.e.service": ["The translation service couldn't answer right now. Try again shortly.", "Översättningstjänsten kunde inte svara just nu. Försök igen om en stund."],
  "tl.eyebrow": ["Step 2 · tailor your application", "Steg 2 · anpassa din ansökan"], "tl.close": ["Close", "Stäng"],
  "tl.ad": ["The job ad", "Annonsen"], "tl.ad.ph": ["Paste the full job ad here", "Klistra in hela annonsen här"], "tl.ad.loading": ["Fetching the full ad…", "Hämtar hela annonsen…"],
  "tl.ad.hint": ["Fetched from Platsbanken. You can edit it, for example to cut parts that don't matter.", "Hämtad från Platsbanken. Du kan ändra i den, till exempel stryka delar som inte spelar roll."],
  "tl.ad.hintlinks": ["This ad is on {site}, so only a short extract is shown. Open the ad and paste the full text here for a much better result.", "Annonsen ligger på {site}, så här syns bara ett kort utdrag. Öppna annonsen och klistra in hela texten här för ett mycket bättre resultat."],
  "tl.cv": ["Your CV", "Ditt CV"], "tl.cv.ph": ["Paste your CV as text, or load a Word file", "Klistra in ditt CV som text, eller hämta en Word-fil"],
  "tl.cv.hint": ["Kept in this browser, reused for every job and shared with the Mentor.", "Sparas i den här webbläsaren, används för alla jobb och delas med Mentorn."],
  "tl.load": ["Load from file", "Hämta från fil"],
  "tl.loaded": ["Loaded {name}. Check that the text looks right.", "Hämtade {name}. Kontrollera att texten ser rätt ut."],
  "tl.loadfail": ["Couldn't read that file. Open it in Word, select all, copy and paste it here.", "Kunde inte läsa filen. Öppna den i Word, markera allt, kopiera och klistra in här."],
  "tl.bigfile": ["That file is too large to be a CV (over 10 MB, or more than 100,000 characters of text). Open it, copy the CV text and paste it here.", "Filen är för stor för att vara ett CV (över 10 MB eller mer än 100 000 tecken text). Öppna den, kopiera CV-texten och klistra in här."],
  "tl.pdf": ["PDF files can't be read here. Open the PDF, select all the text, copy and paste it here, or save the CV as a Word file.", "PDF-filer går inte att läsa här. Öppna PDF:en, markera all text, kopiera och klistra in här, eller spara CV:t som Word-fil."],
  "tl.code": ["Access code", "Åtkomstkod"], "tl.lang": ["Write in", "Skriv på"],
  "tl.code.hint": ["The AI step is a free beta. Ask {who} for an access code.", "AI-steget är en gratis beta. Be {who} om en åtkomstkod."],
  "tl.code.who": ["the person who shared Job Finder with you", "den som delade Job Finder med dig"],
  "tl.extra": ["Wishes for the text (optional)", "Önskemål om texten (valfritt)"],
  "tl.extra.ph": ["e.g. keep it short, mention that I can start in March", "t.ex. håll det kort, nämn att jag kan börja i mars"],
  // What the CV leaves out: written under an answer, used like the CV for this job, and the task run again
  "tl.more": ["Anything your CV leaves out?", "Något som ditt CV saknar?"],
  "terms.hint": ["Words from the ad that your CV doesn't use. Pick one only if it's true for you, then say how below, for example which job it was in. Only what you write there counts as yours.", "Ord från annonsen som ditt CV inte använder. Välj ett bara om det stämmer för dig, och skriv sedan hur nedanför, till exempel i vilket jobb. Bara det du skriver där räknas som ditt."],
  "tl.more.hint": ["Something true you forgot, like a course, a tool you used or a task in one of your jobs. Say which job it belongs to. It's used like your CV for this job only, and the fact check counts it as yours, so write only what you could talk about in an interview.",
    "Något som stämmer men som du glömt, till exempel en kurs, ett verktyg du använt eller en uppgift i ett av dina jobb. Skriv vilket jobb det hör till. Det används som ditt CV, bara för det här jobbet, och faktakontrollen räknar det som ditt, så skriv bara det du kan berätta om på en intervju."],
  "tl.more.ph": ["e.g. In my last job I also trained new staff. Forklift licence, 2019.", "t.ex. I mitt senaste jobb lärde jag också upp nyanställda. Truckkort, 2019."],
  "tl.more.go.doc": ["Tailor again with this", "Anpassa igen med detta"], "tl.more.go": ["Generate again with this", "Skapa igen med detta"],
  "tl.more.tocv": ["Add to my CV for every job", "Lägg till i mitt CV för alla jobb"],
  "tl.more.used": ["This text was written with what you added.", "Den här texten skrevs med det du lade till."],
  "tl.more.notyet.doc": ["Not used yet. Press Tailor again with this.", "Inte använt än. Tryck på Anpassa igen med detta."],
  "tl.more.notyet": ["Not used yet. Press Generate again with this.", "Inte använt än. Tryck på Skapa igen med detta."],
  "tl.more.added": ["Added to the end of your CV, so every job and the Mentor can use it. You can move it to the right place in the CV box.", "Tillagt sist i ditt CV, så att alla jobb och Mentorn kan använda det. Du kan flytta det till rätt ställe i CV-rutan."],
  "tl.more.empty": ["Write what your CV leaves out first.", "Skriv först det som ditt CV saknar."],
  "tl.more.old": ["The server couldn't read what you added yet, so this text was written without it. Add it to your CV for every job instead, or try again later.", "Servern kunde inte läsa det du lade till än, så texten skrevs utan det. Lägg till det i ditt CV för alla jobb i stället, eller försök igen senare."],
  "tl.lose": ["Generating again replaces this text, with your changes and the sentences you chose to keep. Download or copy it first if you want it.", "Om du skapar igen ersätts den här texten, med dina ändringar och meningarna du valde att behålla. Ladda ner eller kopiera den först om du vill ha kvar den."],
  "tl.lose.go": ["Replace it", "Ersätt den"], "tl.lose.no": ["Keep this text", "Behåll texten"],
  "tl.what": ["What to write", "Vad ska skrivas"],
  "tl.t.match": ["Match check", "Matchning"], "tl.t.cv": ["Tailored CV", "Anpassat CV"], "tl.t.letter": ["Cover letter", "Personligt brev"], "tl.t.interview": ["Interview prep", "Intervjuförberedelse"],
  "tl.d.match": ["How well your CV fits this ad, what's missing, and which words from the ad to use where they're true.", "Hur väl ditt CV passar annonsen, vad som saknas och vilka ord från annonsen du kan använda där de stämmer."],
  "tl.d.cv": ["Your whole CV rewritten for this job: profile, key achievements when your CV has results to show, key skills, every job and your education, ready to download as a PDF or Word file. Read it through and fix anything that isn't right with Edit text before you send it.", "Hela ditt CV omskrivet för det här jobbet: profil, nyckelresultat när ditt CV har resultat att visa, nyckelkompetenser, alla tjänster och din utbildning, färdigt att ladda ner som PDF eller Word-fil. Läs igenom det och rätta det som inte stämmer med Redigera text innan du skickar det."],
  "tl.d.letter": ["A cover letter of 180–250 words built only on what's in your CV.", "Ett personligt brev på 180–250 ord som bara bygger på det som står i ditt CV."],
  "tl.d.interview": ["Likely questions with points for your answers, the hardest ones for you, and questions to ask them.", "Troliga frågor med stödpunkter för dina svar, de svåraste för just dig och frågor att ställa till dem."],
  "tl.go": ["Generate", "Skapa"], "tl.again": ["Generate again", "Skapa igen"], "tl.busy": ["Writing…", "Skriver…"],
  "tl.wait": ["Usually 20–60 seconds · {s} s", "Brukar ta 20–60 sekunder · {s} s"],
  "tl.word": ["Download as Word", "Ladda ner som Word"], "tl.made": ["Made {date}", "Skapad {date}"],
  "tl.pdfdl": ["Download PDF", "Ladda ner PDF"], "tl.edited": ["edited {date}", "ändrad {date}"],
  "tl.edit": ["Edit text", "Redigera text"], "tl.edit.label": ["Edit the text", "Redigera texten"],
  "tl.edit.hint": ["Lines that start with # are headings (# your name, ## a section, ### a job) and lines that start with - are bullet points. **Bold** stays bold in the PDF and the Word file.",
    "Rader som börjar med # är rubriker (# ditt namn, ## ett avsnitt, ### en tjänst) och rader som börjar med - är punkter. **Fetstil** blir fet i PDF:en och Word-filen."],
  "tl.edit.save": ["Save changes", "Spara ändringarna"], "tl.edit.cancel": ["Cancel", "Avbryt"],
  "tl.cut": ["The AI stopped before the end, so the last part may be missing. Generate again, or add what's missing with Edit text.", "AI:n slutade innan texten var klar, så sista delen kan saknas. Skapa igen, eller lägg till det som saknas med Redigera text."],
  "tl.fill": ["Fill in the parts in [brackets] with Edit text before you download.", "Fyll i delarna inom [hakparenteser] med Redigera text innan du laddar ner."],
  "tl.pdflost": ["{n} characters in this text can't be shown in a PDF and became \"?\". Download the Word file instead, or change those characters with Edit text.", "{n} tecken i texten kan inte visas i en PDF och blev \"?\". Ladda ner Word-filen i stället, eller ändra tecknen med Redigera text."],
  "tl.applyon": ["Apply on {site}", "Sök på {site}"],
  "tl.markq": ["Sent your application?", "Har du skickat ansökan?"], "tl.mark": ["Mark as applied", "Markera som sökt"],
  "tl.marked": ["Marked as applied. You'll find it under My applications.", "Markerad som sökt. Du hittar den under Mina ansökningar."],
  "tl.privacy": ["When you press Generate, your CV, the ad, your wishes and anything you added to your CV are sent to the Job Finder server and on to an AI model hosted by Scaleway in Paris. Translate ad sends only the ad text; your CV is not needed or sent. The server keeps no copy. Your CV and the answers are saved only in this browser.",
    "När du trycker på Skapa skickas ditt CV, annonsen, dina önskemål och det du lagt till i ditt CV till Job Finders server och vidare till en AI-modell hos Scaleway i Paris. Översätt annons skickar bara annonstexten; ditt CV behövs inte och skickas inte. Servern sparar ingen kopia. Ditt CV och svaren sparas bara i den här webbläsaren."],
  "tl.e.nocode": ["Enter your access code first.", "Skriv in din åtkomstkod först."],
  "tl.e.code": ["That access code wasn't accepted. Check it, or ask for a new one.", "Åtkomstkoden godkändes inte. Kontrollera den eller be om en ny."],
  "tl.e.attempts": ["Too many wrong access codes from this connection. Wait 15 minutes, then try again with the code you were given.", "För många felaktiga åtkomstkoder från den här anslutningen. Vänta 15 minuter och försök sedan igen med koden du fick."],
  "tl.e.limit": ["Your code has reached its limit ({perHour} an hour, {perDay} a day). Try again later.", "Din kod har nått sin gräns ({perHour} i timmen, {perDay} per dag). Försök igen senare."],
  "tl.e.cv": ["Your CV needs at least 200 characters. Paste the whole CV.", "Ditt CV behöver minst 200 tecken. Klistra in hela CV:t."],
  "tl.e.ad": ["There's almost nothing in the ad box. Paste the ad text.", "Annonsrutan är nästan tom. Klistra in annonstexten."],
  "tl.e.long": ["Your CV is longer than 20,000 characters. Shorten it and try again.", "Ditt CV är längre än 20 000 tecken. Korta ner det och försök igen."],
  "tl.e.big": ["Your CV and the ad together are too much to send at once. Shorten the ad text to the part about the job and try again.", "Ditt CV och annonsen är tillsammans för mycket att skicka på en gång. Korta ner annonstexten till delen om jobbet och försök igen."],
  "tl.e.origin": ["The tailoring server doesn't accept requests from this page yet. Tell the person who gave you the code.", "Servern tar inte emot anrop från den här sidan än. Säg till den som gav dig koden."],
  "tl.e.service": ["The AI service couldn't answer right now. Try again in a minute.", "AI-tjänsten kunde inte svara just nu. Försök igen om en minut."],
  "tl.e.timeout": ["It took too long to get an answer. Try again.", "Det tog för lång tid att få svar. Försök igen."],
  "tl.e.network": ["Couldn't reach the tailoring server. Check your connection and try again.", "Kunde inte nå servern. Kontrollera din uppkoppling och försök igen."],
  "tl.e.other": ["Something went wrong with the request. Try again.", "Något gick fel med förfrågan. Försök igen."],
  "fc.ok": ["Fact check passed: every employer, job title, school, degree and date in this text is in your CV, and nothing was taken from the ad that your CV doesn't back up.", "Faktakollen godkänd: alla arbetsgivare, titlar, skolor, examina och datum i texten finns i ditt CV, och inget är hämtat från annonsen som ditt CV inte stöder."],
  "fc.warn1": ["Fact check: one thing here is not in your CV. Remove or correct it before you use the text.", "Faktakoll: en sak här finns inte i ditt CV. Ta bort eller rätta den innan du använder texten."],
  "fc.warn": ["Fact check: {n} things here are not in your CV. Remove or correct them before you use the text.", "Faktakoll: {n} saker här finns inte i ditt CV. Ta bort eller rätta dem innan du använder texten."],
  "fc.how": ["Checked by plain code against your CV, not by the AI. It looks at employers, job titles, schools, degrees, dates and figures, at names of tools and standards, at leading or results your CV never claims, and at words that come from the ad but not from your CV. Something from the ad can be fine if it's true and your CV just doesn't say it, but then you should be able to back it up.", "Kontrollerat med vanlig kod mot ditt CV, inte av AI:n. Den tittar på arbetsgivare, titlar, skolor, examina, datum och siffror, på namn på verktyg och standarder, på ledarskap eller resultat som ditt CV aldrig påstår, och på ord som kommer från annonsen men inte från ditt CV. Något från annonsen kan stämma även om ditt CV inte säger det, men då ska du kunna stå för det."],
  "fc.k.employer": ["Employer not in your CV", "Arbetsgivare som inte finns i ditt CV"], "fc.k.title": ["Job title not in your CV", "Titel som inte finns i ditt CV"],
  "fc.k.date": ["Year not in your CV", "Årtal som inte finns i ditt CV"], "fc.k.dates": ["Years that differ from your CV", "Årtal som skiljer sig från ditt CV"],
  "fc.k.school": ["School not in your CV", "Skola som inte finns i ditt CV"], "fc.k.degree": ["Degree your CV doesn't have", "Examen som ditt CV inte har"],
  "fc.k.claim": ["Taken from the ad", "Hämtat från annonsen"], "fc.k.figure": ["Number not in your CV", "Siffra som inte finns i ditt CV"],
  "fc.in": ["in “{line}”", "i ”{line}”"],
  "sum.ok": ["Fact check passed", "Faktakollen godkänd"], "sum.issue1": ["1 thing not in your CV", "1 sak som inte finns i ditt CV"], "sum.issues": ["{n} things not in your CV", "{n} saker som inte finns i ditt CV"],
  "sum.held1": ["1 sentence held back from downloads", "1 mening hålls utanför nedladdningar"], "sum.held": ["{n} sentences held back from downloads", "{n} meningar hålls utanför nedladdningar"],
  "sum.style": ["style notes", "stilnoteringar"], "sum.see": ["See the checks below", "Se kontrollerna nedanför"],
  "tl.stale.cv": ["Made with an earlier version of your CV. Generate it again to use the CV you have now.", "Gjord med en tidigare version av ditt CV. Skapa den igen för att använda det CV du har nu."],
  "tl.stale.go": ["Make it again", "Gör om den"],
  "tl.stale.ad": ["Made from an earlier version of the ad text. Generate it again to use the ad as it is now.", "Gjord från en tidigare version av annonstexten. Skapa den igen för att använda annonsen som den är nu."],
  "lic.title": ["The ad asks for {asked}, and your CV doesn't mention it.", "Annonsen kräver {asked}, och ditt CV nämner det inte."],
  "lic.text": ["An exam or a course is not the same thing. If you have the licence or certificate, add it to your CV. If not, check how to apply at Socialstyrelsen (health care jobs) or Skolverket (teachers).", "En examen eller en kurs är inte samma sak. Har du legitimationen eller beviset, lägg till det i ditt CV. Annars, se hur du ansöker hos Socialstyrelsen (vårdyrken) eller Skolverket (lärare)."],
  "st.echo1": ["A key achievement says the same as a bullet under Experience, in nearly the same words: {words}. Let the top say the result and the bullet say how, or cut one. Use Edit text.", "Ett nyckelresultat säger samma sak som en punkt under Erfarenhet, med nästan samma ord: {words}. Låt toppen säga resultatet och punkten hur det gick till, eller stryk den ena. Använd Redigera text."],
  "st.echoes": ["{n} key achievements say the same as bullets under Experience, in nearly the same words: {words}. Let the top say the result and the bullet say how, or cut one. Use Edit text.", "{n} nyckelresultat säger samma sak som punkter under Erfarenhet, med nästan samma ord: {words}. Låt toppen säga resultatet och punkten hur det gick till, eller stryk den ena. Använd Redigera text."],
  "st.order": ["Word order that reads like English: {words}. In Swedish the verb comes second, as in \"Jag berättar gärna\".", "Ordföljd som låter engelsk: {words}. På svenska kommer verbet på andra plats, som i \"Jag berättar gärna\"."],
  "fc.again": ["Checked again after your edits.", "Kontrollerad igen efter dina ändringar."],
  "fc.fixed1": ["The AI's first draft had one thing your CV doesn't back up, and it was taken out before you saw this.", "AI:ns första utkast hade en sak som ditt CV inte stöder, och den togs bort innan du fick se texten."],
  "fc.fixed": ["The AI's first draft had {n} things your CV doesn't back up, and they were taken out before you saw this.", "AI:ns första utkast hade {n} saker som ditt CV inte stöder, och de togs bort innan du fick se texten."],
  "st.title": ["Style check: what still makes this sound machine written", "Stilkoll: det som fortfarande får texten att låta maskinskriven"],
  "st.even": ["Every job is about the same length. A real CV is lopsided: give the job closest to this one more detail and cut older ones down to a line. Use Edit text, or generate again.",
    "Alla tjänster är ungefär lika långa. Ett riktigt CV är ojämnt: ge tjänsten som ligger närmast det här jobbet mer detaljer och korta äldre till en rad. Använd Redigera text eller skapa igen."],
  "st.words": ["Buzzwords that aren't in your CV or the ad: {words}. Say what you actually did instead.", "Modeord som inte står i ditt CV eller i annonsen: {words}. Skriv hellre vad du faktiskt gjorde."],
  "st.dash1": ["A dash is used as punctuation. A comma or a full stop reads more like you.", "Ett tankstreck används som skiljetecken. Ett kommatecken eller en punkt låter mer som du."],
  "st.dashes": ["{n} dashes are used as punctuation. A comma or a full stop reads more like you.", "{n} tankstreck används som skiljetecken. Ett kommatecken eller en punkt låter mer som du."],
  "fc.unchecked": ["Your edits couldn't be checked in this browser. Read the employers, job titles and dates through yourself before you send it.", "Dina ändringar kunde inte kontrolleras i den här webbläsaren. Läs igenom arbetsgivare, titlar och datum själv innan du skickar."],
  "fc.k.name": ["Name not in your CV", "Namn som inte finns i ditt CV"], "fc.k.responsibility": ["Bigger role than your CV says", "Större roll än ditt CV säger"], "fc.k.outcome": ["Result your CV doesn't claim", "Resultat som ditt CV inte påstår"],
  "src.title": ["Sentence by sentence:", "Mening för mening:"], "src.evidence": ["Evidence:", "Belägg:"],
  "src.n.c": ["{n} from your CV", "{n} från ditt CV"], "src.n.a": ["{n} from the ad", "{n} från annonsen"],
  "src.n.i": ["{n} inferred by the AI", "{n} tolkade av AI:n"], "src.n.u": ["{n} not in your CV", "{n} som inte står i ditt CV"],
  "src.k.c": ["From your CV", "Från ditt CV"], "src.k.a": ["From the ad", "Från annonsen"], "src.k.i": ["Inferred", "Tolkat"], "src.k.u": ["Not in your CV", "Inte i ditt CV"],
  "src.d.c": ["most of its words are in your CV, and nothing in it was flagged.", "de flesta orden står i ditt CV, och inget i meningen flaggades."],
  "src.d.a": ["mostly the ad's words. Fine about the job, not about you.", "mest annonsens ord. Bra om jobbet, inte om dig."],
  "src.d.i": ["mostly the AI's own words, in neither your CV nor the ad, so code can't check it. Read it closely.", "mest AI:ns egna ord, varken från ditt CV eller annonsen, så koden kan inte kontrollera det. Läs noga."],
  "src.d.u": ["holds something the fact check flagged, and is left out of downloads.", "innehåller något som faktakollen flaggade, och lämnas utanför nedladdningar."],
  "src.show": ["Show where each sentence comes from", "Visa var varje mening kommer ifrån"], "src.aria": ["Where the text comes from", "Var texten kommer ifrån"],
  "src.across": ["This text is in a different language from your CV, so code can only trace names, numbers, dates and common job words. Sentences it can't trace show as inferred.",
    "Texten är på ett annat språk än ditt CV, så koden kan bara spåra namn, siffror, datum och vanliga yrkesord. Meningar den inte kan spåra visas som tolkade."],
  "im.title": ["Keyword match:", "Nyckelord:"],
  "im.line": ["your CV has {before} of the ad's {terms} key terms, and this draft has {after} that your CV backs up.", "ditt CV har {before} av annonsens {terms} nyckelord, och utkastet har {after} som ditt CV stöder."],
  "im.gained": ["New, and backed by your CV: {words}.", "Nya, med stöd i ditt CV: {words}."], "im.lost": ["In your CV but not in this draft: {words}.", "Finns i ditt CV men inte i utkastet: {words}."],
  "im.not": ["Not counted:", "Räknas inte:"],
  "im.notline": ["only in the ad, not in your CV: {words}. They would raise an applicant tracking system's count, but they aren't counted as an improvement here, and the sentences with them are left out of downloads.",
    "bara i annonsen, inte i ditt CV: {words}. De skulle höja ett rekryteringssystems räkning, men räknas inte som en förbättring här, och meningarna med dem lämnas utanför nedladdningar."],
  "im.how": ["Applicant tracking systems count the ad's words in a CV. Here only words your CV backs up are counted, so a higher number never comes from claiming something you haven't done.",
    "Rekryteringssystem räknar annonsens ord i ett CV. Här räknas bara ord som ditt CV stöder, så en högre siffra kommer aldrig från att påstå något du inte har gjort."],
  "q.title": ["Left out of downloads and copies ({n})", "Utanför nedladdningar och kopiering ({n})"],
  "q.allkept": ["Nothing left out: you kept everything the fact check flagged", "Inget utelämnat: du har behållit allt som faktakollen flaggade"],
  "q.how": ["These say something your CV doesn't back up, so they stay out of the PDF, the Word file, the plain text and Copy. Keep one only if it's true, and then add it to your CV too. Otherwise fix it with Edit text.",
    "De här säger något som ditt CV inte stöder, så de hålls utanför PDF:en, Word-filen, den rena texten och Kopiera. Behåll bara det som stämmer, och lägg då till det i ditt CV också. Annars rättar du det med Redigera text."],
  "q.keep": ["Keep it", "Behåll"], "q.drop": ["Leave it out", "Lämna utanför"], "q.kept": ["Kept, so it's in downloads.", "Behållen, så den kommer med i nedladdningar."],
  "q.job0": ["The job \"{job}\"", "Tjänsten \"{job}\""], "q.job1": ["The job \"{job}\" and its line", "Tjänsten \"{job}\" och dess rad"], "q.job": ["The job \"{job}\" and its {n} lines", "Tjänsten \"{job}\" och dess {n} rader"],
  "q.tag": ["not in your CV, left out", "inte i ditt CV, utelämnad"], "q.jobtag": ["job not in your CV, left out", "tjänst som inte står i ditt CV, utelämnad"], "q.tagkept": ["kept", "behållen"],
  "pt.btn": ["Plain text", "Ren text"], "pt.label": ["The text as plain text", "Texten som ren text"],
  "pt.hint": ["If downloads or copying don't work in this browser, click in the box, select all (Ctrl+A, or Cmd+A on a Mac) and copy it, or paste it into an email to yourself.",
    "Om nedladdning eller kopiering inte fungerar i den här webbläsaren: klicka i rutan, markera allt (Ctrl+A, eller Cmd+A på Mac) och kopiera, eller klistra in texten i ett mejl till dig själv."],
  "pt.left": ["What's left out above isn't in it.", "Det som lämnats utanför ovan finns inte med."],
  "pt.txt": ["Download .txt", "Ladda ner .txt"], "pt.select": ["Select all", "Markera allt"],
  "pt.copyfail": ["This browser didn't let the page copy. The text is selected below: press Ctrl+C, or Cmd+C on a Mac.", "Webbläsaren lät inte sidan kopiera. Texten är markerad nedan: tryck Ctrl+C, eller Cmd+C på Mac."],
  "pt.embedded": ["Downloads may be blocked where this page is open. Plain text shows the whole text to copy.", "Nedladdningar kan vara spärrade där sidan är öppen. Ren text visar hela texten så att du kan kopiera den."],
  "xc.long.t": ["This ad is {n} characters, more than the {max} the AI reads", "Annonsen är {n} tecken, mer än de {max} som AI:n läser"],
  "xc.long": ["Use the visible excerpt to keep the first part, cut at the end of a paragraph, and see it in the ad box as it's sent. Or cut what doesn't matter yourself, such as the text about the company, and press Generate again.",
    "Använd det synliga utdraget för att behålla första delen, avslutad vid ett stycke, och se det i annonsrutan som det skickas. Eller stryk själv det som inte spelar roll, till exempel texten om företaget, och tryck Skapa igen."],
  "xc.short.t": ["Only {n} characters of the ad are here", "Bara {n} tecken av annonsen finns här"],
  "xc.short": ["That looks like the short extract from the listing, not the whole ad. The AI will only see this excerpt, so the result will be thinner and say less about this job. Paste the full ad for a better result, or go ahead with what's here.",
    "Det ser ut som det korta utdraget från listan, inte hela annonsen. AI:n ser bara det här utdraget, så resultatet blir tunnare och säger mindre om just det här jobbet. Klistra in hela annonsen för ett bättre resultat, eller fortsätt med det som finns här."],
  "xc.links": ["This ad is on {site}, so only the listing's extract came through. The AI will only see this excerpt, so the result will be thinner. Open the ad and paste the full text for a better result, or go ahead with what's here.",
    "Annonsen ligger på {site}, så bara utdraget från listan kom med. AI:n ser bara det här utdraget, så resultatet blir tunnare. Öppna annonsen och klistra in hela texten för ett bättre resultat, eller fortsätt med det som finns här."],
  "xc.use": ["Use the visible excerpt", "Använd det synliga utdraget"], "xc.open": ["Open the ad", "Öppna annonsen"],
  "xc.made": ["Written from a short excerpt of the ad, so it may miss what the employer asks for.", "Skrivet utifrån ett kort utdrag ur annonsen, så det kan missa vad arbetsgivaren efterfrågar."],
  "xc.trimmed": ["The ad was longer than the AI reads, so only its first {n} characters were used.", "Annonsen var längre än AI:n läser, så bara de första {n} tecknen användes."],
  "tr.trimmed": ["This ad is very long, so only its first part was translated.", "Annonsen är mycket lång, så bara första delen översattes."],

  // Mentor tab
  "mt.eyebrow": ["Mentor · career advice", "Mentor · karriärråd"], "mt.h1": ["Your next step", "Ditt nästa steg"],
  "mt.lede": ["The Mentor reads your CV, asks four quick questions and suggests roles you could apply for and what to learn next to stay in demand. It goes by your experience and your plans, never by your age.",
    "Mentorn läser ditt CV, ställer fyra snabba frågor och föreslår jobb du kan söka och vad du kan lära dig för att vara eftertraktad framöver. Den utgår från din erfarenhet och dina planer, aldrig från din ålder."],
  "mt.cv": ["Your CV", "Ditt CV"], "mt.cv.edit": ["Edit", "Ändra"], "mt.cv.done": ["Done", "Klar"],
  "mt.cv.sum": ["{n} characters · starts “{start}”", "{n} tecken · börjar ”{start}”"],
  "mt.cv.shared": ["Saved in this browser and shared with Tailor my application.", "Sparas i den här webbläsaren och används också i Anpassa min ansökan."],
  "mt.cv.changed": ["Your CV has changed since this advice. Update the advice to include the changes.", "Ditt CV har ändrats sedan de här råden. Uppdatera råden för att få med ändringarna."],
  "mt.read": ["What I read from the CV", "Det här läste jag i CV:t"], "mt.stage": ["Career stage", "Karriärfas"],
  "mt.stage.early": ["Early career", "Tidigt i karriären"], "mt.stage.established": ["Established", "Etablerad"], "mt.stage.senior": ["Senior expert", "Senior expert"],
  "mt.noage": ["Age isn't estimated or used.", "Ålder gissas inte och används inte."],
  "mt.exp": ["Experience", "Erfarenhet"], "mt.yr1": ["{n} year", "{n} år"], "mt.yrN": ["{n} years", "{n} år"],
  "mt.roles": ["Roles", "Roller"], "mt.edu": ["Education", "Utbildning"], "mt.certs": ["Certificates", "Certifikat"], "mt.domains": ["Areas", "Områden"], "mt.skills": ["Core skills", "Kärnkunskaper"], "mt.none": ["None listed", "Inga angivna"],
  "mt.wrong": ["Something wrong? Edit your CV and update the advice.", "Stämmer något inte? Ändra ditt CV och uppdatera råden."],
  "mt.q.title": ["What the CV can't tell me", "Det CV:t inte berättar"], "mt.q.hint": ["Change any answer and the advice updates straight away.", "Ändra ett svar så uppdateras råden direkt."],
  "mt.q.horizon": ["How many more years do you see yourself working?", "Hur många år till ser du dig själv jobba?"],
  "mt.h.under5": ["Under 5 years", "Under 5 år"], "mt.h.y5to10": ["5–10 years", "5–10 år"], "mt.h.y10plus": ["10+ years", "Över 10 år"], "mt.h.unsure": ["Not sure", "Vet inte"],
  "mt.q.dir": ["Where do you want to go next?", "Vart vill du härnäst?"],
  "mt.d.deeper": ["Go deeper in my field", "Fördjupa mig i mitt område"], "mt.d.lead": ["Lead people or projects", "Leda människor eller projekt"], "mt.d.change": ["Change direction", "Byta riktning"], "mt.d.advise": ["Advise and mentor others", "Ge råd och vara mentor"], "mt.d.any": ["Not sure yet", "Vet inte än"],
  "mt.q.time": ["Time for learning each week", "Tid att lära dig varje vecka"],
  "mt.t.t1": ["About 1 h", "Ungefär 1 h"], "mt.t.t3": ["2–4 h", "2–4 h"], "mt.t.t7": ["5–9 h", "5–9 h"], "mt.t.t10": ["10 h or more", "10 h eller mer"],
  "mt.tp.t1": ["about 1 h a week", "ungefär 1 h i veckan"], "mt.tp.t3": ["2–4 h a week", "2–4 h i veckan"], "mt.tp.t7": ["5–9 h a week", "5–9 h i veckan"], "mt.tp.t10": ["10 h or more a week", "10 h eller mer i veckan"],
  "mt.q.budget": ["Who would pay for courses?", "Vem skulle betala för kurser?"],
  "mt.b.employer": ["My employer", "Min arbetsgivare"], "mt.b.self": ["I pay myself", "Jag betalar själv"], "mt.b.free": ["Free only", "Bara gratis"],
  "mt.go": ["Get advice", "Få råd"], "mt.again": ["Update advice", "Uppdatera råden"], "mt.busy": ["Reading your CV…", "Läser ditt CV…"],
  "mt.wait": ["Usually 30–90 seconds · {s} s", "Brukar ta 30–90 sekunder · {s} s"], "mt.made": ["Advice from {date}", "Råd från {date}"],
  "mt.otherlang": ["This advice is in Swedish. Update it to get it in English.", "Råden är på engelska. Uppdatera dem för att få dem på svenska."],
  "mt.privacy": ["When you press Get advice, your CV is sent to the Job Finder server and on to an AI model hosted by Scaleway in Paris. The server keeps no copy. The advice is saved only in this browser. Counts of open ads come straight from Platsbanken.",
    "När du trycker på Få råd skickas ditt CV till Job Finders server och vidare till en AI-modell hos Scaleway i Paris. Servern sparar ingen kopia. Råden sparas bara i den här webbläsaren. Antalet lediga jobb hämtas direkt från Platsbanken."],
  "mt.e.format": ["The advice came back in the wrong shape. Try again.", "Råden kom tillbaka i fel format. Försök igen."],
  "mt.e.server": ["The Mentor isn't switched on for the server yet. Try again later.", "Mentorn är inte påslagen på servern än. Försök igen senare."],
  "mt.ph.title": ["Your advice will appear here", "Här kommer dina råd"],
  "mt.ph.1": ["Roles you could apply for now, roles within reach, and a change of track.", "Jobb du kan söka nu, jobb inom räckhåll och ett byte av spår."],
  "mt.ph.2": ["What to learn next, fitted to your time, budget and plans.", "Vad du kan lära dig härnäst, anpassat efter din tid, budget och dina planer."],
  "mt.ph.3": ["One click from a suggested role to its job ads.", "Ett klick från ett föreslaget jobb till annonserna."],
  "mt.needcv": ["Start by pasting your CV or loading a Word file.", "Börja med att klistra in ditt CV eller hämta en Word-fil."],
  "mt.you": ["Your mentor", "Din mentor"], "mt.for": ["Advice for {name}", "Råd till {name}"], "mt.foryou": ["Advice for you", "Råd till dig"], "mt.adjusted": ["Adjusted for your answers.", "Anpassat efter dina svar."],
  "mt.hl.under5": ["With a shorter time frame, I've kept to things that pay off within about a year and a half.", "Med en kortare tidshorisont har jag hållit mig till sådant som lönar sig inom ungefär ett och ett halvt år."],
  "mt.hl.y5to10": ["Five to ten years leaves room for one bigger qualification next to a few quick wins.", "Fem till tio år ger plats för en större utbildning vid sidan av några snabba vinster."],
  "mt.hl.y10plus": ["You have plenty of working years ahead, so it's worth building skills that take a while but will still matter in ten years.", "Du har många yrkesår kvar, så det är värt att bygga kunskaper som tar tid men fortfarande spelar roll om tio år."],
  "mt.hl.unsure": ["You're not sure about the time frame, so I've leaned toward things that pay off within two years and keep your options open.", "Du är osäker på tidshorisonten, så jag har lutat åt sådant som lönar sig inom två år och håller dörrarna öppna."],
  "mt.tl.t1": ["With about an hour a week, short courses and ones your employer can schedule in work time come first.", "Med ungefär en timme i veckan kommer korta kurser och sådana som arbetsgivaren kan lägga på arbetstid först."],
  "mt.bl.free": ["You asked for free options, so anything with a fee is set aside below.", "Du bad om gratisalternativ, så allt som kostar pengar ligger längre ner bland det som valts bort."],
  "mt.bl.self": ["Since you'd pay yourself, anything over 25 000 SEK is set aside below.", "Eftersom du betalar själv ligger allt över 25 000 kr längre ner bland det som valts bort."],
  "mt.dl.any": ["Pick a direction to sharpen the advice.", "Välj en riktning för att skärpa råden."],
  "mt.roles.title": ["Roles to consider", "Jobb att överväga"], "mt.where": ["Open ads now in {place}", "Lediga jobb just nu i {place}"], "mt.counting": ["Counting open ads…", "Räknar lediga jobb…"],
  "mt.tier.direct": ["Direct fit", "Passar nu"], "mt.tier.stretch": ["Stretch", "Inom räckhåll"], "mt.tier.pivot": ["Pivot", "Nytt spår"],
  "mt.sub.direct": ["You could apply now", "Du kan söka nu"], "mt.sub.stretch": ["Within reach with a gap or two", "Inom räckhåll med en lucka eller två"],
  "mt.sub.pivot": ["A change of track", "Ett byte av spår"], "mt.sub.maybe": ["If you ever want a change", "Om du någon gång vill byta"],
  "mt.fit": ["Fits your direction", "Passar din riktning"], "mt.long": ["{d} to close the gaps", "{d} att täppa till luckorna"],
  "mt.match": ["How well your CV matches typical ads for this role", "Hur väl ditt CV matchar typiska annonser för jobbet"],
  "mt.gaps": ["Gaps", "Luckor"], "mt.nogaps": ["None that matter", "Inga som spelar roll"],
  "mt.open1": ["{n} open ad", "{n} ledigt jobb"], "mt.openN": ["{n} open ads", "{n} lediga jobb"], "mt.open0": ["No open ads right now", "Inga lediga jobb just nu"],
  "mt.open0.nat": ["None here right now · {n} in Sweden", "Inga här just nu · {n} i Sverige"], "mt.search.all": ["Search all of Sweden", "Sök i hela Sverige"],
  "mt.search": ["Search these jobs", "Sök de här jobben"], "mt.as": [" for \"{q}\"", " för \"{q}\""],
  "mt.learn.title": ["What to learn next", "Vad du kan lära dig härnäst"], "mt.learn.sub": ["Best fit first, matched to your four answers", "Bäst passande först, utifrån dina fyra svar"],
  "mt.quick": ["Quick win", "Snabb vinst"], "mt.free": ["Free", "Gratis"], "mt.cost": ["about {n} SEK", "ca {n} kr"], "mt.costabout": ["about {n} SEK", "ungefär {n} kr"],
  "mt.eff.self": ["about {h} h · {d} at {pace}", "ca {h} h · {d} med {pace}"], "mt.eff.class1": ["1 day, usually in work time", "1 dag, oftast på arbetstid"], "mt.eff.class": ["{n} days, usually in work time", "{n} dagar, oftast på arbetstid"],
  "mt.eff.prep": [" · about {h} h preparation", " · ca {h} h förberedelser"], "mt.eff.prog": ["about {h} h a week for {d}", "ca {h} h i veckan i {d}"],
  "mt.find": ["Find this course", "Hitta kursen"], "mt.find.l": ["Find {name} on the web (opens in a new tab)", "Hitta {name} på webben (öppnas i en ny flik)"],
  "mt.week1": ["about 1 week", "ungefär 1 vecka"], "mt.weeks": ["about {n} weeks", "ungefär {n} veckor"], "mt.months": ["about {n} months", "ungefär {n} månader"], "mt.year1": ["about 1 year", "ungefär 1 år"], "mt.yearsd": ["about {n} years", "ungefär {n} år"],
  "mt.demand": ["Named in {p}% of {n} recent ads for {role}", "Nämns i {p} % av {n} aktuella annonser för {role}"], "mt.demand.rare": ["Rarely named in recent ads for {role}", "Nämns sällan i aktuella annonser för {role}"],
  "mt.learn.none": ["Nothing fits all four answers. More weekly time or a wider budget opens things up, and the list below shows what came close.", "Inget passar alla fyra svaren. Mer tid i veckan eller en större budget öppnar upp, och listan nedan visar vad som var nära."],
  "mt.skipped": ["Considered, not suggested ({n})", "Övervägt men inte föreslaget ({n})"],
  "mt.r.prog": ["Needs about {h} h a week for {d}. You said {pace}.", "Kräver ungefär {h} h i veckan i {d}. Du angav {pace}."],
  "mt.r.class": ["At {pace}, the preparation alone would take {d}.", "Med {pace} skulle förberedelserna ensamma ta {d}."],
  "mt.r.self": ["At {pace} it would take {d}.", "Med {pace} skulle det ta {d}."],
  "mt.r.late": ["That's late to pay off for the time frame you gave.", "Det lönar sig sent med tanke på tidshorisonten du angav."],
  "mt.r.horizon": ["It takes {d} before it pays off. That's long for the time frame you gave.", "Det tar {d} innan det lönar sig. Det är långt med tanke på tidshorisonten du angav."],
  "mt.r.free": ["Costs {c}, and you asked for free options only.", "Kostar {c}, och du bad bara om gratisalternativ."],
  "mt.r.selfpay": ["{c} is a lot to pay yourself. Worth asking your employer.", "{c} är mycket att betala själv. Fråga gärna din arbetsgivare."],
  "mt.check": ["The AI suggests these courses from what it knows, so costs and hours are estimates. Use Find this course to check the price, the dates and that the course is still offered before you sign up.",
    "AI:n föreslår kurserna utifrån vad den vet, så kostnad och timmar är uppskattningar. Använd Hitta kursen och kontrollera pris, datum och att kursen fortfarande ges innan du anmäler dig."],
  "mt.how": ["How this advice is built", "Så tas råden fram"],
  "mt.how.cv": ["From the CV", "Från CV:t"], "mt.how.cv.d": ["Years of experience, roles and seniority, skills, certificates and education.", "År i arbetslivet, roller och senioritet, kunskaper, certifikat och utbildning."],
  "mt.how.ans": ["From your answers", "Från dina svar"], "mt.how.ans.d": ["Time frame, direction, weekly learning time and who pays.", "Tidshorisont, riktning, tid att lära dig per vecka och vem som betalar."],
  "mt.how.ads": ["From job ads", "Från jobbannonser"], "mt.how.ads.d": ["Open ads for each suggested role, and how often each skill shows up in them, straight from Platsbanken.", "Lediga jobb för varje föreslaget jobb, och hur ofta varje kunskap nämns i dem, direkt från Platsbanken."],
  "mt.how.never": ["Never used", "Används aldrig"], "mt.how.never.d": ["Age, birth year, or graduation year as a stand-in for age.", "Ålder, födelseår eller examensår som ett sätt att gissa ålder."],
  "empty.mentor": ["Not sure what to search for? The Mentor reads your CV and suggests roles that fit your experience.", "Vet du inte vad du ska söka efter? Mentorn läser ditt CV och föreslår jobb som passar din erfarenhet."],
  "empty.mentor.go": ["Open the Mentor", "Öppna Mentorn"],

  // Welcome back: news since the last visit
  "wb.hi": ["Welcome back.", "Välkommen tillbaka."], "wb.hi.name": ["Welcome back, {name}.", "Välkommen tillbaka, {name}."],
  "wb.checking": ["Checking Platsbanken for new ads since your last search…", "Kollar om det har kommit nya annonser i Platsbanken sedan din senaste sökning…"],
  "wb.new1": ["1 new ad has come up on Platsbanken {when} for {search}.", "1 ny annons har kommit upp i Platsbanken {when} för {search}."],
  "wb.newN": ["{n} new ads have come up on Platsbanken {when} for {search}.", "{n} nya annonser har kommit upp i Platsbanken {when} för {search}."],
  "wb.new0": ["Nothing new on Platsbanken {when} for {search}.", "Inget nytt i Platsbanken {when} för {search}."],
  "wb.search": ["{terms} in {place}", "{terms} i {place}"], "wb.and": [" and ", " och "],
  "wb.today": ["since earlier today", "sedan tidigare i dag"], "wb.yday": ["since yesterday", "sedan i går"], "wb.wday": ["since {day}", "sedan i {day}s"], "wb.date": ["since {date}", "sedan den {date}"],
  "wb.show": ["Show the new ones", "Visa de nya"], "wb.shown": ["They're in the list below, marked New.", "De finns i listan nedan, märkta Ny."],
  "wb.fu.title": ["Time to follow up?", "Dags att höra av dig?"],
  "wb.fu.text1": ["It's been a while since you applied for this one. A short, friendly message asking how it's going shows you're still interested.", "Det var ett tag sedan du sökte det här jobbet. Ett kort och vänligt meddelande där du frågar hur det går visar att du fortfarande är intresserad."],
  "wb.fu.textN": ["It's been a while since you applied for these. A short, friendly message asking how it's going shows you're still interested.", "Det var ett tag sedan du sökte de här jobben. Ett kort och vänligt meddelande där du frågar hur det går visar att du fortfarande är intresserad."],
  "wb.ago": ["applied {n} days ago", "sökt för {n} dagar sedan"], "wb.closed": ["closed {date}", "sista dag var {date}"],
  "wb.mail": ["Email {name}", "Mejla {name}"], "wb.call": ["Call {name}", "Ring {name}"], "wb.subject": ["My application for {role}", "Min ansökan till {role}"],
  "wb.done": ["I've followed up", "Jag har hört av mig"], "wb.later": ["Remind me in a week", "Påminn mig om en vecka"],
  "wb.noted": ["Noted. I'll leave this one for two weeks.", "Noterat. Jag tar inte upp det här jobbet igen på två veckor."], "wb.snoozed": ["I'll remind you in a week.", "Jag påminner dig om en vecka."],
  "wb.moreapps": ["+{n} more in My applications", "+{n} till i Mina ansökningar"],
  "ax.title": ["Applications sent, with dates", "Skickade ansökningar med datum"],
  "ax.text": ["One row per application you've sent: the date you applied, employer, role, place, ad link, how to apply, status and follow-up. Useful for your activity report to Arbetsförmedlingen. Leave the dates empty to get everything.", "En rad per ansökan du har skickat: datum du sökte, arbetsgivare, jobb, ort, länk till annonsen, hur man söker, status och uppföljning. Bra till din aktivitetsrapport till Arbetsförmedlingen. Lämna datumen tomma för att få med allt."],
  "ax.from": ["From", "Från"], "ax.to": ["To", "Till"], "ax.month": ["This month", "Den här månaden"], "ax.last": ["Last month", "Förra månaden"], "ax.all": ["All", "Alla"],
  "ax.count0": ["No applications sent in these dates.", "Inga skickade ansökningar mellan de här datumen."],
  "ax.count1": ["1 application in these dates.", "1 ansökan mellan de här datumen."], "ax.countN": ["{n} applications in these dates.", "{n} ansökningar mellan de här datumen."],
  "ax.approx": ["{n} of them were marked as sent before the app saved the exact day, so their date is the day the status last changed.", "{n} av dem markerades som skickade innan appen sparade exakt dag, så deras datum är dagen statusen senast ändrades."],
  "ax.cols": [["Date applied", "Employer", "Role", "Municipality", "Ad link", "How to apply", "Apply by", "Status", "Followed up", "Your notes", "Date note"],
    ["Datum för ansökan", "Arbetsgivare", "Jobb", "Kommun", "Länk till annonsen", "Så söker du", "Sista ansökningsdag", "Status", "Följde upp", "Dina anteckningar", "Om datumet"]],
  "ax.approx.cell": ["Approximate: day the status last changed", "Ungefärligt: dagen statusen senast ändrades"],
  "app.applied": ["Applied {date}", "Sökt {date}"], "app.followed": ["Followed up {date}", "Följde upp {date}"],

  // Trust: what the AI is and isn't, shown before and above everything it writes
  "ai.label": ["Written by AI", "Skrivet av AI"], "ai.title": ["A draft for you to check", "Ett utkast som du behöver granska"], "ai.title.mt": ["Suggestions, not decisions", "Förslag, inte beslut"],
  "ai.before": ["You'll get a draft to read and change, not a finished text. The AI is told never to add anything that isn't in your CV, but it can still make mistakes.",
    "Du får ett utkast att läsa och ändra i, inte en färdig text. AI:n är instruerad att aldrig lägga till något som inte står i ditt CV, men den kan ändå göra fel."],
  "ai.write": ["The AI only has your CV and the ad to go on, and it can still get things wrong: a skill you don't have, a title or date that's off, or a claim bigger than what you actually did. Read every line before you use it. If you couldn't explain something in an interview, take it out.",
    "AI:n har bara ditt CV och annonsen att gå på, och den kan ändå få saker fel: en kunskap du inte har, en titel eller ett datum som inte stämmer, eller något som låter större än det du faktiskt gjorde. Läs varje rad innan du använder texten. Om du inte skulle kunna förklara något på en intervju, ta bort det."],
  "ai.match": ["This is an estimate from the words in your CV and the ad. It can miss experience your CV doesn't spell out, and it can't know what the employer cares about most. Use it to see what to bring out, not to decide whether you're good enough.",
    "Det här är en uppskattning utifrån orden i ditt CV och annonsen. Den kan missa erfarenhet som inte står uttryckligen i CV:t, och den vet inte vad arbetsgivaren tycker är viktigast. Använd den för att se vad du ska lyfta fram, inte för att avgöra om du är bra nog."],
  "ai.interview": ["These are likely questions, not the employer's own. The points for your answers come from your CV, so check that each one is true and say it in your own words. Don't learn anything by heart that you can't back up.",
    "Det här är troliga frågor, inte arbetsgivarens egna. Stödpunkterna bygger på ditt CV, så kontrollera att varje punkt stämmer och säg det med dina egna ord. Lär dig inget utantill som du inte kan stå för."],
  "ai.mentor": ["These suggestions come from an AI that has only read your CV and your four answers. It doesn't know your whole situation, and course names, prices and dates can be wrong or out of date. The match figures are rough estimates. Take what's useful and leave the rest.",
    "Förslagen kommer från en AI som bara har läst ditt CV och dina fyra svar. Den känner inte till hela din situation, och kursnamn, priser och datum kan vara fel eller inaktuella. Matchningssiffrorna är grova uppskattningar. Ta det som är användbart och låt resten vara."],
  "ai.report": ["Something wrong in this answer? Tell me", "Något fel i svaret? Berätta"],
  "foot.ai": ["<b>AI.</b> Step 2 and the Mentor use an AI model hosted in the EU. It's told to build only on your CV, never to invent experience and never to use your age, but it can still get things wrong. Everything it writes is a draft for you to check, and you decide what to send.",
    "<b>AI.</b> Steg 2 och Mentorn använder en AI-modell som körs inom EU. Den är instruerad att bara bygga på ditt CV, aldrig hitta på erfarenhet och aldrig använda din ålder, men den kan ändå få saker fel. Allt den skriver är ett utkast som du granskar, och det är du som bestämmer vad som skickas."],

  // When the job ad services don't answer, and how old the results are
  "err.title": ["The search didn't go through", "Sökningen gick inte igenom"], "err.retry": ["Try again", "Försök igen"],
  "err.kept": ["The new search didn't go through, so these are the results fetched {ago}.", "Den nya sökningen gick inte igenom, så det här är resultaten som hämtades {ago}."],
  "err.still": ["Still not working? Tell me", "Fungerar det fortfarande inte? Berätta"],
  "checked": ["Last checked {ago}.", "Senast kollat {ago}."],
  "stale": ["These results were fetched {ago}. Some ads may have closed since, and new ones may have come in.", "Resultaten hämtades {ago}. Några annonser kan ha stängt sedan dess och nya kan ha kommit till."],
  "refresh": ["Search again", "Sök igen"],
  "links.failbar": ["Other job sites couldn't be read in this search, so only Platsbanken's ads are shown.", "Andra jobbsajter gick inte att läsa i den här sökningen, så bara Platsbankens annonser visas."],
  "ago.now": ["just now", "nyss"], "ago.min": ["{n} min ago", "för {n} min sedan"], "ago.h1": ["1 hour ago", "för 1 timme sedan"], "ago.hN": ["{n} hours ago", "för {n} timmar sedan"],
  "ago.yday": ["yesterday", "i går"], "ago.dN": ["{n} days ago", "för {n} dagar sedan"],
  "hist.retry": ["Try again", "Försök igen"],
  "tl.ad.fail": ["Couldn't fetch the full ad from Platsbanken just now, so only a short extract is shown. Fetch it again, or open the ad and paste the full text here.",
    "Kunde inte hämta hela annonsen från Platsbanken just nu, så bara ett kort utdrag visas. Hämta den igen, eller öppna annonsen och klistra in hela texten här."],
  "tl.ad.retry": ["Fetch the ad again", "Hämta annonsen igen"],
  "mt.countfail": ["Couldn't count open ads right now.", "Kunde inte räkna lediga jobb just nu."], "mt.counted": ["counted {ago}", "räknat {ago}"],

  // Feedback during the beta, as public GitHub issues
  "fb.title": ["Tell me what's wrong", "Berätta vad som är fel"],
  "fb.text": ["Job Finder is in beta. If something breaks, looks wrong or could be better, I want to hear about it. Reports go to GitHub, where they're public and you need a free account, so leave out your CV, names and contact details.",
    "Job Finder är i beta. Om något går sönder, ser fel ut eller kan bli bättre vill jag veta det. Rapporterna hamnar på GitHub, där de är offentliga och du behöver ett gratiskonto, så skriv inte med ditt CV, namn eller kontaktuppgifter."],
  "fb.bug": ["Something isn't working", "Något fungerar inte"], "fb.ads": ["Ads are wrong or missing", "Annonser är fel eller saknas"], "fb.ai": ["An AI answer was wrong", "Ett AI-svar blev fel"],
  "fb.idea": ["An idea or a wish", "En idé eller ett önskemål"], "fb.other": ["Something else", "Något annat"],
  "fb.q.what": ["What happened?", "Vad hände?"], "fb.q.expect": ["What did you expect?", "Vad hade du väntat dig?"],
  "fb.q.ads": ["Which search, and which ad? A link to the ad helps.", "Vilken sökning och vilken annons? En länk till annonsen hjälper."],
  "fb.q.ai": ["What was wrong? Describe it rather than pasting your CV or the answer.", "Vad blev fel? Beskriv det i stället för att klistra in ditt CV eller svaret."],
  "fb.q.idea": ["What would you like Job Finder to do?", "Vad skulle du vilja att Job Finder gjorde?"],
  "fb.public": ["This report is public. Please leave out your CV, names and contact details.", "Rapporten är offentlig. Skriv inte med ditt CV, namn eller kontaktuppgifter."],
  "fb.part": ["Part: {p}", "Del: {p}"], "fb.err": ["Message shown: {m}", "Meddelandet som visades: {m}"],

  // Backup reminders: the tracker, the CV and the Mentor's advice live only in this browser
  "bk.first": ["Your first saved job. It's stored only in this browser, so if you clear your browsing data or switch device, it's gone. Download a copy now and then to keep it safe.",
    "Ditt första sparade jobb. Det sparas bara i den här webbläsaren, så om du rensar webbläsardata eller byter enhet försvinner det. Ladda ner en kopia ibland så att det finns kvar."],
  "bk.first.n": ["Your saved jobs are stored only in this browser, so if you clear your browsing data or switch device, they're gone. Download a copy now and then to keep them safe.",
    "Dina sparade jobb sparas bara i den här webbläsaren, så om du rensar webbläsardata eller byter enhet försvinner de. Ladda ner en kopia ibland så att de finns kvar."],
  "bk.copy": ["Download a copy", "Ladda ner en kopia"], "bk.notnow": ["Not now", "Inte nu"],
  "bk.done": ["Copy downloaded. You can restore it under My applications.", "Kopian är nedladdad. Du kan läsa in den under Mina ansökningar."],
  "bk.only": ["Saved only in this browser", "Sparat bara i den här webbläsaren"],
  "bk.since1": ["{n} change since your last copy.", "{n} ändring sedan din senaste kopia."], "bk.sinceN": ["{n} changes since your last copy.", "{n} ändringar sedan din senaste kopia."],
  "mt.bk": ["Your CV and this advice are stored only in this browser.", "Ditt CV och de här råden sparas bara i den här webbläsaren."],

  // Search messages
  "need.input": ["Add at least one keyword or a place, otherwise the search covers every job ad in the country.", "Lägg till minst ett sökord eller en ort, annars blir det alla jobbannonser i hela landet."],
  "p.place": ["Finding the place…", "Letar upp orten…"], "p.pb": ["Searching Platsbanken…", "Söker i Platsbanken…"], "p.pbn": ["Searching Platsbanken… {n} ads", "Söker i Platsbanken… {n} annonser"],
  "p.links": ["Checking other job sites…", "Kollar andra jobbsajter…"], "p.linksn": ["Checking other job sites… {n} ads", "Kollar andra jobbsajter… {n} annonser"],
  "found": ["Found {roles} at {emps} in {place}{around}.", "Hittade {roles} hos {emps} i {place}{around}."],
  "roles1": ["{n} matching role", "{n} matchande jobb"], "rolesN": ["{n} matching roles", "{n} matchande jobb"],
  "emps1": ["{n} employer", "{n} arbetsgivare"], "empsN": ["{n} employers", "{n} arbetsgivare"],
  "around": [" and {r} km around", " med omnejd ({r} km)"],
  "new0": [" None of them are new since your last search.", " Inga av dem är nya sedan din senaste sökning."],
  "new1": [" {n} of them is new since your last search.", " {n} av dem är ny sedan din senaste sökning."], "newN": [" {n} of them are new since your last search.", " {n} av dem är nya sedan din senaste sökning."],
  "links1": [" {n} comes from other job sites.", " {n} kommer från andra jobbsajter."], "linksN": [" {n} come from other job sites.", " {n} kommer från andra jobbsajter."],
  "links.fail": [" Other job sites couldn't be read this time, so only Platsbanken is shown.", " Andra jobbsajter gick inte att läsa den här gången, så bara Platsbanken visas."],
  "capped": [" Very broad keywords stop at {max} ads each ({list}), so add a word or narrow the place to see everything.", " Väldigt breda sökord stannar vid {max} annonser var ({list}). Lägg till ett ord eller välj en mindre ort för att se allt."],
  "nokw": ["(no keyword)", "(inget sökord)"],
  "nosave": [" Your browser blocked saving, so the results are lost when you close the page.", " Webbläsaren blockerade sparandet, så resultaten försvinner när du stänger sidan."],
  "unchanged": [" Your earlier results are unchanged.", " Dina tidigare resultat finns kvar."],
  "e.place": ["Couldn't find \"{place}\" in Platsbanken. Pick a municipality or county from the list, or leave the place empty to search the whole country.", "Hittade inte \"{place}\" i Platsbanken. Välj en kommun eller ett län i listan, eller lämna orten tom för att söka i hela landet."],
  "e.embedded": ["The search can't connect from inside this preview, because the app showing it blocks internet access. Download the file, open it in Chrome or Edge, and search there.", "Sökningen kan inte ansluta härifrån, eftersom appen som visar sidan stoppar internettrafik. Ladda ner filen, öppna den i Chrome eller Edge och sök där."],
  "e.offline": ["Your computer seems to be offline. Connect to the internet and try again.", "Datorn verkar vara offline. Anslut till internet och försök igen."],
  "e.network": ["Your browser couldn't reach Platsbanken's data service ({host}). If the file is open inside another app, open it in Chrome or Edge instead. On a work network the site may be blocked; try another network.", "Webbläsaren nådde inte Platsbankens datatjänst ({host}). Om filen är öppen i en annan app, öppna den i Chrome eller Edge i stället. På ett jobbnätverk kan tjänsten vara blockerad, så prova ett annat nätverk."],
  "e.http": ["Platsbanken's data service ({host}) answered with an error ({status}). Try again in a few minutes.", "Platsbankens datatjänst ({host}) svarade med ett fel ({status}). Försök igen om några minuter."],
  "e.other": ["The search hit an unexpected problem ({msg}).", "Sökningen stötte på ett oväntat problem ({msg})."],
  "allswe": ["all of Sweden", "hela Sverige"], "last": ["Last search {date} at {time}", "Senaste sökning {date} kl. {time}"],

  // Results
  "empty.title": ["Start with a search", "Börja med en sökning"],
  "empty.text": ["Pick a place, add one or more keywords and press Search. Keywords can be job titles, skills, tools or methods, for example \"barnskötare\", \"Python\", \"FMEA\" or \"lean\". The results stay here until you search again.",
    "Välj en ort, lägg till ett eller flera sökord och tryck Sök. Sökord kan vara yrkestitlar, kunskaper, verktyg eller metoder, till exempel \"barnskötare\", \"Python\", \"FMEA\" eller \"lean\". Resultaten ligger kvar här tills du söker igen."],
  "nomatch.title": ["Nothing matches these filters", "Inget matchar filtren"], "nomatch.text": ["Clear the filter box or the Show only options to see more.", "Töm filterrutan eller Visa bara-valen för att se fler."],
  "count.all": ["Showing {n} employer", "Visar {n} arbetsgivare"], "count.allN": ["Showing {n} employers", "Visar {n} arbetsgivare"], "count.some": ["Showing {v} of {n} employers", "Visar {v} av {n} arbetsgivare"],
  "note": ["Results for {terms} in {place}{radius}{ex}.", "Resultat för {terms} i {place}{radius}{ex}."], "note.all": ["all jobs", "alla jobb"], "note.ex": [", leaving out {ex}", ", utan {ex}"],
  "noname": ["Employer not named", "Arbetsgivare saknas"],
  "new": ["New", "Ny"], "newemp": ["New employer", "Ny arbetsgivare"], "tracking": ["Tracking {n}", "Du följer {n}"], "staffing": ["Staffing or recruitment", "Bemanning eller rekrytering"], "hiddenchip": ["Hidden", "Dold"],
  "co.roles1": ["{n} matching role", "{n} matchande jobb"], "co.rolesN": ["{n} matching roles", "{n} matchande jobb"], "co.newest": ["Newest {date}", "Nyaste {date}"], "co.closing": ["First deadline {date}", "Närmaste sista dag {date}"], "co.more": ["+{n} more", "+{n} till"],
  "showroles": ["Show roles at {name}", "Visa jobb hos {name}"],
  "posted": ["Posted {date}", "Publicerad {date}"], "applyby": ["Apply by {date}", "Sök senast {date}"], "atwp": ["at {name}", "hos {name}"], "onsite": ["On {site}", "På {site}"], "othersite": ["another job site", "en annan jobbsajt"],
  "recad": ["Recruiter's ad", "Rekryterarens annons"], "forclient": ["For one of their clients", "Åt en av deras kunder"], "noexp": ["No experience needed", "Ingen erfarenhet krävs"],
  "matches": ["Matches", "Matchar"], "loose.title": ["Platsbanken matched this ad on a related word", "Platsbanken matchade annonsen på ett närliggande ord"],
  "hist.n1": ["Advertised similar roles {n} time in the past 2 yrs", "Har annonserat liknande jobb {n} gång de senaste 2 åren"], "hist.nN": ["Advertised similar roles {n} times in the past 2 yrs", "Har annonserat liknande jobb {n} gånger de senaste 2 åren"],
  "hist.first": ["First ad of this kind from them in 2 yrs", "Deras första annons av det här slaget på 2 år"],
  "howapply": ["How to apply", "Så söker du"], "readad": ["Read the ad", "Läs annonsen"], "status": ["Status", "Status"], "notracked": ["No status", "Ingen status"],
  "note.ph": ["Notes: who you talked to, what you sent, next step…", "Anteckningar: vem du pratade med, vad du skickade, nästa steg…"], "note.aria": ["Notes for {title}", "Anteckningar för {title}"],
  "saved": ["Saved only in this browser", "Sparat bara i den här webbläsaren"], "blocked": ["Your browser blocked saving.", "Webbläsaren blockerade sparandet."],
  "contactin": ["Contact in this ad:", "Kontakt i annonsen:"], "recruiter.lc": ["recruiter", "rekryterare"],
  "contacts": ["Contacts", "Kontakter"], "nocontacts": ["No contact person is named in these ads.", "Ingen kontaktperson nämns i de här annonserna."],
  "li.company": ["Find people at {name} on LinkedIn", "Hitta anställda hos {name} på LinkedIn"], "li.find": ["Find on LinkedIn", "Hitta på LinkedIn"], "li.add": ["Add link", "Lägg till länk"], "li.change": ["Change", "Ändra"], "li.profile": ["LinkedIn profile", "LinkedIn-profil"],
  "li.ph": ["Paste the LinkedIn profile link", "Klistra in länken till LinkedIn-profilen"], "li.aria": ["LinkedIn profile link for {n}", "Länk till LinkedIn-profil för {n}"], "li.bad": ["Needs a linkedin.com/in/… profile link", "Behöver en länk till linkedin.com/in/…"],
  "li.save": ["Save link", "Spara länk"], "cancel": ["Cancel", "Avbryt"], "addcontact": ["+ Add a contact", "+ Lägg till kontakt"], "savecontact": ["Save contact", "Spara kontakt"],
  "f.name": ["Name", "Namn"], "f.role": ["Role, e.g. Team lead", "Roll, t.ex. teamledare"], "f.email": ["Email", "E-post"], "f.phone": ["Phone", "Telefon"], "f.li": ["LinkedIn profile link", "Länk till LinkedIn-profil"], "f.needname": ["Name is needed", "Namn behövs"],
  "remove": ["Remove", "Ta bort"], "remove.confirm": ["Click again to remove", "Klicka igen för att ta bort"], "remove.aria": ["Remove {t}", "Ta bort {t}"],
  "namedon": ["Named on: {roles}", "Nämns i: {roles}"], "copy": ["Copy", "Kopiera"], "copied": ["Copied", "Kopierat"], "copyfail": ["Select and copy", "Markera och kopiera"],
  "employer": ["Employer", "Arbetsgivare"], "orgnr": ["Org nr", "Org.nr"], "hist.total": ["<b>{n}</b> Platsbanken ads in 2 yrs", "<b>{n}</b> annonser i Platsbanken på 2 år"],
  "hist.loading": ["Checking two years of Platsbanken ads…", "Kollar två års annonser i Platsbanken…"], "hist.failed": ["The 2-year history couldn't be loaded.", "Historiken för 2 år kunde inte hämtas."], "hist.later": ["History loads when you open the employer.", "Historiken hämtas när du öppnar arbetsgivaren."],
  "sig.head": ["Know before you apply", "Bra att veta innan du söker"],
  "sig.basis": ["From their Platsbanken ads over 2 years. Patterns to ask about, not verdicts.", "Utifrån deras annonser i Platsbanken under 2 år. Mönster att fråga om, inte domar."],
  "sig.none": ["Nothing stands out in their hiring. This only covers their job ads, not how the company is doing.", "Inget sticker ut i hur de anställer. Det gäller bara deras annonser, inte hur det går för företaget."],
  "sig.few": ["Too few ads in 2 years to see a pattern.", "För få annonser på 2 år för att se ett mönster."],
  "sig.ask": ["Ask:", "Fråga:"],
  "sig.repost": ["“{title}” was advertised {n} times in the past year. That can mean people don't stay, the role is hard to fill, or they simply need several.", "”{title}” har annonserats {n} gånger det senaste året. Det kan betyda att folk inte stannar, att tjänsten är svår att tillsätta eller bara att de behöver flera."],
  "sig.repost.ask": ["Why is this role open again, and how long did the last person stay?", "Varför är tjänsten ledig igen, och hur länge stannade den som hade den senast?"],
  "sig.big": ["Large employer with {n} ads in the past 6 months, so the same title coming back is normal there.", "Stor arbetsgivare med {n} annonser de senaste 6 månaderna, så samma titel återkommer naturligt där."],
  "sig.slow": ["Hiring has slowed: {n} ads in the past 6 months, against about {m} per 6 months before that. That can mean a hiring freeze, cutbacks or just a quieter period.", "Anställningstakten har gått ner: {n} annonser de senaste 6 månaderna, mot ungefär {m} per halvår innan dess. Det kan betyda anställningsstopp, nedskärningar eller bara en lugnare period."],
  "sig.slow.ask": ["How has the team changed over the past year, and what are the plans for it?", "Hur har teamet förändrats det senaste året, och vilka planer finns framåt?"],
  "sig.grow": ["Hiring more than before: {n} ads in the past 6 months, against about {m} per 6 months before that.", "Anställer mer än tidigare: {n} annonser de senaste 6 månaderna, mot ungefär {m} per halvår innan dess."],
  "sig.grow.ask": ["What is driving the growth, and how is the new team being onboarded?", "Vad driver tillväxten, och hur tar ni emot alla nya?"],
  "sig.temp": ["Most of their ads are for fixed-term jobs ({n} of {m}).", "De flesta av deras annonser gäller visstidsjobb ({n} av {m})."],
  "sig.temp.ask": ["Is there a path to a permanent job, and how often does that happen?", "Finns det en väg till fast anställning, och hur ofta blir det så?"],
  "sig.perm": ["Most of their jobs are permanent ({n} of {m}).", "De flesta av deras jobb är tillsvidareanställningar ({n} av {m})."],
  "agency.fact": ["Staffing or recruitment firm. Its ads are usually for jobs at other companies.", "Bemannings- eller rekryteringsföretag. Annonserna gäller oftast jobb hos andra företag."],
  "hide": ["Hide this employer", "Dölj arbetsgivaren"], "unhide": ["Show this employer again", "Visa arbetsgivaren igen"],

  // Applications and backup
  "apps.empty.title": ["Nothing tracked yet", "Inget sparat än"],
  "apps.empty.text": ["Open an employer and set a role to Saved, Applied or another status. It shows up here and stays even when you search for something else.", "Öppna en arbetsgivare och ge ett jobb statusen Sparad, Sökt eller någon annan. Det hamnar här och ligger kvar även när du söker efter något annat."],
  "updated": ["Updated {date}", "Uppdaterad {date}"], "notlive": ["Not in your current results", "Finns inte i dina nuvarande resultat"], "contact": ["Contact:", "Kontakt:"], "role": ["Role", "Jobb"],
  "bk.title": ["Keep a copy of your data", "Spara en kopia av dina uppgifter"],
  "bk.text": ["Your applications, notes and contacts are saved only in this browser. Download a copy now and then, so you don't lose them if you clear your browser or switch computer. You can restore the copy here on any device.",
    "Dina ansökningar, anteckningar och kontakter sparas bara i den här webbläsaren. Ladda ner en kopia ibland, så att du inte förlorar dem om du rensar webbläsaren eller byter dator. Du kan läsa in kopian här på vilken enhet som helst."],
  "bk.download": ["Download my data", "Ladda ner mina uppgifter"], "bk.restore": ["Restore from a file", "Läs in från en fil"],
  "bk.last": ["Last copy downloaded {date}.", "Senaste kopian laddades ner {date}."], "bk.never": ["No copy downloaded yet.", "Ingen kopia nedladdad än."],
  "bk.ok": ["Restored {apps}, {contacts} and {hidden}. Anything you already had is kept.", "Läste in {apps}, {contacts} och {hidden}. Det du redan hade finns kvar."],
  "bk.apps1": ["{n} tracked role", "{n} jobb"], "bk.appsN": ["{n} tracked roles", "{n} jobb"], "bk.ppl1": ["{n} contact", "{n} kontakt"], "bk.pplN": ["{n} contacts", "{n} kontakter"],
  "bk.hid1": ["{n} hidden employer", "{n} dold arbetsgivare"], "bk.hidN": ["{n} hidden employers", "{n} dolda arbetsgivare"],
  "bk.notours": ["That file isn't a Job Finder backup.", "Filen är ingen säkerhetskopia från Job Finder."], "bk.newer": ["This backup is from a newer version of Job Finder. Open the latest Job Finder and restore it there.", "Säkerhetskopian är från en nyare version av Job Finder. Öppna senaste Job Finder och återställ den där."], "bk.toobig": ["That file is too large to be a Job Finder backup (over 20 MB).", "Filen är för stor för att vara en säkerhetskopia från Job Finder (över 20 MB)."], "bk.unreadable": ["The file couldn't be read.", "Filen gick inte att läsa."],
  "bk.nostore": ["Your browser blocked saving, so the restored data is lost when you close the page.", "Webbläsaren blockerade sparandet, så det inlästa försvinner när du stänger sidan."],

  // Fixed labels
  "Sweden": ["Sweden", "Sverige"],
  "Saved": ["Saved", "Sparad"], "Applied": ["Applied", "Sökt"], "Interview": ["Interview", "Intervju"], "Offer": ["Offer", "Erbjudande"], "Rejected": ["Rejected", "Avslag"], "Not interested": ["Not interested", "Inte intresserad"],
  "k.manager": ["Hiring manager", "Rekryterande chef"], "k.hr": ["HR / recruitment", "HR / rekrytering"], "k.contact": ["Named in the ad", "Nämns i annonsen"], "k.inbox": ["Shared inbox", "Gemensam inkorg"], "k.recruiter": ["Recruiter", "Rekryterare"], "k.mine": ["Added by you", "Tillagd av dig"],
  "Full time": ["Full time", "Heltid"], "Part time": ["Part time", "Deltid"],
  "csv": [["Employer", "Org nr", "Role", "Your keywords in the ad", "Field", "Municipality", "Posted", "Apply by", "Employment", "Hours", "Source", "Ad link", "How to apply", "Contacts in the ad", "Contact emails", "Contact phones", "Your contacts", "Status", "Notes"],
    ["Arbetsgivare", "Org.nr", "Jobb", "Dina sökord i annonsen", "Yrkesområde", "Kommun", "Publicerad", "Sista ansökningsdag", "Anställning", "Omfattning", "Källa", "Länk till annonsen", "Så söker du", "Kontakter i annonsen", "E-post till kontakter", "Telefon till kontakter", "Dina kontakter", "Status", "Anteckningar"]],
};
let lang = (() => { try { const v = localStorage.getItem("jf-lang"); if (v) return JSON.parse(v); } catch {} return /^sv\b/i.test(navigator.language || "") ? "sv" : "en"; })();
const L = () => (lang === "sv" ? 1 : 0);
function t(k, v = {}) { const e = I18N[k]; const s = e ? e[L()] : k; return typeof s === "string" ? s.replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "") : s; }
const tn = (n, k1, kN, v = {}) => t(n === 1 ? k1 : kN, { n, ...v });

/* ---------- Places and sources ---------- */
const COUNTY_FULL = { "Blekinge": "Blekinge län", "Dalarna": "Dalarnas län", "Gotland": "Gotlands län", "Gävleborg": "Gävleborgs län", "Halland": "Hallands län",
  "Jämtland": "Jämtlands län", "Jönköping": "Jönköpings län", "Kalmar": "Kalmar län", "Kronoberg": "Kronobergs län", "Norrbotten": "Norrbottens län",
  "Skåne": "Skåne län", "Stockholm": "Stockholms län", "Södermanland": "Södermanlands län", "Uppsala": "Uppsala län", "Värmland": "Värmlands län",
  "Västerbotten": "Västerbottens län", "Västernorrland": "Västernorrlands län", "Västmanland": "Västmanlands län", "Västra Götaland": "Västra Götalands län",
  "Örebro": "Örebro län", "Östergötland": "Östergötlands län" };
// Each country plugs in its own sources. Sweden uses JobTech's open APIs, which answer requests from any web page.
const COUNTRIES = { SE: { label: "Sweden" } };
const JS_API = "https://jobsearch.api.jobtechdev.se", HS_API = "https://historical.api.jobtechdev.se", LINKS_API = "https://links.api.jobtechdev.se";
const SE_ID = "i46j_HmG_v64";
const MAX_PER_TERM = 500, MAX_LINKS_PER_TERM = 300;
const SITE_NAMES = { "thehub.io": "The Hub", "ingenjorsjobb.se": "Ingenjörsjobb", "ledigajobb.se": "Ledigajobb", "studentjob.se": "StudentJob", "intenso.se": "Intenso", "offentligajobb.se": "Offentliga jobb", "api.workmatch.io": "Workmatch", "jobbsafari.se": "Jobbsafari", "careerbuilder.se": "CareerBuilder", "monster.se": "Monster" };
const STATUSES = ["Saved", "Applied", "Interview", "Offer", "Rejected", "Not interested"];
const ACTIVE = new Set(["Saved", "Applied", "Interview", "Offer"]);
const MONTHS = [["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], ["jan","feb","mar","apr","maj","jun","jul","aug","sep","okt","nov","dec"]];
const DUR = { "Tills vidare": ["Permanent", "Tillsvidare"], "6 månader eller längre": ["6+ months", "6 månader eller längre"], "6 månader – upp till 12 månader": ["6–12 months", "6–12 månader"], "3 månader – upp till 6 månader": ["3–6 months", "3–6 månader"], "11 dagar – upp till 3 månader": ["Up to 3 months", "Upp till 3 månader"], "Upp till 10 dagar": ["Up to 10 days", "Upp till 10 dagar"] };
const HOURS = { "Heltid": "Full time", "Deltid": "Part time" };
const KIND_ORDER = { manager: 0, hr: 1, contact: 2, recruiter: 3, mine: 4, inbox: 5 };
// Staffing and recruitment firms posting on behalf of someone else
const STAFFING = /bemanning|rekryter|recruit|staffing|talent|academic work|adecco|randstad|manpower|proffice|poolia|uniflex|experis|jobandtalent|\bolsen\b|perido|dfind|bravura|clevry|novare|ework|keyman|\bhays\b|michael page|robert half|incluso|framtiden|personalkoncept|logent|level recruitment|wise professionals|square it|qlose|radeptus|mero rekrytering|roi rekrytering|jurek|lernia|studentconsulting|addilon/i;
const CLIENT_TEXT = /till vår kund|för kunds räkning|vår uppdragsgivare|för vår kunds räkning|our client|on behalf of (our|a) client|vår kund\b/i;
const UNION = /fack|union|saco|sveriges ingenjörer|akademiker|ledarna|\bSI\b|IF Metall|\bTCO\b|\bLO\b|Jusek|\bDIK\b|SRAT|arbetstagarorganisation|employee representative|facklig|skyddsombud|vårdförbundet|kommunal\b|vision\b/i;
const GENERIC_MAIL = /^(recruit|rekryt|jobs?|jobb|career|karriar|karriär|hr|info|hello|hej|talent|apply|ansok|work|people|careers|support|kontakt|contact|office|admin)/i;
const EMAIL_RE = /[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/g;
const PHONE_RE = /(?:\+46|0)\s?\d{1,3}[\s\-]?\d{2,3}[\s\-]?\d{2}[\s\-]?\d{2,3}/;

/* ---------- Small helpers ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = d => { if (!d) return ""; const [y, m, dd] = d.split("-"); return `${+dd} ${MONTHS[L()][+m - 1]} ${y}`; };
const fmtOrg = o => o && o.length === 10 ? o.slice(0, 6) + "-" + o.slice(6) : (o || "");
const sleep = ms => new Promise(r => setTimeout(r, ms));
const isoDay = t => new Date(t).toISOString().slice(0, 10);
const localDay = d => isoDay(d - d.getTimezoneOffset() * 60000);
const today = () => localDay(new Date());
const daysTo = d => d ? Math.round((new Date(d + "T12:00:00") - new Date(today() + "T12:00:00")) / 864e5) : null;
const fold = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// The Swedish words Swedish ads use for a common English job title, from src/titles.txt. "senior" and "junior" don't change the role.
const SV_FOR = new Map(TITLES.flatMap(([en, sv]) => en.map(e => [fold(e), sv])));
function swedishFor(term) {
  const k = fold(term).trim().replace(/\s+/g, " ");
  return (SV_FOR.get(k) || SV_FOR.get(k.replace(/^(senior|junior)\s+/, "")) || []).filter(w => fold(w) !== k);
}
// Every word a keyword is searched with: the keyword itself and any Swedish words added for it
const variants = (p, x) => [x, ...((p.alts || {})[x] || [])];
const allWords = p => [...new Set(p.terms.flatMap(x => variants(p, x)))];
// A keyword as messages show it: "project leader" (+ projektledare)
const termText = (p, x) => `"${x}"` + ((p.alts || {})[x]?.length ? ` (+ ${p.alts[x].join(", ")})` : "");
const termRe = t => new RegExp("(^|[^a-z0-9])" + fold(t).trim().split(/\s+/).map(escRe).join("[\\s\\-/]+") + "($|[^a-z0-9])");
// A word to leave out also leaves out the words it starts: "natt" catches "nattpatrull" and "nattjobb", as Swedish
// makes compounds of almost anything.
const exRe = t => new RegExp("(^|[^a-z0-9])" + fold(t).trim().split(/\s+/).map(escRe).join("[\\s\\-/]+"));
// Whether an ad mentions a keyword, with Swedish in mind: plural and definite forms ("undersköterskor",
// "projektledaren") and, for a single long word, compounds that end in it ("specialistundersköterska"). A short
// keyword like "lean" only matches itself, so "clean" doesn't count.
function swForms(w) {
  const f = [w, w + "s", w + "n", w + "en", w + "et", w + "er", w + "ar", w + "na", w + "r"];
  if (w.endsWith("a")) { const st = w.slice(0, -1); f.push(st + "or", st + "orna", st + "an"); }
  if (w.endsWith("e")) { const st = w.slice(0, -1); f.push(st + "ar", st + "arna", st + "en"); }
  return [...new Set(f)];
}
const kwMemo = new Map();
function kwRe(t) {
  if (kwMemo.has(t)) return kwMemo.get(t);
  const words = fold(t).trim().split(/\s+/), last = words.pop();
  const tail = last.length >= 4 ? "(?:" + swForms(last).map(escRe).join("|") + ")" : escRe(last);
  const lead = !words.length && last.length >= 6 ? "(^|[^a-z0-9]|[a-z]{2,})" : "(^|[^a-z0-9])";
  const re = new RegExp(lead + [...words.map(escRe), tail].join("[\\s\\-/]+") + "($|[^a-z0-9])");
  kwMemo.set(t, re); return re;
}
const cleanTitle = s => (s || "").replace(/\s+/g, " ").trim();
const shortName = n => (n || "").replace(/\s+(i Sverige AB|Sverige AB|Sweden AB|AB \(publ\)|Aktiebolag|\(publ\)|AB|HB|KB)$/i, "").trim();
const normName = s => fold(shortName(s || "")).replace(/\b(aktiebolag|ab|publ|sverige|sweden|group|nordic)\b/g, "").replace(/[^a-z0-9]+/g, "");
const telHref = p => "tel:" + (p || "").replace(/[^\d+]/g, "");
const inboxName = e => { const l = (e || "").split("@")[0].replace(/[._-]+/g, " ").trim(); return l ? l[0].toUpperCase() + l.slice(1) : "Inbox"; };
const siteLabel = l => { try { const h = new URL(l.url).host.replace(/^www\./, ""); return SITE_NAMES[h] || h; } catch { return l.label || ""; } };
const adUrl = id => `https://arbetsformedlingen.se/platsbanken/annonser/${id}`;
// Links from outside (JobTech, the event calendars, a restored backup) go into href attributes, where escaping alone
// doesn't stop a javascript: or data: address. webUrl keeps an absolute http or https address exactly as written and
// turns anything else into "". linkHref also allows mailto: with one well-formed address, as the apply fields use.
const EMAIL_OK = /^[^\s@<>"'()\\,;:?&=#/%]+@[^\s@<>"'()\\,;:?&=#/%]+\.[^\s@<>"'()\\,;:?&=#/%]+$/;
// A logo that doesn't load is removed rather than shown broken. One listener for all of them, because the page's
// Content Security Policy doesn't run onerror="" written into the markup
document.addEventListener("error", e => { const el = e.target; if (el instanceof HTMLImageElement && el.classList.contains("logo")) el.remove(); }, true);
function webUrl(u) {
  const s = typeof u === "string" ? u.trim() : "";
  if (!s || /[\u0000-\u001f\u007f\s]/.test(s)) return "";
  try { const x = new URL(s); return (x.protocol === "https:" || x.protocol === "http:") && x.host ? s : ""; } catch { return ""; }
}
const emailOk = e => typeof e === "string" && EMAIL_OK.test(e.trim()) ? e.trim() : "";
function linkHref(u) {
  const s = typeof u === "string" ? u.trim() : "";
  if (/^mailto:/i.test(s)) { const e = emailOk(s.slice(7)); return e ? "mailto:" + e : ""; }
  return webUrl(s);
}
const durLabel = d => (DUR[d] || [d, d])[L()];
const hoursLabel = h => HOURS[h] ? t(HOURS[h]) : h;
const kindLabel = k => t("k." + k);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
};
// How long ago, in words: "just now", "12 min ago", "3 hours ago", "yesterday", "4 days ago"
function agoText(iso) {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000));
  if (mins < 2) return t("ago.now");
  if (mins < 60) return t("ago.min", { n: mins });
  const h = Math.round(mins / 60), d = -daysTo(localDay(new Date(iso)));
  if (h < 24 && d < 1) return tn(h, "ago.h1", "ago.hN");
  return d <= 1 ? t("ago.yday") : t("ago.dN", { n: d });
}
const median = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; };
const mode = a => { const m = new Map(); let best = null, n = 0; for (const x of a) { const c = (m.get(x) || 0) + 1; m.set(x, c); if (c > n) { n = c; best = x; } } return best; };

/* ---------- State ---------- */
let results = store.get("jf-results", null);   // the last search and its ads
let apps = store.get("jf-apps", {});           // ad id -> { status, note, updatedAt, snap }
let hidden = new Set(store.get("jf-hidden", []));
let people = store.get("jf-people", {});       // employer key -> contacts you added
let links = store.get("jf-links", {});         // employer key -> { contact key -> LinkedIn link }
let openIds = new Set(store.get("jf-open", []));
const hist = new Map(Object.entries(store.get("jf-hist", {})));
const histLoading = new Set();
const addingFor = new Set(), editingLi = new Set(), noteTimers = new Map();
let terms = [], excludes = [], searching = false, companies = [], backupMsg = null;
let searchFail = null;   // the last search that didn't reach the job ad services: { text, params }
let bkFirst = null;      // the role showing the one-time backup reminder: { id, done }
const alts = {};   // keyword -> the Swedish words searched with it, see swedishFor

/* ---------- Static text in the chosen language ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll("[data-th]").forEach(el => { el.innerHTML = t(el.dataset.th); });
  document.querySelectorAll("[data-tp]").forEach(el => { el.placeholder = t(el.dataset.tp); });
  document.querySelectorAll("[data-ta]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.ta)); });
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  document.querySelectorAll("#palette .pal").forEach(l => { l.title = t("pal." + l.dataset.p); });
  const cur = $("country").value || "SE";
  $("country").innerHTML = Object.entries(COUNTRIES).map(([k, c]) => `<option value="${k}">${esc(t(c.label))}</option>`).join("");
  $("country").value = cur;
  const parts = [];
  if (ABOUT.author) parts.push(esc(t("credit", { name: ABOUT.author })));
  const out = [ABOUT.linkedin && `<a href="${esc(ABOUT.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`, ABOUT.github && `<a href="${esc(ABOUT.github)}" target="_blank" rel="noopener">GitHub</a>`,
    ABOUT.repo && `<a href="${esc(ABOUT.repo)}" target="_blank" rel="noopener">${esc(t("credit.code"))}</a>`].filter(Boolean);
  if (out.length) parts.push(out.join(" · "));
  if (ABOUT.version) parts.push(esc(t("version", { v: ABOUT.version })));
  $("credit").innerHTML = parts.join(" · ");
  renderFeedback();
  kwBox.draw(); exBox.draw(); showHint(kwHint);
}
document.querySelector(".lang").addEventListener("click", e => {
  const b = e.target.closest("button[data-lang]"); if (!b || b.dataset.lang === lang) return;
  lang = b.dataset.lang; store.set("jf-lang", lang); $("msg").textContent = ""; applyLang(); render(); renderWelcome(); if (ABOUT.tailor) { mt.error = ""; mt.cvMsg = ""; renderMentor(); } if (tl) drawTailor();
  marketLang();
});

/* ---------- Colour theme: one choice recolours every view, step 2 and the Mentor, and is kept for the next visit ---------- */
const PALETTES = ["seafoam", "lavender", "ocean", "terracotta"];
let palette = PALETTES.includes(store.get("jf-palette")) ? store.get("jf-palette") : "seafoam";
function applyPalette() {
  const root = document.documentElement;
  if (palette === "seafoam") delete root.dataset.palette; else root.dataset.palette = palette;
  document.querySelectorAll("#palette input").forEach(i => { i.checked = i.value === palette; });
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--mast-bg").trim();
  const dot = getComputedStyle(document.querySelector(`#palette .pal[data-p="${palette}"]`)), a = dot.getPropertyValue("--a").trim(), b = dot.getPropertyValue("--b").trim();
  const icon = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='${a}'/><circle cx='28' cy='28' r='14' fill='none' stroke='${b}' stroke-width='6'/><path d='M38 38l12 12' stroke='${b}' stroke-width='7' stroke-linecap='round'/></svg>`;
  document.querySelector('link[rel="icon"]').href = "data:image/svg+xml," + encodeURIComponent(icon);
}
$("palette").addEventListener("change", e => { if (!PALETTES.includes(e.target.value)) return; palette = e.target.value; store.set("jf-palette", palette); applyPalette(); });
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", applyPalette);

/* ---------- Search form ---------- */
$("places").innerHTML = [...Object.values(COUNTY_FULL).sort((a, b) => a.localeCompare(b, "sv")).map(c => `<option value="${esc(c)}">`), ...MUNIS.map(([m, c]) => `<option value="${esc(m)}" label="${esc(COUNTY_FULL[c] || c)}">`)].join("");
// A box of word tags. opts can draw extra tags after each one (extra), and hear about words added or removed and about typing.
function chipInput(boxId, inputId, list, cls, opts = {}) {
  const box = $(boxId), input = $(inputId);
  const draw = () => {
    box.querySelectorAll(".tok-group").forEach(n => n.remove());
    // A tag and the extra tags that belong to it wrap onto a new line together
    list.forEach((x, i) => input.insertAdjacentHTML("beforebegin", `<span class="tok-group"><span class="tok ${cls}">${esc(x)}<button type="button" data-i="${i}" aria-label="${esc(t("remove.aria", { t: x }))}">×</button></span>${opts.extra ? opts.extra(x, i) : ""}</span>`));
  };
  const remove = i => { const [x] = list.splice(i, 1); opts.onRemove?.(x); draw(); };
  const add = v => {
    const added = [];
    for (const part of v.split(/[,;\n]/)) { const x = part.trim().replace(/^"|"$/g, ""); if (x && !list.some(y => fold(y) === fold(x))) { list.push(x); added.push(x); } }
    input.value = ""; opts.onAdd?.(added); draw(); opts.onInput?.("");
  };
  input.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === ",") && input.value.trim()) { e.preventDefault(); add(input.value); }
    else if (e.key === "Backspace" && !input.value && list.length) remove(list.length - 1);
  });
  input.addEventListener("input", () => opts.onInput?.(input.value));
  input.addEventListener("blur", () => { if (input.value.trim()) add(input.value); });
  input.addEventListener("paste", e => { const x = e.clipboardData?.getData("text") || ""; if (/[,;\n]/.test(x)) { e.preventDefault(); add(x); } });
  box.addEventListener("click", e => {
    const b = e.target.closest("button[data-i]"), a = e.target.closest("button[data-alt]");
    if (b) { remove(+b.dataset.i); input.focus(); }
    else if (a) { opts.onAltRemove?.(list[+a.dataset.alt], +a.dataset.j); draw(); input.focus(); }
    else if (e.target === box) input.focus();
  });
  return { draw, flush: () => { if (input.value.trim()) add(input.value); } };
}
const kwBox = chipInput("kw-box", "kw-input", terms, "", {
  extra: (x, i) => (alts[x] || []).map((w, j) => `<span class="tok-alt" title="${esc(t("alt.title", { term: x }))}">+ ${esc(w)}<button type="button" data-alt="${i}" data-j="${j}" aria-label="${esc(t("alt.remove", { t: w }))}">×</button></span>`).join(""),
  onAdd: added => { for (const x of added) { const sv = swedishFor(x); if (sv.length) alts[x] = sv; } checkPhrases(added); },
  onRemove: x => { delete alts[x]; if (kwHint.term === x) showHint({ kind: "" }); },
  onAltRemove: (x, j) => { if (alts[x]) alts[x].splice(j, 1); },   // an empty list is kept, so the word stays removed when the search is restored
  onInput: v => typingHint(v),
});
const exBox = chipInput("ex-box", "ex-input", excludes, "ex");
// Fills in the Swedish words for the keywords in the box. A saved search brings its own; one saved before this feature gets them now.
function setAlts(saved) {
  for (const k of Object.keys(alts)) delete alts[k];
  for (const x of terms) { const v = saved ? saved[x] : swedishFor(x); if (v) alts[x] = v.slice(); }
}

/* ---------- Keywords that should be separate: "project leader engineering" -> "project leader" + "engineering" ---------- */
// A keyword of several words is searched as one exact phrase. When almost no ads in Sweden use the phrase but its parts find plenty,
// it was most likely meant as separate keywords, so the box offers to split it. Counting ads is one quick Platsbanken request per part.
const MIN_PART = 5;
const STOP = new Set(["and", "or", "of", "in", "for", "at", "with", "the", "a", "an", "to", "och", "eller", "i", "inom", "för", "på", "med", "till", "av", "som"]);
const adCounts = new Map(), kept = new Set(), checked = new Set();
let kwHint = { kind: "" };   // what the line under the keyword box says: "" (nothing), "typing", "split" (a suggestion) or "done"
async function countAds(q) {
  const k = fold(q);
  if (!adCounts.has(k)) adCounts.set(k, (await getJSON(`${JS_API}/search?${qPart(q)}limit=0`, 2)).total.value);
  return adCounts.get(k);
}
// Every way to cut a list of words into two or more runs of neighbouring words, fewest runs first
function splitsOf(words) {
  const out = [];
  const walk = (start, acc) => {
    if (start === words.length) { if (acc.length > 1) out.push(acc); return; }
    for (let end = start + 1; end <= words.length; end++) walk(end, [...acc, words.slice(start, end).join(" ")]);
  };
  walk(0, []);
  return out.sort((a, b) => a.length - b.length);
}
// The best way to split a phrase, or null if it's fine as it is. Fewer parts win, so real phrases like "project leader" stay together.
async function splitFor(term) {
  const all = term.trim().split(/\s+/), words = all.filter(w => !STOP.has(fold(w)));
  if (all.length < 2 || words.length < 2 || words.length > 5) return null;
  const n = await countAds(term);
  if (n > (all.length >= 3 ? 3 : 0)) return null;
  const options = splitsOf(words), counts = new Map();
  await pool([...new Set(options.flat())], 3, async x => { counts.set(x, await countAds(x)); });
  let best = null;
  for (const o of options) {
    if (best && o.length > best.parts.length) break;
    const low = Math.min(...o.map(x => counts.get(x)));
    if (low >= MIN_PART && low > n && (!best || low > best.low)) best = { parts: o, low };
  }
  return best ? { n, parts: best.parts } : null;
}
async function checkPhrases(list) {
  for (const x of list) {
    if (x.trim().split(/\s+/).length < 2 || kept.has(fold(x)) || checked.has(fold(x))) continue;
    checked.add(fold(x));
    let s = null;
    try { s = await splitFor(x); } catch (e) { console.warn("Could not count ads for", x, e); }   // then the phrase is just searched as it is
    if (s && terms.includes(x) && kwHint.kind !== "split") { showHint({ kind: "split", term: x, ...s }); return; }
  }
}
const quoteList = a => joinList(a.map(x => `"${x}"`));
function showHint(h) {
  kwHint = h;
  const el = $("kw-hint");
  if (h.kind === "typing") el.innerHTML = `<p>${esc(t("kw.typing"))}</p>`;
  else if (h.kind === "done") el.innerHTML = `<p>${esc(t("split.done", { parts: quoteList(h.parts) }))}</p>`;
  else if (h.kind === "split") el.innerHTML = `<p>${esc(t(h.n === 0 ? "split.text0" : h.n === 1 ? "split.text1" : "split.textN", { n: h.n, phrase: h.term, parts: quoteList(h.parts) }))}</p>
    <div class="row"><button class="btn sm" type="button" data-kwh="split">${esc(t("split.yes"))}</button><button class="btn ghost sm" type="button" data-kwh="keep">${esc(t("split.no"))}</button></div>`;
  else el.innerHTML = "";
}
// While someone types three or more words without a comma, say that they'll be searched as one phrase
function typingHint(v) {
  if (kwHint.kind === "split") return;   // a suggestion stays until it's answered
  const words = v.trim() ? v.trim().split(/\s+/).length : 0;
  if (words >= 3 && !/[,;]/.test(v)) { if (kwHint.kind !== "typing") showHint({ kind: "typing" }); }
  else if (kwHint.kind === "typing" || (words && kwHint.kind === "done")) showHint({ kind: "" });
}
function splitTerm(term, parts) {
  const i = terms.indexOf(term);
  if (i < 0) { showHint({ kind: "" }); return; }
  const fresh = parts.filter(x => !terms.some(y => fold(y) === fold(x)));
  terms.splice(i, 1, ...fresh); delete alts[term];
  for (const x of fresh) { const sv = swedishFor(x); if (sv.length) alts[x] = sv; }
  allForThisSearch();
  kwBox.draw(); showHint({ kind: "done", parts });
  if (results?.params.terms.includes(term)) runSearch(); else $("kw-input").focus();
}
$("kw-hint").addEventListener("click", e => {
  const b = e.target.closest("[data-kwh]"); if (!b || kwHint.kind !== "split") return;
  if (b.dataset.kwh === "split") splitTerm(kwHint.term, kwHint.parts);
  else { kept.add(fold(kwHint.term)); showHint({ kind: "" }); $("kw-input").focus(); }
});
// English names people type for Swedish places
const PLACE_EN = { gothenburg: "goteborg", "gothenburg municipality": "goteborg", scania: "skane lan", "stockholm county": "stockholms lan" };
function placeKind(raw) {
  let k = fold(raw.trim().replace(/\s+/g, " "));
  k = PLACE_EN[k] || k;
  if (!k || /^(hela )?(sverige|sweden)$/.test(k)) return { kind: "all" };
  const muni = MUNIS.find(([m]) => fold(m) === k || fold(m + " kommun") === k);
  if (muni && !/\blan\b/.test(k)) return { kind: "muni", name: muni[0], county: muni[1] };
  const cty = Object.entries(COUNTY_FULL).find(([s, f]) => fold(f) === k || fold(s) === k || fold(s + " lan") === k);
  if (cty) return { kind: "county", name: cty[1], short: cty[0] };
  return { kind: "place", name: raw.trim() };
}
function syncRadius() { const k = placeKind($("place").value).kind; $("radius").disabled = k === "all" || k === "county"; }
$("place").addEventListener("input", syncRadius);
function readParams() {
  kwBox.flush(); exBox.flush();
  return { country: $("country").value, place: $("place").value.trim(), radius: +$("radius").value, since: $("since").value,
    terms: terms.slice(), alts: Object.fromEntries(terms.filter(x => alts[x]).map(x => [x, alts[x].slice()])),
    excludes: excludes.slice(), links: $("o-links").checked, remote: $("o-remote").checked, noexp: $("o-noexp").checked };
}
function fillForm(p) {
  if (!p) return;
  $("country").value = p.country || "SE"; $("place").value = p.place || ""; $("radius").value = String(p.radius ?? 25); $("since").value = p.since || "";
  terms.splice(0, terms.length, ...(p.terms || [])); setAlts(p.alts); excludes.splice(0, excludes.length, ...(p.excludes || [])); kwBox.draw(); exBox.draw();
  $("o-links").checked = p.links !== false; $("o-remote").checked = !!p.remote; $("o-noexp").checked = !!p.noexp; syncRadius();
}
const sigOf = p => JSON.stringify([p.country, fold(p.place), placeKind(p.place).kind === "county" || placeKind(p.place).kind === "all" ? 0 : p.radius, p.since,
  p.terms.map(fold).sort(), p.excludes.map(fold).sort(), p.links, p.remote, p.noexp, ...altSig(p)]);
// Only searches with Swedish words get the extra part, so searches saved before them keep their "new since last time"
const altSig = p => { const s = Object.entries(p.alts || {}).filter(([, v]) => v.length).map(([k, v]) => fold(k) + ":" + v.map(fold).sort().join("|")).sort(); return s.length ? [s] : []; };

/* ---------- Network ---------- */
class FetchError extends Error { constructor(kind, status, url) { super(kind === "http" ? `HTTP ${status}` : "connection failed"); this.kind = kind; this.status = status; this.url = url; } }
class PlaceError extends Error {}
async function getJSON(url, tries = 4) {
  let last;
  for (let i = 0; i < tries; i++) {
    let r;
    try { r = await fetch(url, { headers: { accept: "application/json" } }); }
    catch { last = new FetchError("network", 0, url); await sleep(600 * (i + 1)); continue; }
    if (r.ok) return await r.json();
    last = new FetchError("http", r.status, url);
    if (r.status !== 429 && r.status < 500) throw last;
    await sleep(600 * (i + 1));
  }
  throw last;
}
const embedded = (() => { try { return window.top !== window.self || !/^(file|https?):$/.test(location.protocol); } catch { return true; } })();
function searchError(e) {
  if (e instanceof PlaceError) return e.message;
  const host = e && e.url ? new URL(e.url).host : "jobsearch.api.jobtechdev.se";
  if (e && e.kind === "network") return embedded ? t("e.embedded") : navigator.onLine === false ? t("e.offline") : t("e.network", { host });
  if (e && e.kind === "http") return t("e.http", { host, status: e.status });
  return t("e.other", { msg: (e && e.message) || e });
}
async function pool(items, n, fn) {
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (next < items.length) { const k = next++; await fn(items[k], k); } }));
}
const progress = m => { $("progress").textContent = m; };
// A keyword as a search parameter. Phrases are quoted so they are searched as phrases.
const qPart = q0 => q0 ? `q=${encodeURIComponent(/\s/.test(q0) ? `"${q0}"` : q0)}&` : "";

/* ---------- Turning a typed place into search parameters ---------- */
// Platsbanken's own ads know where they are, so a quick location search gives the place's id and centre.
async function resolvePlace(raw) {
  const pk = placeKind(raw);
  if (pk.kind === "all") return { mode: "all", label: "" };
  const cache = store.get("jf-geo", {}), key = fold(pk.name);
  if (cache[key] && !(cache[key].mode === "county" && cache[key].lat == null)) return cache[key];   // counties saved before 1.8 have no centre
  const term = pk.kind === "county" ? pk.short : pk.name;
  const j = await getJSON(`${JS_API}/search?q=${encodeURIComponent(/\s/.test(term) ? `"${term}"` : term)}&qfields=location&limit=100`);
  const was = j.hits.map(h => h.workplace_address || {});
  const coords = list => { const c = list.map(w => inSweden(w.coordinates)).filter(Boolean); return c.length ? { lat: median(c.map(x => x.lat)), lon: median(c.map(x => x.lon)) } : {}; };
  let geo = null;
  if (pk.kind === "county") {
    const m = was.filter(w => fold(w.region) === fold(pk.name) && w.region_concept_id);
    if (m.length) geo = { mode: "county", label: pk.name, regionId: mode(m.map(w => w.region_concept_id)), ...coords(m) };
  } else {
    let m = was.filter(w => fold(w.municipality) === key && w.municipality_concept_id);
    if (!m.length) m = was.filter(w => fold(w.city) === key || fold(w.city).includes(key));
    if (m.length) {
      const muniId = mode(m.map(w => w.municipality_concept_id).filter(Boolean));
      const muni = (m.find(w => w.municipality_concept_id === muniId) || {}).municipality || "";
      geo = { mode: pk.kind === "muni" ? "muni" : "point", label: pk.name, muni, muniId, regionId: mode(m.map(w => w.region_concept_id).filter(Boolean)), ...coords(m) };
    }
  }
  if (!geo) throw new PlaceError(t("e.place", { place: raw.trim() }));
  cache[key] = geo; store.set("jf-geo", cache);
  return geo;
}
function locationParam(geo, radius) {
  if (geo.mode === "all") return `country=${SE_ID}`;
  if (geo.mode === "county") return `region=${geo.regionId}`;
  if ((radius > 0 || geo.mode === "point") && geo.lat) return `position=${geo.lat.toFixed(4)},${geo.lon.toFixed(4)}&position.radius=${radius || 10}`;
  return `municipality=${geo.muniId}`;
}
// An ad's coordinates as { lat, lon }, or null when it has none or they're outside Sweden. JobTech gives them as [lon, lat].
const inSweden = c => Array.isArray(c) && c[1] > 55 && c[1] < 69.5 && c[0] > 10.5 && c[0] < 24.5 ? { lat: c[1], lon: c[0] } : null;
// Distance in km between two points. A flat-earth approximation, close enough at the distances searched here.
const km = (a, b) => { const r = Math.PI / 180, x = (b.lon - a.lon) * r * Math.cos((a.lat + b.lat) * r / 2), y = (b.lat - a.lat) * r; return 6371 * Math.hypot(x, y); };
// Platsbanken's place filters also return ads that only mention the place: jobs offered in several cities, nurses who travel the
// whole country. A search within 25 km of Göteborg brought in ads from Stockholm and Malmö that way. And some ads have an address
// in the place with their municipality set to somewhere else. So each ad is checked against its own address, and the address wins.
// Returns a test for one ad. Ads need _c (their coordinates) and _city from fromPB. nearMunis are municipality ids already known to
// be in the area, such as those in the last results.
function inPlace(geo, radius, ads, nearMunis = []) {
  if (geo.mode === "all") return () => true;
  // An address in the searched municipality, with another municipality set: moved to where the address is
  if (geo.muniId && geo.lat) {
    const region = COUNTY_FULL[(MUNIS.find(([m]) => fold(m) === fold(geo.muni)) || [])[1]];
    for (const a of ads) if (a.muniId !== geo.muniId && a._c && a._city && fold(a._city) === fold(geo.muni) && km(a._c, geo) <= 30)
      Object.assign(a, { muni: geo.muni, muniId: geo.muniId, region: region || a.region, regionId: geo.regionId || a.regionId });
  }
  // Ads placed by their text (_said) have no municipality id, so they're judged by the names of the places they name
  const said = a => a._said || [];
  if (geo.mode === "county") return a => a.regionId === geo.regionId;
  if (!((radius > 0 || geo.mode === "point") && geo.lat)) return a => a.muniId === geo.muniId || said(a).some(m => fold(m) === fold(geo.muni));
  // A little more than the distance asked for, since JobTech measures it its own way
  const r = (radius || 10) + 2, dists = new Map(), names = new Map(nearMunis.map(([id, n]) => [id, n]));
  for (const a of ads) if (a._c && a.muniId) { names.set(a.muniId, a.muni); if (!dists.has(a.muniId)) dists.set(a.muniId, []); dists.get(a.muniId).push(km(a._c, geo)); }
  const near = new Set([geo.muniId, ...nearMunis.map(([id]) => id), ...[...dists].filter(([, d]) => median(d) <= r).map(([m]) => m)]);
  const nearNames = new Set([fold(geo.muni), ...[...near].map(id => fold(names.get(id))).filter(Boolean)]), knownNames = new Set([...dists.keys()].map(id => fold(names.get(id))));
  // An ad without coordinates is kept when its municipality is in the area, judged by the other ads there, or, with nothing to
  // judge by, when it's in the same county
  return a => a._c ? km(a._c, geo) <= r
    : a._said ? said(a).some(m => nearNames.has(fold(m)) || (!knownNames.has(fold(m)) && countyOf(m) === countyOf(geo.muni)))
    : near.has(a.muniId) || (!dists.has(a.muniId) && !!a.regionId && a.regionId === geo.regionId);
}
// Where the ad's own text says the job is. Some ads give the employer's office as the address and the real place only in the text,
// like "Location: Västerås, Sweden" on an ad with a Göteborg address. Only labelled lines and plain statements count, not every
// place the text happens to mention, and only names of municipalities. Returns the municipalities named, or [].
const LOC_RE = [
  /(?<!\p{L})(?:(?:work|job|office)\s+)?(?:location|place of work|workplace|arbetsort|arbetsplats|placeringsort|stationeringsort|tjänsteort|placering|ort|plats)\s*:\s*([^.!?•|]{2,80})/giu,
  /(?<!\p{L})(?:tjänsten|jobbet|rollen|du)\s+(?:är|blir|kommer att vara)\s+(?:placerad|stationerad|baserad)\s+(?:i|på)\s+([^.!?•|]{2,60})/giu,
  /(?<!\p{L})(?:the\s+)?(?:role|position|job)\s+is\s+(?:based|located)\s+in\s+([^.!?•|]{2,60})/giu];
const LOC_ANY = /remote|distans|valfri|flexib|anywhere|hela sverige|whole of sweden|all of sweden/i;
// A capital first letter, or the whole name in capitals, so words like "vara" and "mark" aren't read as places
const MUNI_NAMES = () => MUNI_NAMES.v || (MUNI_NAMES.v = [...MUNIS.map(([m]) => [m, m]), ["Gothenburg", "Göteborg"]].sort((a, b) => b[0].length - a[0].length)
  .map(([name, muni]) => [new RegExp(`(?<!\\p{L})(?:${name}|${name.toUpperCase()})(?!\\p{L})`, "u"), muni]));
function statedMunis(text) {
  const out = new Set();
  for (const re of LOC_RE) for (const m of (text || "").matchAll(re)) {
    const seg = m[1] || m[2] || "";
    if (LOC_ANY.test(seg)) return [];
    let rest = seg;
    for (const [re2, muni] of MUNI_NAMES()) if (re2.test(rest)) { out.add(muni); rest = rest.replace(re2, " "); }
  }
  return [...out];
}
// The ad's place from its text, when the text names other municipalities than the address does. The address is then most likely
// the employer's office, so its coordinates aren't used.
const countyOf = m => COUNTY_FULL[(MUNIS.find(([n]) => fold(n) === fold(m)) || [])[1]] || "";
function placeFromText(a, text) {
  const said = statedMunis(text);
  if (!said.length || said.some(m => fold(m) === fold(a.muni))) return a;
  const same = said.every(m => countyOf(m) === a.region);
  return Object.assign(a, { addrMuni: a.muni, muni: said.join(", "), muniId: "", region: same ? a.region : countyOf(said[0]), regionId: same ? a.regionId : "", _c: null, _said: said });
}
const placeLabel = geo => geo.mode === "all" ? t("allswe") : geo.label;
const hasRadius = (geo, p) => p.radius && (geo.mode === "muni" || geo.mode === "point");

/* ---------- Reading ads ---------- */
function classify(title) {
  if (/hiring manager|rekryterande chef|närmaste chef/i.test(title)) return "manager";
  if (/\bHR\b|\bTA\b/.test(title) || /rekryt|recruit|talent|people|personal|human resources/i.test(title)) return "hr";
  if (/chef|manager|head|lead|ansvarig|director|\bcto\b|\bceo\b|\bcoo\b|\bvd\b|founder|grundare|rektor|enhetschef/i.test(title)) return "manager";
  return "contact";
}
function adContacts(h, agency) {
  const arr = v => Array.isArray(v) ? v : (v && typeof v === "object" ? [v] : []);
  const out = [];
  for (const x of arr(h.application_contacts)) {
    if (!x || UNION.test(`${x.description || ""} ${x.contact_type || ""} ${x.name || ""}`)) continue;
    const n = (x.name || "").trim(), e = emailOk(x.email), p = (x.telephone || "").trim(), ti = (x.contact_type || x.description || "").trim();
    if (!n && !e && !p) continue;
    const generic = e && GENERIC_MAIL.test(e.split("@")[0]);
    out.push({ n: n || (generic ? inboxName(e) : e), t: ti, kind: agency ? "recruiter" : (generic && !n ? "inbox" : classify(ti)), e, p });
  }
  const text = (h.description?.text || "").replace(/\s+/g, " ");
  const seen = new Set(out.map(c => fold(c.e || c.n)));
  for (const e of new Set((text.match(EMAIL_RE) || []).map(s => s.replace(/[.,;:]+$/, "")))) {
    if (seen.has(fold(e))) continue;
    seen.add(fold(e));
    const k = text.indexOf(e), local = fold(e.split("@")[0]);
    if (GENERIC_MAIL.test(local)) { out.push({ n: inboxName(e), t: "", kind: "inbox", e, p: "" }); continue; }
    const names = [...text.slice(Math.max(0, k - 170), k).matchAll(/([A-ZÅÄÖÉ][a-zåäöéü]+(?:[ \-][A-ZÅÄÖÉ][a-zåäöéü]+){1,2})/g)].map(m => m[1]);
    let name = names.reverse().find(nm => fold(nm).split(/[ \-]/).some(part => part.length >= 3 && local.includes(part)));
    if (!name) continue;
    const words = name.split(" "), start = words.findIndex(w => fold(w).split("-").some(part => part.length >= 2 && local.includes(part)));
    if (start > 0) name = words.slice(start).join(" ");
    const ctx = text.slice(Math.max(0, k - 120), k), near = text.slice(Math.max(0, k - 90), k + e.length + 60).match(PHONE_RE);
    out.push({ n: name, t: "", kind: agency ? "recruiter" : classify(ctx.slice(Math.max(0, ctx.lastIndexOf(name) - 40))), e, p: near ? near[0].trim() : "" });
  }
  return out;
}
// Which language an ad is written in, from common small words: "sv", "en", or "" when the text is too short to tell.
// Used to hide Translate on ads that are already in the interface language.
const SV_WORDS = new Set("och att som för med är på av vi du till det har inom söker kommer eller din dig vår våra ska kan hos samt erfarenhet arbeta tjänsten".split(" "));
const EN_WORDS = new Set("and the to of with you we for are our in is will your as on be this experience work role team who have".split(" "));
function adLang(text) {
  let sv = 0, en = 0;
  for (const w of (text || "").toLowerCase().match(/[a-zåäö]+/g) || []) { if (SV_WORDS.has(w)) sv++; else if (EN_WORDS.has(w)) en++; }
  if (sv + en < 2) return "";
  return sv >= 2 * en ? "sv" : en >= 2 * sv ? "en" : "";
}
function fromPB(h) {
  const wa = h.workplace_address || {}, emp = h.employer || {}, desc = (h.description?.text || "").replace(/\s+/g, " ").trim();
  const agency = STAFFING.test(emp.name || "");
  return placeFromText({ id: String(h.id), src: "pb", title: cleanTitle(h.headline), employer: emp.name || "", workplace: emp.workplace || "", org: emp.organization_number || "", site: webUrl(emp.url), logo: h.logo_url || "",
    muni: wa.municipality || "", muniId: wa.municipality_concept_id || "", region: wa.region || "", regionId: wa.region_concept_id || "",
    pub: (h.publication_date || "").slice(0, 10), deadline: (h.application_deadline || "").slice(0, 10), url: webUrl(h.webpage_url) || adUrl(h.id),
    apply: webUrl(h.application_details?.url), applyEmail: emailOk(h.application_details?.email),
    occ: h.occupation?.label || "", group: h.occupation_group?.label || "", groupId: h.occupation_group?.concept_id || "", field: h.occupation_field?.label || "", fieldId: h.occupation_field?.concept_id || "",
    duration: h.duration?.label || "", hours: h.working_hours_type?.label || "", vacancies: h.number_of_vacancies || 1, exp: h.experience_required,
    agency, client: !agency && CLIENT_TEXT.test(desc), contacts: adContacts(h, agency), snippet: desc.slice(0, 500), _desc: desc, adLang: adLang(`${h.headline} ${desc}`), _text: fold(`${h.headline} ${desc} ${emp.name || ""}`),
    _c: inSweden(wa.coordinates), _city: wa.city || "" }, desc);
}
function fromLinks(h) {
  const wa = (h.workplace_addresses || [])[0] || {}, link = (h.source_links || [])[0] || {}, emp = h.employer?.name || "", brief = (h.brief || "").replace(/\s+/g, " ").trim();
  return { id: "L:" + h.id, src: "links", title: cleanTitle(h.headline), employer: emp, workplace: "", org: "", site: "", logo: "",
    muni: wa.municipality || "", muniId: wa.municipality_concept_id || "", region: wa.region || "", regionId: wa.region_concept_id || "",
    pub: (h.publication_date || "").slice(0, 10), deadline: "", url: webUrl(link.url), source: siteLabel(link), apply: "", applyEmail: "",
    occ: "", group: h.occupation_group?.label || "", groupId: h.occupation_group?.concept_id || "", field: h.occupation_field?.label || "", fieldId: h.occupation_field?.concept_id || "",
    duration: "", hours: "", vacancies: 1, exp: null, agency: STAFFING.test(emp), client: CLIENT_TEXT.test(brief), contacts: [], snippet: brief.slice(0, 500), _desc: brief, _text: fold(`${h.headline} ${brief} ${emp}`) };
}

/* ---------- The search ---------- */
async function runSearch() {
  if (searching) return;
  const p = readParams();
  if (autoAll && termsKey(p.terms) !== autoAll) { $("f-all").checked = !!store.get("jf-prefs", {}).all; autoAll = null; }
  $("msg").textContent = ""; $("msg").className = "msg";
  if (!p.terms.length && placeKind(p.place).kind === "all") { $("msg").textContent = t("need.input"); $("kw-input").focus(); return; }
  searching = true; $("go").disabled = true;
  try {
    progress(t("p.place"));
    const geo = await resolvePlace(p.place);
    const loc = locationParam(geo, p.radius);
    const extra = (p.since ? `&published-after=${p.since}` : "") + (p.remote ? "&remote=true" : "") + (p.noexp ? "&experience=false" : "");
    const exRes = p.excludes.map(exRe);
    // Each keyword and each Swedish word added for it is its own search. An ad found by a Swedish word counts for its keyword.
    const queries = p.terms.length ? allWords(p) : [""];
    const parentOf = new Map(p.terms.flatMap(x => variants(p, x).map(v => [v, x])));
    const ads = new Map(), capped = [];
    progress(t("p.pb"));
    await pool(queries, 3, async q0 => {
      const q = qPart(q0);
      let off = 0, total = 1;
      while (off < total && off < MAX_PER_TERM) {
        const j = await getJSON(`${JS_API}/search?${q}${loc}${extra}&limit=100&offset=${off}`);
        total = j.total.value; off += 100;
        for (const h of j.hits) {
          const a = ads.get(String(h.id)) || fromPB(h);
          (a._by || (a._by = new Set())).add(parentOf.get(q0) ?? q0);
          ads.set(a.id, a);
        }
        progress(t("p.pbn", { n: ads.size }));
      }
      if (total > MAX_PER_TERM) capped.push(q0 || t("nokw"));
    });
    // Ads that are really somewhere else go before the other job sites are read, so they don't pull in those places too
    const fits = inPlace(geo, p.radius, [...ads.values()]);
    for (const [id, a] of ads) if (!fits(a)) ads.delete(id);

    // Other job sites. They have no distance search, so they're read by county and kept when they're in the same places as the Platsbanken results.
    let linksOk = true, linksCount = 0;
    if (p.links) {
      try {
        const sinceDay = p.since ? isoDay(Date.now() - p.since * 60000) : "";
        const pbMunis = new Set([...ads.values()].map(a => a.muniId).filter(Boolean));
        if (geo.muniId) pbMunis.add(geo.muniId);
        const regions = geo.mode === "all" ? [""] : geo.mode === "county" ? [geo.regionId] : [...new Set([geo.regionId, ...[...ads.values()].map(a => a.regionId)].filter(Boolean))].slice(0, 4);
        const keep = h => {
          const wa = (h.workplace_addresses || [])[0];
          if (geo.mode === "all") return !wa || !wa.country || /sverige|sweden/i.test(wa.country);
          if (!wa) return false;
          if (geo.mode === "county") return wa.region_concept_id === geo.regionId;
          if (p.radius === 0 && geo.mode === "muni") return wa.municipality_concept_id === geo.muniId;
          return pbMunis.has(wa.municipality_concept_id);
        };
        progress(t("p.links"));
        await pool(queries.flatMap(q0 => regions.map(r => [q0, r])), 3, async ([q0, r]) => {
          const q = qPart(q0);
          let off = 0, total = 1;
          while (off < total && off < MAX_LINKS_PER_TERM) {
            const j = await getJSON(`${LINKS_API}/joblinks?${q}${r ? `region=${r}&` : ""}limit=100&offset=${off}`, 3);
            total = j.total.value; off += 100;
            for (const h of j.hits) {
              if ((h.source_links || []).some(l => /arbetsformedlingen/.test(l.url || "")) || !keep(h)) continue;
              if (sinceDay && (h.publication_date || "").slice(0, 10) < sinceDay) continue;
              const a = ads.get("L:" + h.id) || fromLinks(h);
              (a._by || (a._by = new Set())).add(parentOf.get(q0) ?? q0);
              ads.set(a.id, a);
            }
            progress(t("p.linksn", { n: [...ads.values()].filter(a => a.src === "links").length }));
          }
        });
      } catch (e) { linksOk = false; console.warn("Other job sites could not be read", e); }
    }

    // Leave out unwanted words and duplicates of Platsbanken ads, then note which keywords each ad really mentions
    // The same ad on another site often has the employer written another way ("Helsingborgs stad" for "Helsingborgs
    // kommun", "Svalövs kommun, Ängslyckan"), so the first word of the name and the title are enough
    const empHead = s => fold(shortName(s || "")).split(/[^a-z0-9]+/).filter(Boolean)[0] || "";
    const pbAds = [...ads.values()].filter(a => a.src === "pb");
    const pbKeys = new Set([...pbAds.map(a => normName(a.employer) + "|" + fold(a.title)), ...pbAds.map(a => "h:" + empHead(a.employer) + "|" + fold(a.title))]);
    const list = [];
    for (const a of ads.values()) {
      if (exRes.some(re => re.test(a._text))) continue;
      if (a.src === "links" && (pbKeys.has(normName(a.employer) + "|" + fold(a.title)) || (empHead(a.employer) && pbKeys.has("h:" + empHead(a.employer) + "|" + fold(a.title))))) continue;
      // keys: the keywords the ad mentions, in any of their words. terms: the word it actually uses for each, for the tags.
      a.keys = p.terms.filter(x => variants(p, x).some(v => kwRe(v).test(a._text)));
      a.terms = a.keys.map(x => variants(p, x).find(v => kwRe(v).test(a._text)));
      a.loose = p.terms.filter(x => a._by.has(x) && !a.keys.includes(x));
      // The snippet starts a little before the first keyword, so it shows why the ad is here, not the employer's intro
      const d = a._desc || "", fd = fold(d);
      let at = -1;
      for (const v of a.terms) { const m = fd.match(kwRe(v)); if (m && (at < 0 || m.index < at)) at = m.index; }
      if (at > 200) { const start = d.lastIndexOf(" ", at - 120) + 1; a.snippet = "…" + d.slice(start, start + 500); }
      delete a._text; delete a._by; delete a._c; delete a._city; delete a._desc; delete a._said;
      list.push(a);
      if (a.src === "links") linksCount++;
    }
    // "New" means not seen the last time this same search was run, even if other searches came in between
    const sig = sigOf(p), seen = store.get("jf-seen", {}), prev = seen[sig] || (results && results.sig === sig ? results.ads.map(a => a.id) : null);
    const prevIds = prev ? new Set(prev) : null;
    for (const a of list) a.isNew = prevIds ? !prevIds.has(a.id) : false;
    seen[sig] = list.map(a => a.id);
    store.set("jf-seen", Object.fromEntries(Object.keys(seen).slice(-20).map(k => [k, seen[k]])));
    results = { sig, at: new Date().toISOString(), params: p, geo, ads: list, linksOk, capped, rerun: !!prev };
    const saved = store.set("jf-results", results);
    store.set("jf-search", p);
    const newCount = list.filter(a => a.isNew).length, emps = buildCompanies(list).length;
    $("msg").textContent = t("found", { roles: tn(list.length, "roles1", "rolesN"), emps: tn(emps, "emps1", "empsN"), place: placeLabel(geo), around: hasRadius(geo, p) ? t("around", { r: p.radius }) : "" })
      + (prev ? (newCount ? tn(newCount, "new1", "newN") : t("new0")) : "")
      + (linksCount ? tn(linksCount, "links1", "linksN") : "")
      + (p.links && !linksOk ? t("links.fail") : "")
      + (capped.length ? t("capped", { max: MAX_PER_TERM, list: capped.join(", ") }) : "")
      + (saved ? "" : t("nosave"));
    openIds = new Set([...openIds].filter(k => list.some(a => companyKey(a) === k)));
    searchFail = null;
    render();
    if (PHONE.matches) { foldForm(true); window.scrollTo(0, 0); }
    checkPhrases(p.terms);   // catches phrases that came from a saved search or the Mentor rather than the box
  } catch (e) {
    console.error(e);
    $("msg").textContent = searchError(e) + (results ? t("unchanged") : ""); $("msg").className = "msg err";
    // A place that doesn't exist is the person's to fix in the form. Anything else is the services not answering, which the results area explains.
    searchFail = e instanceof PlaceError ? null : { text: searchError(e), params: p };
    render();
  } finally {
    searching = false; $("go").disabled = false; progress("");
  }
}
$("search").addEventListener("submit", e => { e.preventDefault(); runSearch(); });
// On a phone the search form takes the whole first screen. After a search, and when someone comes back to saved
// results, it folds into one line ("undersköterska · Skåne län · Edit search") and the filters fold behind a button.
const PHONE = matchMedia("(max-width: 720px)");
function foldForm(on) {
  document.body.classList.toggle("folded", on && !!results);
  if (!results) return;
  const p = results.params;
  $("search-sum-text").textContent = [p.terms.length ? p.terms.join(", ") : t("note.all"), placeLabel(results.geo) + (hasRadius(results.geo, p) ? ` + ${p.radius} km` : "")].filter(Boolean).join(" · ");
}
$("search-edit").addEventListener("click", () => { foldForm(false); $("kw-input").focus(); });
$("filters-btn").addEventListener("click", () => {
  const c = document.querySelector(".controls"), open = !c.classList.contains("open");
  c.classList.toggle("open", open); $("filters-btn").setAttribute("aria-expanded", String(open));
});

/* ---------- Employers ---------- */
const nameKeys = new Map();
function companyKey(a) { return a.org || nameKeys.get(normName(a.employer)) || "n:" + normName(a.employer); }
function buildCompanies(ads) {
  nameKeys.clear();
  for (const a of ads) if (a.org) nameKeys.set(normName(a.employer), a.org);
  const by = new Map();
  for (const a of ads) {
    const k = companyKey(a);
    if (!by.has(k)) by.set(k, { key: k, name: shortName(a.employer), org: a.org, site: a.site, logo: a.logo, agency: a.agency, ads: [] });
    const c = by.get(k);
    c.ads.push(a);
    if (!c.org && a.org) c.org = a.org; if (!c.site && a.site) c.site = a.site; if (!c.logo && a.logo) c.logo = a.logo;
  }
  for (const c of by.values()) {
    c.ads.sort((x, y) => (y.pub || "").localeCompare(x.pub || ""));
    c.munis = [...new Set(c.ads.map(a => a.muni).filter(Boolean))];
    const dls = c.ads.map(a => a.deadline).filter(d => d && d >= today()).sort();
    c.closing = dls[0] || "";
    c.isNew = !!results?.rerun && c.ads.every(a => a.isNew);
  }
  return [...by.values()];
}
const coName = c => c.name || t("noname");
function contactKey(p) { return ((p.e || p.p || p.n || "") + "").toLowerCase().replace(/\s+/g, ""); }
function companyContacts(c) {
  const map = new Map();
  for (const a of c.ads) for (const p of a.contacts || []) {
    const k = contactKey(p); if (!k) continue;
    if (!map.has(k)) map.set(k, { ...p, roles: [] });
    map.get(k).roles.push(a.title);
  }
  const list = [...map.values()];
  (people[c.key] || []).forEach((p, i) => list.push({ ...p, kind: "mine", idx: i, roles: [] }));
  const ln = links[c.key] || {};
  for (const p of list) if (!p.li && ln[contactKey(p)]) { p.li = ln[contactKey(p)]; p.liMine = true; }
  return list.sort((a, b) => (KIND_ORDER[a.kind] ?? 9) - (KIND_ORDER[b.kind] ?? 9));
}
const liSearch = kw => "https://www.linkedin.com/search/results/people/?keywords=" + encodeURIComponent(kw) + "&origin=GLOBAL_SEARCH_HEADER";
const plainName = n => (n || "").replace(/\s*\(.*?\)\s*/g, " ").trim();
const liCompanyUrl = c => liSearch(`"${plainName(c.name)}" AND (recruiter OR rekryterare OR "talent acquisition" OR HR OR chef OR manager OR "head of")`);
const liPersonUrl = (c, p) => liSearch(`"${p.n}" ${plainName(c.name)}`);
function normLi(s) {
  s = (s || "").trim();
  if (!/^(https?:\/\/)?([a-z]{2,3}\.)?linkedin\.com\/in\/[^\s/?#]+/i.test(s)) return null;
  return s.replace(/^(?!https?:\/\/)/i, "https://").replace(/[?#].*$/, "").replace(/\/+$/, "");
}

/* ---------- Hiring history, fetched when an employer is opened ---------- */
const HIST_V = 2;   // bump when the cached history gains fields, so older copies are fetched again
const normTitle = x => (x || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
async function loadHistory(org) {
  if (!org || histLoading.has(org)) return;
  const h = hist.get(org);
  if (h && h.v === HIST_V && (Date.now() - new Date(h.at)) < 7 * 864e5) return;
  histLoading.add(org);
  try {
    const from = isoDay(Date.now() - 730 * 864e5) + "T00:00:00", yearAgo = isoDay(Date.now() - 365 * 864e5), groups = {}, titles = {};
    let total = 0, temp = 0, perm = 0;
    for (let off = 0; off < 300; off += 100) {
      const j = await getJSON(`${HS_API}/search?employer=${org}&historical-from=${from}&limit=100&offset=${off}&sort=pubdate-desc`, 3);
      total = j.total.value;
      for (const x of j.hits) {
        const d = (x.publication_date || "").slice(0, 10), g = x.occupation_group?.concept_id || "";
        (groups[g] || (groups[g] = [])).push(d);
        const dur = x.duration?.label || "";
        if (dur) /tills vidare|until further/i.test(dur) ? perm++ : temp++;
        const k = normTitle(x.headline);
        if (k && d >= yearAgo) (titles[k] || (titles[k] = { t: x.headline.trim(), n: 0 })).n++;
      }
      if (off + 100 >= total) break;
    }
    // How many ads in the past 6 months, counted by the archive itself so large employers aren't cut off at 300
    const recent = total ? (await getJSON(`${HS_API}/search?employer=${org}&historical-from=${isoDay(Date.now() - 182 * 864e5)}T00:00:00&limit=0`, 3)).total.value : 0;
    const reposts = Object.values(titles).filter(x => x.n >= 3).sort((a, b) => b.n - a.n).slice(0, 2);
    hist.set(org, { v: HIST_V, at: new Date().toISOString(), total, recent, temp, perm, reposts, groups });
  } catch (e) { hist.set(org, { at: new Date().toISOString(), failed: true }); }
  histLoading.delete(org);
  store.set("jf-hist", Object.fromEntries([...hist.entries()].slice(-150).filter(([, v]) => !v.failed)));
  rerenderCompany(companies.find(c => c.org === org)?.key);
}
// Patterns in an employer's hiring that are worth asking about, worked out from the cached history alone.
// Each is { kind: "warn" | "good" | "info", text, ask }. Returns null when there is too little to go on.
function hiringSignals(h) {
  if (!h || h.failed || h.v !== HIST_V) return null;
  if (h.total < 4) return [];
  const out = [], recent = h.recent || 0, perHalf = Math.max(0, h.total - recent) / 3, big = recent > 60;
  if (big) out.push({ kind: "info", text: t("sig.big", { n: recent }) });
  else for (const r of h.reposts || []) out.push({ kind: "warn", text: t("sig.repost", { title: r.t, n: r.n }), ask: t("sig.repost.ask") });
  if (perHalf >= 6 && recent <= perHalf * 0.35) out.push({ kind: "warn", text: t("sig.slow", { n: recent, m: Math.round(perHalf) }), ask: t("sig.slow.ask") });
  else if (recent >= 6 && recent >= perHalf * 1.5 && h.total - recent >= 3) out.push({ kind: "good", text: t("sig.grow", { n: recent, m: Math.round(perHalf) }), ask: t("sig.grow.ask") });
  const known = (h.temp || 0) + (h.perm || 0);
  if (known >= 5 && h.temp / known >= 0.6) out.push({ kind: "warn", text: t("sig.temp", { n: h.temp, m: known }), ask: t("sig.temp.ask") });
  else if (known >= 5 && h.perm / known >= 0.8) out.push({ kind: "good", text: t("sig.perm", { n: h.perm, m: known }) });
  return out;
}
function signalsHtml(c) {
  if (!c.org || c.agency) return "";
  const sig = hiringSignals(hist.get(c.org));
  if (!sig) return "";
  const warns = sig.filter(x => x.kind === "warn").length;
  const body = !sig.length && hist.get(c.org).total < 4 ? `<p class="none">${esc(t("sig.few"))}</p>`
    : (warns ? "" : `<p class="sig-ok">${esc(t("sig.none"))}</p>`) + sig.map(x => `<div class="sig ${x.kind}"><p>${esc(x.text)}</p>${x.ask ? `<p class="sig-ask"><b>${esc(t("sig.ask"))}</b> ${esc(x.ask)}</p>` : ""}</div>`).join("");
  return `<section class="card signals" aria-label="${esc(t("sig.head"))}">
      <div class="sec-head"><h3>${esc(t("sig.head"))}</h3>${warns ? `<span class="label">${warns}</span>` : ""}</div>
      ${body}
      <p class="sig-basis">${esc(t("sig.basis"))}</p>
    </section>`;
}
function similarCount(a) {
  const h = a.org && hist.get(a.org);
  if (!h || h.failed || !a.groupId) return null;
  const cutoff = a.pub ? isoDay(new Date(a.pub) - 14 * 864e5) : today();
  return (h.groups[a.groupId] || []).filter(d => d && d <= cutoff).length;
}

/* ---------- Filtering and sorting ---------- */
const FILTERS = ["all", "new", "direct", "hidden"];
function loadPrefs() {
  const p = store.get("jf-prefs", {});
  if (p.sort) $("sort").value = p.sort; if (p.emp) $("emp").value = p.emp;
  for (const k of FILTERS) if (p[k] !== undefined) $("f-" + k).checked = p[k];
}
// "Ads with every keyword" switched on by the app (splitting a phrase, or a search from the Mentor) holds for that set of
// keywords only and is never saved as the person's own choice. A search for other keywords puts back what they chose.
let autoAll = null;
const termsKey = list => list.map(fold).sort().join("|");
function allForThisSearch() { if (!$("f-all").checked) { $("f-all").checked = true; autoAll = termsKey(terms); } }
function savePrefs() { const p = { sort: $("sort").value, emp: $("emp").value }; for (const k of FILTERS) p[k] = k === "all" && autoAll ? !!store.get("jf-prefs", {}).all : $("f-" + k).checked; store.set("jf-prefs", p); }
const isPerm = a => a.duration === "Tills vidare";
function adVisible(a) {
  if ($("f-all").checked && results && (a.keys || a.terms).length < results.params.terms.length) return false;
  if ($("f-new").checked && !a.isNew) return false;
  if ($("f-direct").checked && (a.agency || a.client)) return false;
  const emp = $("emp").value;
  if (emp === "perm" && !isPerm(a)) return false;
  if (emp === "temp" && (!a.duration || isPerm(a))) return false;
  const fld = $("field").value;
  return !fld || a.field === fld;
}
// The filters that are on, by their names on screen
function activeFilters() {
  const on = [];
  if ($("q").value.trim()) on.push(t("filter")); if ($("field").value) on.push(t("field")); if ($("emp").value) on.push(t("employment"));
  for (const k of ["all", "new", "direct"]) if ($("f-" + k).checked) on.push(t("f." + k));
  return on;
}
function clearFilters() {
  $("q").value = ""; $("field").value = ""; $("emp").value = "";
  for (const k of ["all", "new", "direct"]) $("f-" + k).checked = false;
  autoAll = null; savePrefs(); render();
}
$("count").addEventListener("click", e => { if (e.target.closest('[data-act="clear-filters"]')) { clearFilters(); $("q").focus(); } });
function visible() {
  const q = fold($("q").value.trim()), showHidden = $("f-hidden").checked, list = [];
  for (const c of companies) {
    if (!showHidden && hidden.has(c.key)) continue;
    let ads = c.ads.filter(adVisible);
    if (q) {
      const head = fold([c.name, c.org, ...companyContacts(c).map(p => `${p.n} ${p.e || ""}`)].join(" "));
      if (!head.includes(q)) ads = ads.filter(a => fold(`${a.title} ${a.muni} ${a.occ} ${a.workplace}`).includes(q));
    }
    if (ads.length) list.push({ ...c, view: ads });
  }
  const sort = $("sort").value, byName = (a, b) => coName(a).localeCompare(coName(b), "sv");
  if (sort === "name") list.sort(byName);
  else if (sort === "newest") list.sort((a, b) => (b.view[0]?.pub || "").localeCompare(a.view[0]?.pub || "") || byName(a, b));
  else if (sort === "deadline") list.sort((a, b) => (a.closing || "9999").localeCompare(b.closing || "9999") || byName(a, b));
  else list.sort((a, b) => b.view.length - a.view.length || (b.view[0]?.pub || "").localeCompare(a.view[0]?.pub || "") || byName(a, b));
  return list;
}

/* ---------- Rendering ---------- */
const CHEVRON = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function highlight(text, ts) {
  let s = esc(text);
  for (const x of ts) {
    const words = x.trim().split(/\s+/).map(w => escRe(esc(w)));
    s = s.replace(new RegExp("(^|[^\\p{L}\\p{N}])(" + words.join("[\\s\\-/]+") + ")(?=$|[^\\p{L}\\p{N}])", "giu"), "$1<mark>$2</mark>");
  }
  return s;
}
function snippetFor(a, ts) {
  const s = a.snippet || "";
  if (!ts.length) return s.slice(0, 260) + (s.length > 260 ? "…" : "");
  const f = fold(s); let at = -1;
  for (const x of ts) { const m = f.match(kwRe(x)); if (m && (at < 0 || m.index < at)) at = m.index; }
  if (at < 160) return s.slice(0, 260) + (s.length > 260 ? "…" : "");
  const start = s.lastIndexOf(" ", at - 80);
  return "…" + s.slice(start + 1, start + 280) + (s.length > start + 280 ? "…" : "");
}
function kindTag(p) { return `<span class="kind ${["manager", "recruiter", "mine"].includes(p.kind) ? p.kind : ""}">${esc(kindLabel(p.kind))}</span>`; }
function personHtml(c, p) {
  const lines = [];
  if (p.e) lines.push(`<div class="p-line"><a href="mailto:${esc(p.e)}" title="${esc(p.e)}">${esc(p.e)}</a><button class="copy" type="button" data-act="copy" data-copy="${esc(p.e)}">${esc(t("copy"))}</button></div>`);
  if (p.p) lines.push(`<div class="p-line"><a href="${esc(telHref(p.p))}">${esc(p.p)}</a><button class="copy" type="button" data-act="copy" data-copy="${esc(p.p)}">${esc(t("copy"))}</button></div>`);
  const k = contactKey(p);
  if (editingLi.has(c.key + "|" + k)) lines.push(`<form class="liform" data-act="save-li" data-key="${esc(k)}" novalidate>
      <input type="url" name="li" value="${esc(p.liMine ? p.li : "")}" placeholder="${esc(t("li.ph"))}" aria-label="${esc(t("li.aria", { n: p.n }))}">
      <div class="row"><button class="btn sm" type="submit">${esc(t("li.save"))}</button><button class="btn ghost sm" type="button" data-act="cancel-li" data-key="${esc(k)}">${esc(t("cancel"))}</button></div></form>`);
  else if (p.li) lines.push(`<div class="p-line"><a href="${esc(p.li)}" target="_blank" rel="noopener">${esc(t("li.profile"))}</a>${p.liMine ? `<button class="linkbtn" type="button" data-act="edit-li" data-key="${esc(k)}">${esc(t("li.change"))}</button>` : ""}</div>`);
  else if (p.kind !== "inbox" && p.n) lines.push(`<div class="p-line"><a href="${esc(liPersonUrl(c, p))}" target="_blank" rel="noopener">${esc(t("li.find"))}</a><button class="linkbtn" type="button" data-act="edit-li" data-key="${esc(k)}">${esc(t("li.add"))}</button></div>`);
  const sub = [];
  if (p.t && !["k." + p.kind].some(k => I18N[k] && I18N[k].some(x => fold(x) === fold(p.t)))) sub.push(esc(p.t));
  if (p.roles && p.roles.length) sub.push(esc(t("namedon", { roles: p.roles.join(", ") })));
  const remove = p.kind === "mine" ? `<div class="p-line"><button class="linkbtn" type="button" data-act="remove-person" data-idx="${p.idx}">${esc(t("remove"))}</button></div>` : "";
  return `<div class="person"><div class="p-head"><span class="p-name">${esc(p.n)}</span>${kindTag(p)}</div>${sub.length ? `<div class="p-sub">${sub.join(" · ")}</div>` : ""}${lines.join("")}${remove}</div>`;
}
function sideHtml(c) {
  const ppl = companyContacts(c);
  const form = addingFor.has(c.key) ? `
    <form class="addform" data-act="save-person" novalidate>
      <input type="text" name="n" placeholder="${esc(t("f.name"))}" aria-label="${esc(t("f.name"))}" required>
      <input type="text" name="t" placeholder="${esc(t("f.role"))}" aria-label="${esc(t("f.role"))}">
      <input type="email" name="e" placeholder="${esc(t("f.email"))}" aria-label="${esc(t("f.email"))}">
      <input type="tel" name="p" placeholder="${esc(t("f.phone"))}" aria-label="${esc(t("f.phone"))}">
      <input type="url" name="li" placeholder="${esc(t("f.li"))}" aria-label="${esc(t("f.li"))}">
      <div class="row"><button class="btn sm" type="submit">${esc(t("savecontact"))}</button><button class="btn ghost sm" type="button" data-act="cancel-person">${esc(t("cancel"))}</button></div>
    </form>` : `<div><button class="linkbtn" type="button" data-act="add-person">${esc(t("addcontact"))}</button></div>`;
  const h = c.org && hist.get(c.org);
  const facts = [];
  if (c.org) facts.push(`<div>${esc(t("orgnr"))} <span class="mono">${esc(fmtOrg(c.org))}</span></div>`);
  if (webUrl(c.site)) facts.push(`<div><a href="${esc(webUrl(c.site))}" target="_blank" rel="noopener">${esc(c.site.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</a></div>`);
  if (c.org) facts.push(`<div>${histLoading.has(c.org) ? esc(t("hist.loading")) : h && !h.failed ? t("hist.total", { n: +h.total || 0 }) : h && h.failed ? `${esc(t("hist.failed"))} <button class="linkbtn" type="button" data-act="hist-retry">${esc(t("hist.retry"))}</button>` : esc(t("hist.later"))}</div>`);
  if (c.agency) facts.push(`<div>${esc(t("agency.fact"))}</div>`);
  return `<aside class="side">
    <section class="card" aria-label="${esc(t("contacts"))}">
      <div class="sec-head"><h3>${esc(t("contacts"))}</h3><span class="label">${ppl.length || ""}</span></div>
      ${ppl.length ? ppl.map(p => personHtml(c, p)).join("") : `<p class="none">${esc(t("nocontacts"))}</p>`}
      <div class="li-find"><a href="${esc(liCompanyUrl(c))}" target="_blank" rel="noopener">${esc(t("li.company", { name: plainName(coName(c)) }))}</a></div>
      ${form}
    </section>
    <section class="card" aria-label="${esc(t("employer"))}">
      <div class="sec-head"><h3>${esc(t("employer"))}</h3></div>
      <div class="facts">${facts.join("")}</div>
      <div><button class="btn ghost sm" type="button" data-act="hide">${esc(t(hidden.has(c.key) ? "unhide" : "hide"))}</button></div>
    </section>
    ${signalsHtml(c)}
  </aside>`;
}
function deadlineHtml(d, quiet) {
  const n = daysTo(d), txt = esc(t("applyby", { date: fmtDate(d) }));
  return !quiet && n !== null && n <= 3 && n >= 0 ? `<span class="chip soon">${txt}</span>` : `<span>${txt}</span>`;
}
function metaHtml(a) {
  const m = [];
  if (a.isNew) m.push(`<span class="chip new">${esc(t("new"))}</span>`);
  if (a.field) m.push(`<span class="chip cat">${esc(a.field)}</span>`);
  m.push(`<span>${esc(t("posted", { date: fmtDate(a.pub) }))}</span>`);
  if (a.deadline) m.push(deadlineHtml(a.deadline));
  if (a.duration) m.push(`<span>${esc(durLabel(a.duration))}</span>`);
  if (a.hours) m.push(`<span>${esc(hoursLabel(a.hours))}</span>`);
  if (a.muni) m.push(a.addrMuni ? `<span title="${esc(t("addr.else", { m: a.addrMuni }))}">${esc(a.muni)} <small>(${esc(t("addr.else", { m: a.addrMuni }))})</small></span>` : `<span>${esc(a.muni)}</span>`);
  if (a.workplace && normName(a.workplace) !== normName(a.employer)) m.push(`<span>${esc(t("atwp", { name: shortName(a.workplace) }))}</span>`);
  if (a.src === "links") m.push(`<span class="chip src">${esc(t("onsite", { site: a.source || t("othersite") }))}</span>`);
  if (a.agency) m.push(`<span class="chip via">${esc(t("recad"))}</span>`);
  else if (a.client) m.push(`<span class="chip via">${esc(t("forclient"))}</span>`);
  if (a.exp === false) m.push(`<span>${esc(t("noexp"))}</span>`);
  return m.join("");
}
function statusSelect(id, s) {
  return `<select data-role="status" data-ad="${esc(id)}" data-s="${esc(s)}" aria-label="${esc(t("status"))}"><option value="">${esc(t("notracked"))}</option>${STATUSES.map(x => `<option value="${x}"${x === s ? " selected" : ""}>${esc(t(x))}</option>`).join("")}</select>`;
}
const tailorBtn = id => ABOUT.tailor ? `<button class="btn sm tl-btn" type="button" data-tailor="${esc(id)}">${esc(t("tl.open"))}${tailorStore[id] && Object.keys(tailorStore[id].out || {}).length ? ' <span class="tl-dot" aria-hidden="true">●</span>' : ""}</button>` : "";
// One next step for where an application stands: follow up after applying, prepare for an interview, ask for feedback
// after a no. A message to the contact named in the ad is written out, ready to send from the person's own email.
function nextHtml(id, status, sn = {}) {
  if (!["Applied", "Interview", "Rejected", "Offer"].includes(status)) return "";
  const who = followUpContact(sn), first = (who?.n || "").trim().split(/\s+/)[0] || "", role = sn.title || t("role");
  const mail = (subjectKey, bodyKey) => {
    const subject = t(subjectKey, { role }), body = t(bodyKey, { name: first ? " " + first : "", role });
    return who?.e ? `<a class="btn ghost sm" href="mailto:${esc(who.e)}?subject=${esc(encodeURIComponent(subject))}&amp;body=${esc(encodeURIComponent(body))}">${esc(t("next.mail", { name: who.n }))}</a>`
      : `<button class="btn ghost sm" type="button" data-act="copy" data-copy="${esc(body)}">${esc(t("next.copy"))}</button>`;
  };
  const step = status === "Applied" ? [t("next.applied"), mail("wb.subject", "next.applied.body")]
    : status === "Interview" ? [t("next.interview"), ABOUT.tailor ? `<button class="btn ghost sm" type="button" data-tailor="${esc(id)}" data-task="interview">${esc(t("next.prep"))}</button>` : ""]
    : status === "Rejected" ? [t("next.rejected"), mail("next.fb.subject", "next.rejected.body")]
    : [t("next.offer"), ""];
  return `<div class="next-step"><p><b>${esc(t("next.label"))}</b> ${esc(step[0])}</p>${step[1] ? `<div class="row">${step[1]}</div>` : ""}</div>`;
}
function noteHtml(id, title, note) {
  return `<textarea data-role="note" data-ad="${esc(id)}" aria-label="${esc(t("note.aria", { title }))}" placeholder="${esc(t("note.ph"))}">${esc(note || "")}</textarea><span class="saved" data-saved="${esc(id)}"></span>`;
}
function roleHtml(c, a) {
  const ts = results ? allWords(results.params) : [];
  const matches = a.terms.map(x => `<span class="chip kw">${esc(x)}</span>`).concat(a.loose.map(x => `<span class="chip loose" title="${esc(t("loose.title"))}">${esc(x)}?</span>`));
  const n = similarCount(a);
  const histLine = a.src === "links" || n === null ? "" : `<div class="hist">${esc(n > 0 ? tn(n, "hist.n1", "hist.nN") : t("hist.first"))}</div>`;
  const app = apps[a.id] || {};
  const applyHref = linkHref(a.apply || (a.applyEmail ? `mailto:${a.applyEmail}` : ""));
  const contacts = (a.contacts || []).filter(p => p.kind !== "inbox");
  const ln = links[c.key] || {};
  return `<article class="role" data-ad="${esc(a.id)}">
    <div class="role-head"><a class="role-title" href="${esc(webUrl(a.url) || adUrl(a.id))}" target="_blank" rel="noopener">${esc(a.title)}<span class="ext" aria-hidden="true">↗</span></a></div>
    <div class="role-meta">${metaHtml(a)}</div>
    ${matches.length ? `<div class="matches">${esc(t("matches"))} ${matches.join("")}</div>` : ""}
    ${a.snippet ? `<p class="snippet">${highlight(snippetFor(a, ts), a.terms)}</p>` : ""}
    ${translationHtml(a.id)}
    ${histLine}
    <div class="track">
      <div class="row">${statusSelect(a.id, app.status || "")}
        ${applyHref ? `<a class="btn ghost sm" href="${esc(applyHref)}" target="_blank" rel="noopener">${esc(t("howapply"))}</a>` : ""}
        <a class="btn ghost sm" href="${esc(webUrl(a.url) || adUrl(a.id))}" target="_blank" rel="noopener">${esc(t("readad"))}</a>${translateBtn(a.id)}${tailorBtn(a.id)}</div>
      ${app.status || app.note ? noteHtml(a.id, a.title, app.note) : ""}${app.status ? nextHtml(a.id, app.status, app.snap || snapOf(a)) : ""}
      ${bkPromptHtml(a.id)}
    </div>
    ${contacts.length ? `<div class="role-contact">${esc(t("contactin"))} ${contacts.map(p => { const li = p.li || ln[contactKey(p)]; const role = p.t ? `, ${esc(p.t.toLowerCase())}` : p.kind === "recruiter" ? `, ${esc(t("recruiter.lc"))}` : ""; return `${li ? `<a href="${esc(li)}" target="_blank" rel="noopener"><b>${esc(p.n)}</b></a>` : `<b>${esc(p.n)}</b>`}${role}`; }).join("; ")}</div>` : ""}
  </article>`;
}
function companyHtml(c) {
  const isOpen = openIds.has(c.key), id = esc(c.key);
  const tracked = c.ads.filter(a => apps[a.id] && ACTIVE.has(apps[a.id].status)).length;
  const chips = [];
  if (c.isNew) chips.push(`<span class="chip new">${esc(t("newemp"))}</span>`);
  if (tracked) chips.push(`<span class="chip applied">${esc(t("tracking", { n: tracked }))}</span>`);
  if (c.agency) chips.push(`<span class="chip via">${esc(t("staffing"))}</span>`);
  if (hidden.has(c.key)) chips.push(`<span class="chip cat">${esc(t("hiddenchip"))}</span>`);
  const quick = [`<span><b>${esc(tn(c.view.length, "co.roles1", "co.rolesN"))}</b></span>`];
  if (c.munis.length) quick.push(`<span>${esc(c.munis.slice(0, 3).join(", "))}${c.munis.length > 3 ? ` +${c.munis.length - 3}` : ""}</span>`);
  quick.push(`<span>${esc(t("co.newest", { date: fmtDate(c.view[0]?.pub) }))}</span>`);
  if (c.closing) quick.push(`<span>${esc(t("co.closing", { date: fmtDate(c.closing) }))}</span>`);
  const preview = c.view.slice(0, 3).map(a => `<em>${esc(a.title)}</em>`).join(" · ") + (c.view.length > 3 ? ` · ${esc(t("co.more", { n: c.view.length - 3 }))}` : "");
  return `<article class="co${hidden.has(c.key) ? " hidden-co" : ""}" data-id="${id}">
    <div class="co-row">
      <button class="exp" type="button" data-act="toggle" aria-expanded="${isOpen}" aria-controls="pn-${id}" aria-label="${esc(t("showroles", { name: coName(c) }))}">${CHEVRON}</button>
      <div class="co-main" data-act="toggle">
        <h2>${webUrl(c.logo) ? `<img class="logo" src="${esc(webUrl(c.logo))}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ""}<span>${esc(coName(c))}</span>${chips.join("")}</h2>
        <div class="quick">${quick.join("")}</div>
        <div class="roles-preview">${preview}</div>
      </div>
    </div>
    <div class="panel" id="pn-${id}" ${isOpen ? "" : "hidden"}>${isOpen ? `<div class="roles">${c.view.map(a => roleHtml(c, a)).join("")}</div>${sideHtml(c)}` : ""}</div>
  </article>`;
}
function renderStats() {
  const has = !!results;
  $("stats").hidden = !has;
  const tracked = Object.values(apps).filter(x => ACTIVE.has(x.status)).length;
  $("n-app").textContent = Object.keys(apps).filter(k => apps[k].status).length || "";
  if (!has) { $("last-search").textContent = ""; return; }
  const vis = visible(), roles = vis.reduce((n, c) => n + c.view.length, 0);
  $("s-co").textContent = vis.length; $("s-op").textContent = roles;
  $("s-new").textContent = results.rerun ? results.ads.filter(a => a.isNew).length : "–";
  $("s-app").textContent = tracked;
  $("n-res").textContent = vis.length || "";
  const at = new Date(results.at);
  $("last-search").textContent = t("last", { date: fmtDate(localDay(at)), time: at.toLocaleTimeString(lang === "sv" ? "sv-SE" : [], { hour: "2-digit", minute: "2-digit" }) });
  return vis;
}
function fillFields() {
  const cur = $("field").value, fields = [...new Set((results?.ads || []).map(a => a.field).filter(Boolean))].sort((a, b) => a.localeCompare(b, "sv"));
  $("field").innerHTML = `<option value="">${esc(t("allfields"))}</option>` + fields.map(f => `<option${f === cur ? " selected" : ""}>${esc(f)}</option>`).join("");
}
function render() {
  companies = results ? buildCompanies(results.ads) : [];
  fillFields();
  const vis = renderStats() || [];
  if (!results) {
    $("list").innerHTML = searchFail ? `<div class="empty err-panel"><strong>${esc(t("err.title"))}</strong><p>${esc(searchFail.text)}</p>
      <div class="row"><button class="btn sm" type="button" data-act="retry">${esc(t("err.retry"))}</button>${fbLink("bug", t("err.still"), t("fb.err", { m: searchFail.text }))}</div></div>`
      : `<div class="empty"><strong>${esc(t("empty.title"))}</strong>${esc(t("empty.text"))}${ABOUT.tailor ? `
      <div class="empty-mentor"><span>${esc(t("empty.mentor"))}</span><button class="btn ghost sm" type="button" data-act="goto-mentor">${esc(t("empty.mentor.go"))}</button></div>` : ""}</div>`;
    $("count").textContent = ""; renderNoteBar();
  } else {
    const ev = $("events"); if (ev && ev.parentElement === $("list")) $("list").before(ev);   // kept out of the way of the redraw
    $("list").innerHTML = vis.length ? vis.map(companyHtml).join("") : `<div class="empty"><strong>${esc(t("nomatch.title"))}</strong>${esc(t("nomatch.text"))}</div>`;
    const cards = $("list").querySelectorAll(":scope > article.co"); if (ev && cards.length) cards[Math.min(2, cards.length - 1)].after(ev);
    const total = companies.filter(c => $("f-hidden").checked || !hidden.has(c.key)).length;
    const roles = vis.reduce((n, c) => n + c.view.length, 0), allRoles = results.ads.length, on = activeFilters();
    $("count").innerHTML = esc(vis.length === total ? tn(vis.length, "count.all", "count.allN") : t("count.some", { v: vis.length, n: total }))
      + (on.length && (vis.length < total || roles < allRoles) ? ` · ${esc(t("count.hidden", { n: allRoles - roles, f: joinList(on) }))} <button class="linkbtn" type="button" data-act="clear-filters">${esc(t("count.clear"))}</button>` : "");
    renderNoteBar();
  }
  $("expand-all").textContent = t(vis.length && vis.every(c => openIds.has(c.key)) ? "collapse" : "expand");
  renderApps();
  renderEvents();
  for (const c of vis) if (openIds.has(c.key) && c.org && (!hist.has(c.org) || (!hist.get(c.org).failed && hist.get(c.org).v !== HIST_V))) loadHistory(c.org);
}
// The bar above the results: what was searched and when it was last checked. When results are a day old it suggests searching
// again, and when the latest search didn't reach the job ad services it says so and keeps the earlier results with a way to try again.
const STALE_AFTER = 24 * 36e5;
function renderNoteBar() {
  const bar = $("note-bar");
  if (!results) { bar.innerHTML = ""; return; }
  const p = results.params, g = results.geo, ago = agoText(results.at), old = Date.now() - new Date(results.at) > STALE_AFTER;
  const what = t("note", { terms: p.terms.length ? p.terms.map(x => termText(p, x)).join(", ") : t("note.all"), place: placeLabel(g),
    radius: hasRadius(g, p) ? ` + ${p.radius} km` : "", ex: p.excludes.length ? t("note.ex", { ex: p.excludes.join(", ") }) : "" });
  const parts = [`<p class="nb-line">${esc(what)} <span class="nb-ago">${esc(t("checked", { ago }))}</span>${searchFail || old ? "" : ` <button class="linkbtn" type="button" data-act="refresh">${esc(t("refresh"))}</button>`}</p>`];
  if (searchFail) parts.push(`<div class="nb-warn"><p>${esc(t("err.kept", { ago }))} ${esc(searchFail.text)}</p>
    <div class="row"><button class="btn sm" type="button" data-act="retry">${esc(t("err.retry"))}</button>${fbLink("bug", t("err.still"), t("fb.err", { m: searchFail.text }))}</div></div>`);
  else if (old) parts.push(`<div class="nb-warn"><p>${esc(t("stale", { ago }))}</p><div class="row"><button class="btn sm" type="button" data-act="refresh">${esc(t("refresh"))}</button></div></div>`);
  if (!searchFail && p.links && results.linksOk === false) parts.push(`<p class="nb-info">${esc(t("links.failbar"))} <button class="linkbtn" type="button" data-act="refresh">${esc(t("err.retry"))}</button></p>`);
  bar.innerHTML = parts.join("");
}
// Try again runs the search that failed; Search again runs the search the results came from, whatever is in the form now
async function retrySearch(act) {
  const p = act === "retry" && searchFail ? searchFail.params : results?.params;
  if (p) fillForm(p);
  await runSearch();
  if (document.activeElement === document.body || !document.activeElement) ($("note-bar").querySelector("button") || $("go")).focus();
}
$("note-bar").addEventListener("click", e => { const b = e.target.closest("button[data-act]"); if (b && ["retry", "refresh"].includes(b.dataset.act)) retrySearch(b.dataset.act); });
// Keeps "Last checked" current while the page is open, without redrawing under someone using the bar
setInterval(() => { const s = $("note-bar").querySelector(".nb-ago"); if (s && results) s.textContent = t("checked", { ago: agoText(results.at) }); }, 60000);

// Redraws one employer. Keeps whatever the person was typing or had focused, since history can arrive mid-typing.
function rerenderCompany(key, focusSel) {
  if (!key) return;
  const find = () => [...document.querySelectorAll("article.co")].find(a => a.dataset.id === key);
  const art = find(), c = visible().find(x => x.key === key);
  if (!art || !c) return;
  let keep = null;
  const act = document.activeElement;
  if (!focusSel && act && art.contains(act) && act !== art) {
    if (act.dataset.role === "note") flushNote(act);
    const sel = act.id ? `#${CSS.escape(act.id)}` : act.dataset.role ? `[data-role="${act.dataset.role}"][data-ad="${CSS.escape(act.dataset.ad)}"]`
      : act.dataset.act ? `[data-act="${act.dataset.act}"]${act.dataset.key ? `[data-key="${CSS.escape(act.dataset.key)}"]` : ""}` : act.name ? `[name="${CSS.escape(act.name)}"]` : null;
    if (sel) keep = { sel, value: "value" in act && act.tagName !== "SELECT" ? act.value : null, start: act.selectionStart, end: act.selectionEnd };
  }
  art.outerHTML = companyHtml(c);
  const now = find();
  if (focusSel) { const el = now?.querySelector(focusSel); if (el) el.focus(); }
  else if (keep) {
    const el = now?.querySelector(keep.sel);
    if (el) { if (keep.value !== null && el.value !== keep.value) el.value = keep.value; el.focus(); try { if (keep.start != null) el.setSelectionRange(keep.start, keep.end); } catch {} }
  }
}
function setOpen(key, open) {
  if (open) openIds.add(key); else openIds.delete(key);
  store.set("jf-open", [...openIds]);
  rerenderCompany(key, "button.exp");
  const c = companies.find(x => x.key === key);
  if (open && c && c.org) loadHistory(c.org);
}

/* ---------- Applications tab and backup ---------- */
function snapOf(a) {
  const c = companies.find(x => x.ads.includes(a));
  return { title: a.title, company: c ? coName(c) : shortName(a.employer), companyKey: c ? c.key : companyKey(a), url: a.url || adUrl(a.id), apply: a.apply || (a.applyEmail ? `mailto:${a.applyEmail}` : ""),
    deadline: a.deadline, muni: a.muni, pub: a.pub, field: a.field || "", fieldId: a.fieldId || "", contacts: (a.contacts || []).filter(p => p.kind !== "inbox").slice(0, 3) };
}
function backupHtml() {
  const at = store.get("jf-backup-at", null);
  const msg = backupMsg ? `<p class="${backupMsg.ok ? "ok" : "err"}" role="status">${esc(backupMsg.text)}</p>` : "";
  // Changes since the copy: roles saved or updated after it was downloaded (copies from before the exact time was kept go by the day)
  const atTime = store.get("jf-backup-time", null);
  const changed = Object.values(apps).filter(x => x.status && (!at || (atTime ? (x.updatedAt || "") > atTime : localDay(new Date(x.updatedAt || 0)) > at))).length;
  const warn = changed > 0 && (!at || -daysTo(at) >= 14);
  return `<section class="backup${warn ? " warn" : ""}" id="backup" aria-labelledby="bk-title">
    <h3 id="bk-title">${esc(t("bk.title"))}</h3>
    <p>${esc(t("bk.text"))}</p>
    <div class="row"><button class="btn sm" type="button" id="bk-down">${esc(t("bk.download"))}</button>
      <button class="btn ghost sm" type="button" id="bk-up">${esc(t("bk.restore"))}</button>
      <input type="file" id="bk-file" accept=".json,application/json" hidden></div>
    <p>${esc(at ? t("bk.last", { date: fmtDate(at) }) : t("bk.never"))}${at && changed ? " " + esc(tn(changed, "bk.since1", "bk.sinceN")) : ""}</p>${msg}
  </section>`;
}
// How the applications are going: how many were sent, and how many have reached an interview or an offer. Plain counts of
// the person's own statuses, worked out here; no comparison with anyone else.
function funnelHtml(entries) {
  const n = s => entries.filter(([, x]) => x.status === s).length;
  const sent = entries.filter(([, x]) => SENT.has(x.status)).length, talks = n("Interview") + n("Offer");
  if (!sent) return "";
  const tile = (v, k) => `<div class="stat"><b>${v}</b><span>${esc(t(k))}</span></div>`;
  return `<section class="funnel" aria-labelledby="funnel-h"><h3 id="funnel-h">${esc(t("fn.title"))}</h3>
    <div class="stats">${tile(sent, "fn.sent")}${tile(talks, "fn.talks")}${tile(n("Offer"), "fn.offers")}${tile(n("Rejected"), "fn.no")}${tile(n("Applied"), "fn.waiting")}</div>
    <p class="tl-hint">${esc(t(talks ? "fn.line" : "fn.line0", { talks, sent }))}</p></section>`;
}
/* ---------- Export of sent applications, with dates ---------- */
// For the activity report to Arbetsförmedlingen and the person's own records. One row per application with a sent status
// (Applied, Interview, Offer, Rejected), oldest first, by the day it was first marked as applied. An application marked
// before appliedAt was saved has no exact day: it falls back to the day its status last changed and the row says so.
let axFrom = "", axTo = "";
function sentDay(x) { return x.appliedAt ? localDay(new Date(x.appliedAt)) : x.updatedAt ? localDay(new Date(x.updatedAt)) : ""; }
function sentApps() {
  return Object.entries(apps).filter(([, x]) => SENT.has(x.status))
    .map(([id, x]) => ({ id, x, day: sentDay(x), approx: !x.appliedAt }))
    .filter(r => (!axFrom || r.day >= axFrom) && (!axTo || r.day <= axTo))
    .sort((a, b) => a.day.localeCompare(b.day) || (a.x.snap?.company || "").localeCompare(b.x.snap?.company || "", "sv"));
}
function appRows() {
  const rows = [t("ax.cols")];
  for (const { id, x, day, approx } of sentApps()) {
    const sn = x.snap || {};
    rows.push([day, sn.company || "", sn.title || "", sn.muni || "", sn.url || adUrl(id), (sn.apply || "").replace(/^mailto:/, ""), sn.deadline || "",
      t(x.status), x.followedUp || "", (x.note || "").replace(/\s*\n\s*/g, " "), approx ? t("ax.approx.cell") : ""]);
  }
  return rows;
}
function monthRange(back) {
  const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - back);
  const first = localDay(d); d.setMonth(d.getMonth() + 1); d.setDate(0);
  return [first, back ? localDay(d) : today()];
}
function exportAppsHtml() {
  if (!Object.values(apps).some(x => SENT.has(x.status))) return "";
  const list = sentApps(), n = list.length, approx = list.filter(r => r.approx).length;
  return `<section class="app-export" aria-labelledby="ax-h"><h3 id="ax-h">${esc(t("ax.title"))}</h3>
    <p class="tl-hint">${esc(t("ax.text"))}</p>
    <div class="row ax-range">
      <label>${esc(t("ax.from"))} <input type="date" data-ax="from" value="${esc(axFrom)}"></label>
      <label>${esc(t("ax.to"))} <input type="date" data-ax="to" value="${esc(axTo)}"></label>
      <button class="btn ghost sm" type="button" data-ax="month">${esc(t("ax.month"))}</button>
      <button class="btn ghost sm" type="button" data-ax="last">${esc(t("ax.last"))}</button>
      <button class="btn ghost sm" type="button" data-ax="all">${esc(t("ax.all"))}</button>
    </div>
    <p class="ax-count" role="status">${esc(t(n === 0 ? "ax.count0" : n === 1 ? "ax.count1" : "ax.countN", { n }))}${approx ? " " + esc(t("ax.approx", { n: approx })) : ""}</p>
    <div class="row"><button class="btn sm" type="button" data-ax="xlsx"${n ? "" : " disabled"}>${esc(t("export.xlsx"))}</button>
      <button class="btn ghost sm" type="button" data-ax="csv"${n ? "" : " disabled"}>${esc(t("export"))}</button></div></section>`;
}
function axName(ext) { return `job-finder-${lang === "sv" ? "ansokningar" : "applications"}${axFrom || axTo ? `-${axFrom || "start"}-${axTo || today()}` : `-${today()}`}.${ext}`; }
$("apps").addEventListener("click", e => {
  const b = e.target.closest("button[data-ax]"); if (!b) return;
  const k = b.dataset.ax;
  if (k === "month" || k === "last") [axFrom, axTo] = monthRange(k === "last" ? 1 : 0);
  else if (k === "all") axFrom = axTo = "";
  else if (k === "csv") return downloadBlob("\ufeff" + appRows().map(r => r.map(csvCell).join(",")).join("\r\n"), axName("csv"), "text/csv;charset=utf-8");
  else if (k === "xlsx") {
    const url = URL.createObjectURL(xlsxBlob(appRows(), lang === "sv" ? "Ansökningar" : "Applications")), link = document.createElement("a");
    link.href = url; link.download = axName("xlsx"); document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
    return;
  }
  renderApps(); $("apps").querySelector(`button[data-ax="${k}"]`)?.focus();
});
$("apps").addEventListener("change", e => {
  const el = e.target; if (!el.dataset?.ax) return;
  if (el.dataset.ax === "from") axFrom = el.value; else axTo = el.value;
  renderApps(); $("apps").querySelector(`input[data-ax="${el.dataset.ax}"]`)?.focus();
});
function renderApps() {
  const entries = Object.entries(apps).filter(([, x]) => x.status);
  const order = ["Interview", "Offer", "Applied", "Saved", "Rejected", "Not interested"];
  const groups = entries.length ? order.map(s => {
    const list = entries.filter(([, x]) => x.status === s).sort((a, b) => (a[1].snap?.deadline || "9999").localeCompare(b[1].snap?.deadline || "9999"));
    if (!list.length) return "";
    return `<div class="app-group"><h3>${esc(t(s))} · ${list.length}</h3><div class="app-list">${list.map(([id, x]) => {
      const sn = x.snap || {}, live = results?.ads.some(a => a.id === id);
      return `<div class="app" data-ad="${esc(id)}">
        <div class="role-head"><a class="role-title" href="${esc(webUrl(sn.url) || adUrl(id))}" target="_blank" rel="noopener">${esc(sn.title || t("role"))}<span class="ext" aria-hidden="true">↗</span></a></div>
        <div class="role-meta"><b>${esc(sn.company || "")}</b>${sn.muni ? `<span>${esc(sn.muni)}</span>` : ""}${sn.deadline ? deadlineHtml(sn.deadline, ["Rejected", "Not interested"].includes(s)) : ""}${x.appliedAt && SENT.has(s) ? `<span>${esc(t("app.applied", { date: fmtDate(localDay(new Date(x.appliedAt))) }))}</span>` : ""}${x.followedUp && SENT.has(s) ? `<span>${esc(t("app.followed", { date: fmtDate(x.followedUp) }))}</span>` : ""}<span>${esc(t("updated", { date: fmtDate(localDay(new Date(x.updatedAt || Date.now()))) }))}</span>${live ? "" : `<span>${esc(t("notlive"))}</span>`}</div>
        ${(sn.contacts || []).length ? `<div class="role-contact">${esc(t("contact"))} ${sn.contacts.map(p => `<b>${esc(p.n)}</b>${p.e ? ` <a href="mailto:${esc(p.e)}">${esc(p.e)}</a>` : ""}`).join("; ")}</div>` : ""}
        <div class="track"><div class="row">${statusSelect(id, s)}${linkHref(sn.apply) ? `<a class="btn ghost sm" href="${esc(linkHref(sn.apply))}" target="_blank" rel="noopener">${esc(t("howapply"))}</a>` : ""}${tailorBtn(id)}</div>
          ${noteHtml(id, sn.title || t("role"), x.note)}${nextHtml(id, s, sn)}${bkPromptHtml(id)}</div>
      </div>`; }).join("")}</div></div>`;
  }).join("") : `<div class="empty"><strong>${esc(t("apps.empty.title"))}</strong>${esc(t("apps.empty.text"))}</div>`;
  $("apps").innerHTML = backupHtml() + funnelHtml(entries) + exportAppsHtml() + groups;
}
// Moving to Applied from Saved, Not interested or no status starts a new application, so its date and any follow-up are reset.
// Moving back to Applied from Interview, Offer or Rejected keeps the original date.
const SENT = new Set(["Applied", "Interview", "Offer", "Rejected"]);
function setStatus(id, status) {
  const prev = apps[id] || {}, a = results?.ads.find(x => x.id === id), now = new Date().toISOString();
  const fresh = status === "Applied" && !SENT.has(prev.status || "");
  if (!status && !prev.note) delete apps[id];
  else apps[id] = { ...prev, status, updatedAt: now, snap: a ? snapOf(a) : prev.snap, ...(fresh ? { appliedAt: now, followedUp: undefined, nudgeAfter: undefined } : {}) };
  store.set("jf-apps", apps);
  if (status && !bkFirst && !store.get("jf-backup-at", null) && !store.get("jf-bk-first", null)) bkFirst = { id, done: false };
}
// The one-time reminder to keep a copy, after the first saved job. Shown once: downloading or Not now puts it away for good.
function bkPromptHtml(id) {
  if (!bkFirst || bkFirst.id !== id) return "";
  if (bkFirst.done) return `<p class="bk-prompt bk-ok" role="status" tabindex="-1">${esc(t("bk.done"))}</p>`;
  const n = Object.values(apps).filter(x => x.status).length;
  return `<div class="bk-prompt" role="status"><p>${esc(t(n > 1 ? "bk.first.n" : "bk.first"))}</p>
    <div class="row"><button class="btn sm" type="button" data-bk="down">${esc(t("bk.copy"))}</button><button class="btn ghost sm" type="button" data-bk="later">${esc(t("bk.notnow"))}</button></div></div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-bk]"); if (!b || !bkFirst) return;
  const id = bkFirst.id, inApps = !!b.closest("#apps");
  store.set("jf-bk-first", today());
  if (b.dataset.bk === "down") { bkFirst.done = true; downloadBackup(); } else bkFirst = null;
  const art = document.querySelector(`#list article.role[data-ad="${CSS.escape(id)}"]`)?.closest("article.co");
  if (art) rerenderCompany(art.dataset.id);
  renderApps();
  const where = inApps ? $("apps") : art ? document.querySelector(`#list article.role[data-ad="${CSS.escape(id)}"]`) : null;
  (where?.querySelector(`.bk-ok`) || where?.querySelector(`select[data-ad="${CSS.escape(id)}"]`))?.focus();
});
function downloadBlob(text, name, type) {
  const url = URL.createObjectURL(new Blob([text], { type })), link = document.createElement("a");
  link.href = url; link.download = name; document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function downloadBackup() {
  const data = { apps, hidden: [...hidden], people, links, search: store.get("jf-search", null), seen: store.get("jf-seen", {}), prefs: store.get("jf-prefs", {}), lang, cv: store.get("jf-cv", ""), tailor: tailorStore,
    mentor: store.get("jf-mentor", null), mentorAnswers: mtAns };
  downloadBlob(JSON.stringify({ app: "job-finder", version: 1, exported: new Date().toISOString(), data }, null, 1), `job-finder-backup-${today()}.json`, "application/json");
  store.set("jf-backup-at", today()); store.set("jf-backup-time", new Date().toISOString()); backupMsg = null; renderApps();
}
// A backup is read in full and checked before anything changes, so a broken or crafted file either restores what is
// real in it or changes nothing. Keys that could change how objects behave (__proto__, constructor, prototype) are
// dropped while parsing, every field is rebuilt from the known ones with their types and lengths, and links keep only
// http, https and real email addresses. Anything already saved here wins, as before.
const BACKUP_VERSION = 1, MAX_BACKUP_BYTES = 20 * 1024 * 1024, BAD_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const str = (v, max) => typeof v === "string" ? v.slice(0, max) : typeof v === "number" ? String(v).slice(0, max) : "";
const isDay = v => typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v) ? v.slice(0, 30) : undefined;
function cleanSnap(x) {
  if (!x || typeof x !== "object" || Array.isArray(x)) return undefined;
  const contacts = (Array.isArray(x.contacts) ? x.contacts : []).filter(c => c && typeof c === "object" && !Array.isArray(c)).slice(0, 3)
    .map(c => ({ n: str(c.n, 200), t: str(c.t, 200), kind: str(c.kind, 30), e: emailOk(c.e), p: str(c.p, 40) }));
  return { title: str(x.title, 300), company: str(x.company, 200), companyKey: str(x.companyKey, 200), url: webUrl(x.url), apply: linkHref(x.apply),
    deadline: isDay(x.deadline) || "", muni: str(x.muni, 100), pub: isDay(x.pub) || "", field: str(x.field, 100), fieldId: str(x.fieldId, 40), contacts };
}
function readBackup(text) {
  let b;
  try { b = JSON.parse(text, (k, v) => BAD_KEYS.has(k) ? undefined : v); } catch { return { error: "bk.notours" }; }
  const isObj = v => v && typeof v === "object" && !Array.isArray(v);
  if (!isObj(b) || b.app !== "job-finder" || !isObj(b.data)) return { error: "bk.notours" };
  if (b.version !== undefined && !(Number.isInteger(b.version) && b.version >= 1)) return { error: "bk.notours" };
  if ((b.version || 1) > BACKUP_VERSION) return { error: "bk.newer" };
  const d = b.data, ch = { apps: {}, hidden: [], people: {}, links: {}, tailor: {}, writes: [], mentor: null, mtAns: null }, n = { apps: 0, people: 0, hidden: 0 };
  if (isObj(d.apps)) for (const [id, x] of Object.entries(d.apps)) {
    if (!isObj(x) || (x.status && !STATUSES.includes(x.status)) || id.length > 100) continue;
    const cur = apps[id];
    if (!cur || str(x.updatedAt, 40) > (cur.updatedAt || "")) { ch.apps[id] = { status: x.status || "", note: str(x.note, 5000), updatedAt: str(x.updatedAt, 40), snap: cleanSnap(x.snap),
      appliedAt: isDay(x.appliedAt), followedUp: isDay(x.followedUp), nudgeAfter: isDay(x.nudgeAfter) }; n.apps++; }
  }
  if (Array.isArray(d.hidden)) for (const k of d.hidden) if (typeof k === "string" && k.length <= 200 && !hidden.has(k) && !ch.hidden.includes(k)) { ch.hidden.push(k); n.hidden++; }
  if (isObj(d.people)) for (const [k, list] of Object.entries(d.people)) {
    if (!Array.isArray(list) || k.length > 200) continue;
    const cur = [...(people[k] || [])], keys = new Set(cur.map(contactKey)); let added = 0;
    for (const p of list) if (isObj(p) && p.n && !keys.has(contactKey(p))) {
      cur.push({ n: str(p.n, 200), t: str(p.t, 200), e: str(p.e, 200), p: str(p.p, 40), ...(normLi(p.li) ? { li: normLi(p.li) } : {}), added: isDay(p.added) || today() });
      keys.add(contactKey(p)); n.people++; added++;
    }
    if (added) ch.people[k] = cur;
  }
  if (isObj(d.links)) for (const [k, m] of Object.entries(d.links)) if (isObj(m) && k.length <= 200) {
    const merged = { ...m, ...(links[k] || {}) };
    ch.links[k] = Object.fromEntries(Object.entries(merged).filter(([, u]) => normLi(u)).map(([ck, u]) => [ck, normLi(u)]));
  }
  if (isObj(d.seen)) ch.writes.push(["jf-seen", { ...d.seen, ...store.get("jf-seen", {}) }]);
  if (isObj(d.search) && !store.get("jf-search", null)) ch.search = d.search;
  if (typeof d.cv === "string" && d.cv.trim() && !store.get("jf-cv", "").trim()) ch.writes.push(["jf-cv", d.cv.slice(0, 100000)]);
  if (isObj(d.tailor)) for (const [id, x] of Object.entries(d.tailor)) if (isObj(x) && !tailorStore[id]) ch.tailor[id] = { ad: typeof x.ad === "string" ? x.ad : undefined, extra: str(x.extra, 2000), ...(x.facts ? { facts: str(x.facts, 3000) } : {}), lang: x.lang === "en" ? "en" : x.lang === "sv" ? "sv" : undefined, lastTask: TASKS.includes(x.lastTask) ? x.lastTask : undefined, out: isObj(x.out) ? Object.fromEntries(Object.entries(x.out).filter(([k, o]) => TASKS.includes(k) && isObj(o) && typeof o.text === "string")) : {} };
  if (validMentor(d.mentor) && !mentor) ch.mentor = { at: str(d.mentor.at, 40), lang: d.mentor.lang === "en" ? "en" : "sv", cvHash: str(d.mentor.cvHash, 100), data: d.mentor.data, counts: null };
  if (isObj(d.mentorAnswers) && !store.get("jf-mentor-ans", null)) { ch.mtAns = { ...mtAns }; for (const [k, opts] of MT_Q) if (opts.includes(d.mentorAnswers[k])) ch.mtAns[k] = d.mentorAnswers[k]; }
  return { ch, n };
}
function restoreBackup(file) {
  const done = (ok, text) => { backupMsg = { ok, text }; renderApps(); };
  if (file.size > MAX_BACKUP_BYTES) return done(false, t("bk.toobig"));
  const reader = new FileReader();
  reader.onerror = () => done(false, t("bk.unreadable"));
  reader.onload = () => {
    let r;
    try { r = readBackup(reader.result); } catch (err) { console.warn("Backup not read", err); r = { error: "bk.notours" }; }
    if (r.error) return done(false, t(r.error));
    // Everything was read and checked: now it changes, all in one go
    const { ch, n } = r;
    Object.assign(apps, ch.apps); for (const k of ch.hidden) hidden.add(k); Object.assign(people, ch.people); Object.assign(links, ch.links);
    for (const [k, v] of ch.writes) store.set(k, v);
    if (ch.search) { store.set("jf-search", ch.search); fillForm(ch.search); }
    if (Object.keys(ch.tailor).length) { Object.assign(tailorStore, ch.tailor); saveTailor(); }
    if (ch.mentor) { mentor = ch.mentor; store.set("jf-mentor", mentor); }
    if (ch.mtAns) { Object.assign(mtAns, ch.mtAns); store.set("jf-mentor-ans", mtAns); }
    const ok = [store.set("jf-apps", apps), store.set("jf-hidden", [...hidden]), store.set("jf-people", people), store.set("jf-links", links)].every(Boolean);
    store.set("jf-bk-first", today()); bkFirst = null;   // someone restoring a copy doesn't need the reminder to make one
    backupMsg = { ok, text: ok ? t("bk.ok", { apps: tn(n.apps, "bk.apps1", "bk.appsN"), contacts: tn(n.people, "bk.ppl1", "bk.pplN"), hidden: tn(n.hidden, "bk.hid1", "bk.hidN") }) : t("bk.nostore") };
    render(); renderMentor();
  };
  reader.readAsText(file);
}
$("apps").addEventListener("click", e => {
  if (e.target.id === "bk-down") downloadBackup();
  else if (e.target.id === "bk-up") $("bk-file").click();
  else { const b = e.target.closest('[data-act="copy"]'); if (b) copyText(b.dataset.copy, b); }
});
$("apps").addEventListener("change", e => { if (e.target.id === "bk-file" && e.target.files[0]) { restoreBackup(e.target.files[0]); e.target.value = ""; } });

/* ---------- Events ---------- */
async function copyText(text, btn) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch {
    const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); try { ok = document.execCommand("copy"); } catch {} ta.remove();
  }
  if (btn) { const x = btn.textContent; btn.textContent = t(ok ? "copied" : "copyfail"); btn.classList.toggle("done", ok); setTimeout(() => { btn.textContent = x; btn.classList.remove("done"); }, 1400); }
  return ok;
}
$("list").addEventListener("click", e => {
  const el = e.target.closest("[data-act]"); if (!el || e.target.closest("a")) return;
  const art = el.closest("article.co"), key = art?.dataset.id, act = el.dataset.act;
  if (act === "goto-mentor") { selectTab("mentor"); window.scrollTo(0, 0); $("tab-mentor").focus(); }
  else if (act === "retry" || act === "refresh") retrySearch(act);
  else if (act === "hist-retry") { const c = companies.find(x => x.key === key); if (c?.org) { hist.delete(c.org); loadHistory(c.org); rerenderCompany(key, 'button[data-act="hide"]'); } }
  else if (act === "toggle") setOpen(key, !openIds.has(key));
  else if (act === "copy") copyText(el.dataset.copy, el);
  else if (act === "add-person") { addingFor.add(key); rerenderCompany(key, 'input[name="n"]'); }
  else if (act === "cancel-person") { addingFor.delete(key); rerenderCompany(key, 'button[data-act="add-person"]'); }
  else if (act === "remove-person") {
    if (el.dataset.armed !== "1") { el.dataset.armed = "1"; el.textContent = t("remove.confirm"); setTimeout(() => { if (el.isConnected) { el.dataset.armed = ""; el.textContent = t("remove"); } }, 4000); return; }
    const list = (people[key] || []).slice(); list.splice(+el.dataset.idx, 1); people[key] = list; store.set("jf-people", people); rerenderCompany(key);
  }
  else if (act === "edit-li") { editingLi.add(key + "|" + el.dataset.key); rerenderCompany(key, `form.liform[data-key="${CSS.escape(el.dataset.key)}"] input`); }
  else if (act === "cancel-li") { editingLi.delete(key + "|" + el.dataset.key); rerenderCompany(key); }
  else if (act === "hide") {
    if (hidden.has(key)) hidden.delete(key); else hidden.add(key);
    store.set("jf-hidden", [...hidden]);
    if (!hidden.has(key) || $("f-hidden").checked) rerenderCompany(key, 'button[data-act="hide"]'); else render();
  }
});
$("list").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target, key = form.closest("article.co").dataset.id;
  const bad = (input, msg) => { input.setAttribute("aria-invalid", "true"); input.value = ""; input.placeholder = msg; input.focus(); };
  if (form.dataset.act === "save-li") {
    const raw = form.elements.li.value.trim(), url = normLi(raw);
    if (raw && !url) return bad(form.elements.li, t("li.bad"));
    const ln = { ...(links[key] || {}) }; if (url) ln[form.dataset.key] = url; else delete ln[form.dataset.key];
    links[key] = ln; store.set("jf-links", links); editingLi.delete(key + "|" + form.dataset.key); rerenderCompany(key);
  } else if (form.dataset.act === "save-person") {
    const v = k => (form.elements[k].value || "").trim();
    if (!v("n")) return bad(form.elements.n, t("f.needname"));
    const li = normLi(v("li"));
    if (v("li") && !li) return bad(form.elements.li, t("li.bad"));
    people[key] = (people[key] || []).concat([{ n: v("n"), t: v("t"), e: v("e"), p: v("p"), ...(li ? { li } : {}), added: today() }]);
    store.set("jf-people", people); addingFor.delete(key); rerenderCompany(key);
  }
});
function onStatus(e) {
  const el = e.target; if (el.dataset.role !== "status") return;
  const was = apps[el.dataset.ad]?.status || "", inApps = !!el.closest("#apps");
  setStatus(el.dataset.ad, el.value);
  const art = el.closest("article.co");
  if (art) rerenderCompany(art.dataset.id, el.value ? `textarea[data-ad="${CSS.escape(el.dataset.ad)}"]` : `select[data-ad="${CSS.escape(el.dataset.ad)}"]`);
  renderStats(); renderApps(); renderWelcome();
  if (inApps) $("apps").querySelector(`select[data-ad="${CSS.escape(el.dataset.ad)}"]`)?.focus();
  if (el.value) document.querySelectorAll(`[data-saved="${CSS.escape(el.dataset.ad)}"]`).forEach(s => s.textContent = t("saved"));
  if (el.value === "Rejected" && was !== "Rejected") maybeNudge();   // after a few rejections, a word on the market (src/market.js)
}
function flushNote(el) {
  const id = el.dataset.ad;
  clearTimeout(noteTimers.get(id)); noteTimers.delete(id);
  const prev = apps[id] || {}, a = results?.ads.find(x => x.id === id);
  if ((prev.note || "") === el.value) return;
  apps[id] = { ...prev, note: el.value, updatedAt: new Date().toISOString(), snap: prev.snap || (a ? snapOf(a) : undefined) };
  if (!apps[id].status && !el.value) delete apps[id];
  const ok = store.set("jf-apps", apps);
  document.querySelectorAll(`[data-saved="${CSS.escape(id)}"]`).forEach(s => s.textContent = t(ok ? "saved" : "blocked"));
}
function onNote(e) {
  const el = e.target; if (el.dataset.role !== "note") return;
  clearTimeout(noteTimers.get(el.dataset.ad));
  noteTimers.set(el.dataset.ad, setTimeout(() => flushNote(el), 400));
}
for (const id of ["list", "apps"]) { $(id).addEventListener("change", onStatus); $(id).addEventListener("input", onNote); }
$("f-all").addEventListener("change", () => { autoAll = null; }, { capture: true });   // the person's own choice from now on
for (const id of ["q", "field", "emp", "sort", ...FILTERS.map(k => "f-" + k)]) $(id).addEventListener(id === "q" ? "input" : "change", () => { savePrefs(); render(); });
$("expand-all").addEventListener("click", () => {
  const b = $("expand-all"), vis = visible(), all = vis.length && vis.every(c => openIds.has(c.key));
  if (!all && vis.length > 40 && !b.dataset.armed) { b.dataset.armed = "1"; b.textContent = t("expand.confirm", { n: vis.length }); setTimeout(() => { delete b.dataset.armed; render(); }, 4000); return; }
  delete b.dataset.armed;
  for (const c of vis) if (all) openIds.delete(c.key); else openIds.add(c.key);
  store.set("jf-open", [...openIds]); render();
});
// The parts of the suite: Find jobs, My applications, the Market and the Mentor (only when there is an AI server)
const ALL_VIEWS = ["res", "app", "market", "mentor"];
const VIEWS = () => ABOUT.tailor ? ALL_VIEWS : ALL_VIEWS.filter(v => v !== "mentor");
let currentView = "res";
function selectTab(name, focus) {
  if (!VIEWS().includes(name)) name = "res";
  const was = currentView; currentView = name;
  for (const v of ALL_VIEWS) {
    const on = v === name, b = $("tab-" + v);
    b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; $("view-" + v).hidden = !on;
  }
  store.set("jf-tab", name);
  if (name === "app") renderApps();
  if (name === "market") showMarket();
  if (name === "mentor") { renderMentor(); mtCount(); }
  if (name !== was) window.scrollTo(0, 0);
  if (focus) $("tab-" + name).focus();
}
for (const v of ALL_VIEWS) $("tab-" + v).addEventListener("click", () => selectTab(v));
document.querySelector(".tabs").addEventListener("keydown", e => {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
  e.preventDefault();
  const vs = VIEWS(), i = vs.indexOf(currentView);
  selectTab(e.key === "Home" ? vs[0] : e.key === "End" ? vs[vs.length - 1] : vs[(i + (e.key === "ArrowRight" ? 1 : vs.length - 1)) % vs.length], true);
});
$("goto-backup").addEventListener("click", () => { selectTab("app"); $("backup")?.scrollIntoView({ block: "start" }); $("bk-down")?.focus(); });

/* ---------- CSV export ---------- */
// A cell that starts with = + - @, a tab or a carriage return (also after spaces) is a formula to Excel, LibreOffice and
// Google Sheets, so it gets an apostrophe in front and quotes, as OWASP advises, and opens as plain text. The saved data
// keeps the real value; the Excel export writes every cell as text and needs none of this.
const CSV_FORMULA = /^[\s]*[=+\-@]|^[\t\r]/;
function csvCell(v) {
  const s = String(v ?? "");
  if (CSV_FORMULA.test(s)) return `"'${s.replace(/"/g, '""')}"`;
  return /[",\r\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function exportRows() {
  const rows = [t("csv")];
  for (const c of visible()) {
    const mine = (people[c.key] || []).map(p => [p.n, p.t, p.e, p.p, p.li].filter(Boolean).join(", ")).join(" | ");
    for (const a of c.view) {
      const ps = a.contacts || [], app = apps[a.id] || {};
      rows.push([coName(c), fmtOrg(c.org), a.title, a.terms.join(", "), a.field, a.muni, a.pub, a.deadline, a.duration ? durLabel(a.duration) : "", a.hours ? hoursLabel(a.hours) : "",
        a.src === "links" ? (a.source || t("othersite")) : "Platsbanken", a.url, a.apply || a.applyEmail, ps.map(p => `${p.n} (${p.t || kindLabel(p.kind)})`).join(" | "),
        ps.map(p => p.e).filter(Boolean).join(" | "), ps.map(p => p.p).filter(Boolean).join(" | "), mine, app.status ? t(app.status) : "", app.note || ""].map(v => typeof v === "string" ? v.replace(/[ \t]{2,}/g, " ") : v));
    }
  }
  return rows;
}
$("export").addEventListener("click", () => {
  downloadBlob("﻿" + exportRows().map(r => r.map(csvCell).join(",")).join("\r\n"), `job-finder-${today()}.csv`, "text/csv;charset=utf-8");
});
// A CSV opens in one column in Excel set up for Sweden, which expects semicolons; an .xlsx opens right everywhere
$("export-xlsx").addEventListener("click", () => {
  const blob = xlsxBlob(exportRows(), "Job Finder"), url = URL.createObjectURL(blob), link = document.createElement("a");
  link.href = url; link.download = `job-finder-${today()}.xlsx`; document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
});

/* ---------- Feedback during the beta ---------- */
// Each category opens a new GitHub issue with the category in the title and the app version, language, tab and browser filled in.
// Nothing from the person's searches, CV or saved data is added. Issues are public, and the text next to the links says so.
const FB = { bug: "Bug", ads: "Ads", ai: "AI", idea: "Idea", other: "Other" };
const FB_QUESTIONS = { bug: ["fb.q.what", "fb.q.expect"], ads: ["fb.q.ads", "fb.q.what"], ai: ["fb.q.ai"], idea: ["fb.q.idea"], other: ["fb.q.what"] };
function browserName() {
  const u = navigator.userAgent, m = (re, name) => { const x = u.match(re); return x ? `${name} ${x[1]}` : ""; };
  const b = m(/Edg\/(\d+)/, "Edge") || m(/Firefox\/(\d+)/, "Firefox") || m(/(?:Chrome|CriOS)\/(\d+)/, "Chrome") || m(/Version\/(\d+)[\d.]* .*Safari/, "Safari");
  const os = /Android/.test(u) ? "Android" : /iPhone|iPad|iPod/.test(u) ? "iOS" : /Windows/.test(u) ? "Windows" : /Mac OS X/.test(u) ? "Mac" : /Linux/.test(u) ? "Linux" : "";
  return [b, os].filter(Boolean).join(" · ");
}
// line: one line of context put first in the report, such as which part of the app or the error message shown
function feedbackUrl(kind, line) {
  const view = { res: "tab.res", app: "tab.app", market: "tab.market", mentor: "tab.mentor" }[currentView];
  const ctx = [`Job Finder ${ABOUT.version || ""}`.trim(), lang === "sv" ? "Svenska" : "English", I18N[view][0], browserName()].filter(Boolean).join(" · ");
  const body = [...(line ? [line] : []), ...(FB_QUESTIONS[kind] || FB_QUESTIONS.other).map(k => `**${t(k)}**\n\n`), "---", ctx, `_${t("fb.public")}_`].join("\n\n");
  return `${ABOUT.repo.replace(/\/$/, "")}/issues/new?title=${encodeURIComponent(`[${FB[kind] || FB.other}] `)}&body=${encodeURIComponent(body)}`;
}
// The link's address is filled in again just before it's followed, so it names the tab the person is on at that moment
function fbLink(kind, label, line) {
  if (!ABOUT.repo) return "";
  return `<a class="fb-link" href="${esc(feedbackUrl(kind, line))}" target="_blank" rel="noopener" data-fb="${esc(kind)}"${line ? ` data-line="${esc(line)}"` : ""}>${esc(label)}</a>`;
}
for (const ev of ["pointerdown", "focusin"]) document.addEventListener(ev, e => { const a = e.target.closest?.("a[data-fb]"); if (a) a.href = feedbackUrl(a.dataset.fb, a.dataset.line); }, true);
function renderFeedback() {
  const box = $("feedback"); if (!box) return;
  box.hidden = !ABOUT.repo;
  $("fb-list").innerHTML = ["bug", "ads", ...(ABOUT.tailor ? ["ai"] : []), "idea", "other"].map(k => `<li>${fbLink(k, t("fb." + k))}</li>`).join("");
}

/* ---------- Welcome back: news since the last visit ---------- */
// A visit counts as a return when it starts at least 6 hours after the page was last open. It's greeted with what has changed:
// how many new Platsbanken ads match the last search, and which applications have waited long enough to follow up on.
// Everything is worked out in the browser from saved data and one count per keyword from Platsbanken. No AI, no server.
const RETURN_AFTER = 6 * 36e5;
// Follow up 7 days after applying once the deadline has passed (or there is none), or after 14 days whatever the deadline. Stop after 60 days.
const NUDGE_DAYS = 7, NUDGE_ANYWAY = 14, NUDGE_UNTIL = 60, SNOOZE_DONE = 14, SNOOZE_LATER = 7;
const WDAYS = [["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], ["söndag", "måndag", "tisdag", "onsdag", "torsdag", "fredag", "lördag"]];
const addDays = n => localDay(new Date(Date.now() + n * 864e5));
const joinList = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + t("wb.and") + a[a.length - 1];
let wb = null;   // { due: [{ id, days, closed }], count: "checking" | "fail" | "shown" | { n, more }, done: { id -> "noted" | "snoozed" }, closed }
function sinceLabel(iso) {
  const d = localDay(new Date(iso)), n = -daysTo(d);
  if (n <= 0) return t("wb.today");
  if (n === 1) return t("wb.yday");
  if (n < 7) return t("wb.wday", { day: WDAYS[L()][new Date(d + "T12:00:00").getDay()] });
  return t("wb.date", { date: fmtDate(d) });
}
// Applications from before this version have no appliedAt, so the last update stands in for it. That only makes a nudge come later.
const appliedOn = x => localDay(new Date(x.appliedAt || x.updatedAt || Date.now()));
function dueFollowUps() {
  const now = today();
  return Object.entries(apps).filter(([, x]) => x.status === "Applied" && (!x.nudgeAfter || x.nudgeAfter <= now)).map(([id, x]) => {
    const days = -daysTo(appliedOn(x)), dl = x.snap?.deadline || "";
    return { id, days, closed: dl && dl < now ? dl : "", open: !!dl && dl >= now };
  }).filter(f => f.days <= NUDGE_UNTIL && (f.days >= NUDGE_ANYWAY || (f.days >= NUDGE_DAYS && !f.open))).sort((a, b) => b.days - a.days);
}
// Runs the last search again for ads published since it ran, leaving out ads already seen and ads with excluded words
async function newAdsSinceSearch() {
  const r = results;
  if (!r || !r.params || !r.geo || !r.at) throw new Error("no saved search");
  const p = r.params, mins = Math.max(1, Math.ceil((Date.now() - new Date(r.at)) / 60000));
  const extra = `&published-after=${p.since ? Math.min(mins, +p.since) : mins}` + (p.remote ? "&remote=true" : "") + (p.noexp ? "&experience=false" : "");
  const loc = locationParam(r.geo, p.radius), exRes = (p.excludes || []).map(exRe);
  const known = new Set(store.get("jf-seen", {})[r.sig] || r.ads.map(a => a.id)), fresh = new Map();
  let more = false;
  await pool(p.terms.length ? allWords(p) : [""], 3, async q0 => {
    const j = await getJSON(`${JS_API}/search?${qPart(q0)}${loc}${extra}&limit=100`, 2);
    if (j.total.value > j.hits.length) more = true;
    for (const h of j.hits) { const a = fromPB(h); if (!known.has(a.id) && !exRes.some(re => re.test(a._text))) fresh.set(a.id, a); }
  });
  // The same check of each ad's own address as in the search, with the places in the last results counted as in the area
  const fits = inPlace(r.geo, p.radius, [...fresh.values()], r.ads.filter(a => a.src === "pb" && a.muniId).map(a => [a.muniId, a.muni]));
  return { n: [...fresh.values()].filter(fits).length, more };
}
function followUpContact(sn) { const ps = sn.contacts || []; return ps.find(p => p.e) || ps.find(p => p.p) || null; }
function welcomeHtml() {
  const first = ((typeof mentor !== "undefined" && mentor?.data?.name) || "").trim().split(/\s+/)[0];
  const parts = [];
  if (results && wb.count !== "fail") {
    const p = results.params, when = sinceLabel(results.at);
    const search = t("wb.search", { terms: p.terms.length ? joinList(p.terms.map(x => `"${x}"`)) : t("note.all"), place: placeLabel(results.geo) });
    let line, btn = "";
    if (wb.count === "checking") line = t("wb.checking");
    else if (wb.count === "shown") line = t("wb.shown");
    else if (!wb.count.n) line = t("wb.new0", { when, search });
    else {
      line = tn(wb.count.n, "wb.new1", "wb.newN", { n: wb.count.n + (wb.count.more ? "+" : ""), when, search });
      btn = `<button class="btn sm" type="button" data-wb="show">${esc(t("wb.show"))}</button>`;
    }
    parts.push(`<div class="wb-ads"><p>${esc(line)}</p>${btn}</div>`);
  }
  const items = wb.due.filter(f => wb.done[f.id] || apps[f.id]?.status === "Applied"), shown = items.slice(0, 3);
  if (items.length) parts.push(`<div class="wb-fu"><h3>${esc(t("wb.fu.title"))}</h3><p class="wb-sub">${esc(t(items.length === 1 ? "wb.fu.text1" : "wb.fu.textN"))}</p>
    <ul>${shown.map(f => {
      const sn = apps[f.id]?.snap || {}, done = wb.done[f.id], who = followUpContact(sn);
      const meta = [sn.company, t("wb.ago", { n: f.days }), f.closed && t("wb.closed", { date: fmtDate(f.closed) })].filter(Boolean).join(" · ");
      const reach = who?.e ? `<a class="btn ghost sm" href="mailto:${esc(who.e)}?subject=${esc(encodeURIComponent(t("wb.subject", { role: sn.title || "" })))}">${esc(t("wb.mail", { name: who.n }))}</a>`
        : who?.p ? `<a class="btn ghost sm" href="${esc(telHref(who.p))}">${esc(t("wb.call", { name: who.n }))}</a>` : "";
      return `<li data-ad="${esc(f.id)}"><div class="wb-role"><a href="${esc(webUrl(sn.url) || adUrl(f.id))}" target="_blank" rel="noopener">${esc(sn.title || t("role"))}</a><span>${esc(meta)}</span></div>
        ${done ? `<p class="wb-ok" role="status" tabindex="-1">${esc(t(done === "noted" ? "wb.noted" : "wb.snoozed"))}</p>`
          : `<div class="row">${reach}<button class="btn sm" type="button" data-wb="done" data-ad="${esc(f.id)}">${esc(t("wb.done"))}</button><button class="btn ghost sm" type="button" data-wb="later" data-ad="${esc(f.id)}">${esc(t("wb.later"))}</button></div>`}</li>`;
    }).join("")}</ul>${items.length > shown.length ? `<button class="linkbtn" type="button" data-wb="apps">${esc(t("wb.moreapps", { n: items.length - shown.length }))}</button>` : ""}</div>`);
  return `<div class="welcome-inner"><div class="wb-card"><div class="wb-head"><h2 id="wb-title">${esc(first ? t("wb.hi.name", { name: first }) : t("wb.hi"))}</h2>
    <button class="wb-x" type="button" data-wb="close" aria-label="${esc(t("tl.close"))}">×</button></div>${parts.join("")}</div></div>`;
}
function renderWelcome() {
  const el = $("welcome"), due = !!wb && wb.due.some(f => wb.done[f.id] || apps[f.id]?.status === "Applied");
  // With nothing to follow up on, the card waits for the count rather than appearing and then vanishing if Platsbanken can't be reached
  const live = !!wb && !wb.closed && (due || (!!results && wb.count !== "fail" && wb.count !== "checking"));
  el.hidden = !live; el.innerHTML = live ? welcomeHtml() : "";
}
$("welcome").addEventListener("click", e => {
  const b = e.target.closest("[data-wb]"); if (!b || !wb) return;
  const act = b.dataset.wb, id = b.dataset.ad;
  if (act === "close") { wb.closed = true; renderWelcome(); }
  else if (act === "apps") selectTab("app", true);
  else if (act === "show") {
    wb.count = "shown"; renderWelcome();
    fillForm(results.params); $("f-new").checked = true;   // only for this visit; the saved filter choices stay as they were
    selectTab("res"); runSearch();
  } else if ((act === "done" || act === "later") && apps[id]) {
    const done = act === "done";
    apps[id] = { ...apps[id], nudgeAfter: addDays(done ? SNOOZE_DONE : SNOOZE_LATER), ...(done ? { followedUp: today(), updatedAt: new Date().toISOString() } : {}) };
    store.set("jf-apps", apps); wb.done[id] = done ? "noted" : "snoozed";
    renderWelcome(); renderApps();
    $("welcome").querySelector(`li[data-ad="${CSS.escape(id)}"] .wb-ok`)?.focus();
  }
});
function initWelcome() {
  const last = store.get("jf-visit", null), now = Date.now();
  // Someone who used the app before this version has no visit time yet, but saved data shows they've been here
  const returning = last ? now - new Date(last) >= RETURN_AFTER : !!(results || Object.keys(apps).length);
  store.set("jf-visit", new Date(now).toISOString());
  addEventListener("pagehide", () => store.set("jf-visit", new Date().toISOString()));
  if (!returning) return;
  wb = { due: dueFollowUps(), count: results ? "checking" : "fail", done: {}, closed: false };
  renderWelcome();
  if (results) newAdsSinceSearch().then(c => { wb.count = c; }, e => { console.warn("Couldn't count new ads", e); wb.count = "fail"; }).then(renderWelcome);
}

/*__TAILOR__*/

/*__MENTOR__*/

/*__MARKET_JS__*/

/*__EVENTS__*/

/* ---------- Start ---------- */
if (ABOUT.tailor) document.querySelector('[data-th="about.privacy"]').dataset.th = "about.privacy.ai";
document.querySelector('[data-th="foot.ai"]').hidden = !ABOUT.tailor;
$("tab-mentor").hidden = !ABOUT.tailor;
initTailor();
initMentor();
initMarket();
initEvents();
applyLang();
applyPalette();
loadPrefs();
fillForm(store.get("jf-search", null) || { country: "SE", place: "", radius: 25, terms: [], excludes: [], links: true });
render();
if (PHONE.matches && results) foldForm(true);
selectTab({ "#mentor": "mentor", "#market": "market", "#applications": "app", "#jobs": "res" }[location.hash] || store.get("jf-tab", "res"));
initWelcome();
