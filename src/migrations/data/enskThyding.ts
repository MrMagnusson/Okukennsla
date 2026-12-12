/**
 * Fyrsta enska þýðing á efni vefsins (íslenska → enska).
 * Notuð í flutningnum 20261212_130000_ensk_thyding. Aðeins texti sem er enn nákvæmlega
 * eins á íslensku fær þýðingu, og aðeins þar sem enski reiturinn er tómur.
 */
export const enskThyding: Record<string, string> = {
  // Síður og valmynd
  Forsíða: 'Home',
  Verðskrá: 'Prices',
  'Hafa samband': 'Contact',
  'Bóka tíma': 'Book a lesson',
  Ökukennari: 'Driving instructor',
  'Virka daga kl. 9–18': 'Weekdays 9:00–18:00',
  'Höfuðborgarsvæðið og Suðurnes': 'The Reykjavík capital area and Suðurnes',
  'Ökukennsla á beinskiptan og sjálfskiptan bíl.': 'Driving lessons in manual and automatic cars.',

  // Eyðublað
  Nafn: 'Name',
  Símanúmer: 'Phone number',
  Netfang: 'Email',
  Beinskiptan: 'Manual',
  Sjálfskiptan: 'Automatic',
  'Veit ekki enn': 'Not sure yet',
  'Hvernig bíl viltu læra á?': 'Which kind of car do you want to learn in?',
  Skilaboð: 'Message',
  Senda: 'Send',
  'Takk fyrir! Ég hef samband eins fljótt og ég get, yfirleitt samdægurs.':
    'Thank you! I will get back to you as soon as I can, usually the same day.',

  // Forsíða
  'Ökukennsla\nKristínar': 'Driving lessons\nwith Kristín',
  'Ég kenni á beinskiptan og sjálfskiptan bíl og sæki þig hvert sem er á höfuðborgarsvæðinu og Suðurnesjum.':
    'I teach in manual and automatic cars and pick you up anywhere in the Reykjavík capital area and Suðurnes.',
  'Bóka fyrsta tímann': 'Book your first lesson',
  'Sjá verðskrá': 'See prices',
  'Leiðin að prófinu': 'The road to your licence',
  'Ökuskóli 1': 'Driving school 1 (Ökuskóli 1)',
  'Bóklegt námskeið sem þú tekur hjá ökuskóla. Það má byrja í ökutímum á sama tíma.':
    'A theory course you take at a driving school. You can start driving lessons at the same time.',
  Ökutímar: 'Driving lessons',
  'Við byrjum á rólegum götum og tökum stærri verkefni eftir því sem þú nærð tökum á akstrinum.':
    'We start on quiet streets and take on bigger challenges as your driving improves.',
  'Ökuskóli 2 og 3': 'Driving school 2 and 3',
  'Ökuskóli 2 er bóklegur. Í Ökuskóla 3 æfir þú akstur við erfiðar aðstæður, til dæmis í hálku, í ökugerði.':
    'Driving school 2 is theory. In Driving school 3 you practise driving in difficult conditions, such as on ice, at a training track.',
  'Bóklegt próf': 'Theory test',
  'Þegar bóklega náminu er lokið tekur þú skriflega prófið.':
    'When you have finished the theory part, you take the written test.',
  'Verklegt próf': 'Driving test',
  'Þú tekur prófið á bílnum sem þú hefur æft þig á, og ég er með þér fram að prófi.':
    'You take the test in the car you have practised in, and I am with you all the way up to the test.',
  'Svona gengur ökunámið fyrir sig, frá fyrsta tíma að skírteininu.':
    'This is how learning to drive works, from your first lesson to your licence.',
  'Beinskiptur eða sjálfskiptur?': 'Manual or automatic?',
  Beinskipt: 'Manual',
  'Lærðu á kúplinguna': 'Learn to use the clutch',
  'Með próf á beinskiptan bíl máttu keyra bæði beinskipta og sjálfskipta bíla.':
    'With a licence for a manual car you can drive both manual and automatic cars.',
  Sjálfskipt: 'Automatic',
  'Einfaldara að byrja': 'An easier start',
  'Hentar mörgum vel og þú getur einbeitt þér að umferðinni. Prófið gildir þá aðeins á sjálfskipta bíla.':
    'Suits many people well, and you can focus on the traffic. The licence is then only valid for automatic cars.',
  'Ökukennarinn þinn': 'Your driving instructor',
  '[Nokkrar línur um Kristínu: hvað hún hefur kennt lengi, hvernig hún nálgast kennsluna og hvað nemendur geta búist við.]':
    '[A few lines about Kristín: how long she has been teaching, how she approaches teaching and what students can expect.]',
  '[Umsögn frá nemanda]': '[Review from a student]',
  '[Nafn nemanda]': '[Student name]',
  'Algengar spurningar': 'Frequently asked questions',
  'Hvenær má ég byrja?': 'When can I start?',
  'Þú mátt byrja í ökunámi 16 ára og taka bílprófið þegar þú verður 17 ára.':
    'You can start learning to drive at 16 and take your driving test when you turn 17.',
  'Hvað þarf ég marga ökutíma?': 'How many driving lessons do I need?',
  'Það er misjafnt. Lágmarkið er [FJÖLDI] tímar, en flestir taka nokkra í viðbót áður en þeir fara í próf.':
    'It varies. The minimum is [NUMBER] lessons, but most people take a few more before the test.',
  'Sækirðu mig?': 'Will you pick me up?',
  'Já. Ég sæki þig heim, í skólann eða í vinnuna, hvar sem er á höfuðborgarsvæðinu og Suðurnesjum.':
    'Yes. I pick you up at home, at school or at work, anywhere in the Reykjavík capital area and Suðurnes.',
  'Má ég æfa mig með foreldri?': 'Can I practise with a parent?',
  'Já. Þegar þú hefur lokið Ökuskóla 1 og nokkrum tímum hjá mér getur þú fengið æfingaleyfi og æft þig með leiðbeinanda.':
    'Yes. Once you have finished Driving school 1 and a few lessons with me, you can get a learner’s permit and practise with a supervisor.',
  'Viltu bóka fyrsta tímann?': 'Want to book your first lesson?',
  'Senda skilaboð': 'Send a message',
  'Hringdu eða sendu mér línu og við finnum tíma sem hentar.':
    'Call me or send me a message and we will find a time that suits you.',
  'Kristín Stefanía ökukennari': 'Kristín Stefanía, driving instructor',
  'Ökukennsla á beinskiptan og sjálfskiptan bíl á höfuðborgarsvæðinu og Suðurnesjum.':
    'Driving lessons in manual and automatic cars in the Reykjavík capital area and Suðurnes.',

  // Verðskrá
  'Þú greiðir fyrir hvern tíma eftir á. Engin skráningargjöld og enginn falinn kostnaður.':
    'You pay for each lesson afterwards. No registration fees and no hidden costs.',
  Ökukennsla: 'Driving lessons',
  Ökutími: 'Driving lesson',
  'hver tími': 'per lesson',
  'Verklegur ökutími. Ég sæki þig og skila þér aftur.':
    'A practical driving lesson. I pick you up and drop you off again.',
  'Ökuskóli 2': 'Driving school 2 (Ökuskóli 2)',
  'Ökuskóli 3': 'Driving school 3 (Ökuskóli 3)',
  'Skriflegt próf': 'Written test',
  'Verð frá 12.12.2026.': 'Prices as of 12 December 2026.',
  'Nemendur þurfa mismarga ökutíma, en að lágmarki 15. Við metum saman hvenær þú ert tilbúin(n) í próf.':
    'Students need different numbers of lessons, but at least 15. We decide together when you are ready for the test.',
  Greiðslur: 'Payments',
  'Hvernig greiði ég?': 'How do I pay?',
  '[Hvernig fer greiðsla fram, t.d. millifærsla eftir hvern tíma eða nokkra tíma í einu.]':
    '[How payment works, e.g. bank transfer after each lesson or for several lessons at once.]',
  'Get ég afbókað tíma?': 'Can I cancel a lesson?',
  '[Reglur um afbókun, t.d. með sólarhrings fyrirvara.]':
    '[Cancellation rules, e.g. with 24 hours’ notice.]',
  'Verðskrá | Kristín Stefanía ökukennari': 'Prices | Kristín Stefanía, driving instructor',
  'Verð á ökutímum, prófum og akstursmati.':
    'Prices for driving lessons, tests and driving assessments.',

  // Hafa samband
  'Hafðu samband': 'Get in touch',
  'Hringdu, sendu póst eða fylltu út formið hér fyrir neðan. Ég svara yfirleitt samdægurs.':
    'Call, email or fill in the form below. I usually reply the same day.',
  'Sendu mér línu': 'Send me a message',
  'Segðu mér aðeins frá þér og hvenær þú vilt byrja. Ég hef samband og við finnum fyrsta tímann.':
    'Tell me a little about yourself and when you would like to start. I will get in touch and we will find your first lesson.',
  'Hafa samband | Kristín Stefanía ökukennari': 'Contact | Kristín Stefanía, driving instructor',
  'Bókaðu ökutíma hjá Kristínu Stefaníu. Hringdu eða sendu skilaboð.':
    'Book a driving lesson with Kristín Stefanía. Call or send a message.',
}
