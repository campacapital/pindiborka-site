/* Pindiborka Labs — i18n + interakciók */
(function () {
  'use strict';

  var I18N = {
    hu: {
      'meta.desc': 'Pindiborka Labs — független alkotóműhely. Adatvezérelt eszközök, játékok és felfedezések, hogy a világ egy kicsit jobb legyen.',
      'nav.projects': 'PROJEKTEK',
      'nav.about': 'RÓLUNK',
      'nav.ai': 'AI',
      'nav.contact': 'KAPCSOLAT',
      'hero.btnProjects': 'PROJEKTEK →',
      'hero.btnAbout': 'RÓLUNK',
      'hero.scroll': 'GÖRGESS',
      'img.alt': 'Pindiborka, a műhely névadója',
      'proj.eyebrow': 'AMIN DOLGOZUNK',
      'proj.title': 'Projektjeink',
      'proj.intro': 'Minden projektünk ugyanabból a kíváncsiságból születik — csak más-más irányba indul el: van, amelyik a piacokat figyeli, van, amelyik játszani hív, és van, amelyik az időben utazik.',
      'proj.soon': 'HAMAROSAN →',
      'proj.warfare.sub': 'MOBIL · SZÓPÁRBAJ',
      'proj.warfare.desc': 'Memorizálj szavakat szűk időablakban, aztán hívd ki a barátaidat egy fejben vívott párbajra. Gyors, éles, addiktív.',
      'proj.sss.sub': 'FINTECH · JELZÉSEK',
      'proj.sss.desc': 'Piaci mintázatok és szignálok szkennere — hogy a zajból jel legyen, és a döntéseid mögött adat álljon.',
      'proj.mem.sub': 'FINTECH · RADAR',
      'proj.mem.desc': 'A meme-részvények radarja: hype, hangulat és mozgás egy helyen — mielőtt a tömeg odaérne.',
      'proj.disclaimer': 'Kizárólag tájékoztató jellegű. Nem minősül befektetési tanácsadásnak.',
      'proj.he.sub': 'ADATVIZUALIZÁCIÓ · TÖRTÉNELEM',
      'proj.he.desc': 'Utazás az idő térképén: a Föld történelme interaktívan, rétegről rétegre, korszakról korszakra.',
      'proj.riddloc.sub': 'GPS · KINCSVADÁSZAT',
      'proj.riddloc.desc': 'Kincskereső valódi helyszíneken: a rejtvény megfejtése maga a következő úti cél. Fejtsd meg, sétálj oda — és jöhet az újabb feladvány, egészen a kincsig.',
      'about.eyebrow': 'RÓLUNK',
      'about.title': 'Keressük az újat.',
      'about.p1': 'A Pindiborka Labs egy független alkotóműhely. <strong>Felfedezünk, kísérletezünk</strong> — és néha zsákutcába futunk, mert az is a felfedezés része. Minden projektünk ugyanabból a kérdésből indul: <strong>hogyan lehetne ezt egy kicsit jobban csinálni?</strong>',
      'about.p2': 'Eszközöket és játékokat építünk, amelyek segítenek az embereknek — tanulni, dönteni, játszani, megérteni a világot. Nem akarjuk megváltani a világot. <strong>Csak egy kicsit jobbá tenni.</strong>',
      'about.caption': 'Pindiborka — a névadó, a kabala és a legszigorúbb minőségellenőrünk 🐾',
      'about.quote': 'Férfi-e az, aki nem teszi jobbá a világot?',
      'about.quoteSrc': '— MENNYEI KIRÁLYSÁG (2005)',
      'about.quoteNote': 'A kérdést a film kovácsműhelyének gerendájába vésték — mi a magunkénak érezzük. És persze nálunk nemcsak a férfiaknak szól: mindenkinek, aki jobbá tenné a világot.',
      'ai.eyebrow': 'MESTERSÉGES INTELLIGENCIA',
      'ai.title': 'Az AI az alkotótársunk',
      'ai.intro': 'Nálunk az AI nem divatszó, hanem <strong>az alkotás szerves része</strong> — ott van az első ötlettől a tervezésen át a megvalósításig. És hisszük, hogy a benne rejlő lehetőségekkel nemcsak termékeket lehet építeni, hanem <strong>a világon és az embereken is lehet vele javítani</strong>. Ezt a felelősséget komolyan vesszük.',
      'ai.p1.title': 'TÁRS, NEM HELYETTES',
      'ai.p1.text': 'Az AI velünk gondolkodik: ötletel, tervez, kódol és tesztel — a döntés és a felelősség viszont mindig a miénk marad.',
      'ai.p2.title': 'KÍSÉRLETEZÜNK',
      'ai.p2.text': 'Minden projektünk egyben AI-laboratórium is: kipróbáljuk, mire képes, hol a határa, és mit ad hozzá valódi értékként.',
      'ai.p3.title': 'AZ EMBEREKÉRT',
      'ai.p3.text': 'Az AI erejét arra fordítjuk, hogy a termékeink okosabbá, hozzáférhetőbbé és hasznosabbá váljanak — mindenkinek.',
      'contact.eyebrow': 'KAPCSOLAT',
      'contact.title': 'Beszélgessünk!',
      'contact.text': 'Ötleted van? Kérdésed? Vagy csak megsimogatnád Pindiborkát? Írj nekünk bátran.',
      'footer.terms': 'Felhasználási feltételek',
      'footer.privacy': 'Adatvédelmi tájékoztató'
    },

    en: {
      'meta.desc': 'Pindiborka Labs — an independent maker studio. Data-driven tools, games and explorations to make the world a little better.',
      'nav.projects': 'PROJECTS',
      'nav.about': 'ABOUT',
      'nav.ai': 'AI',
      'nav.contact': 'CONTACT',
      'hero.btnProjects': 'PROJECTS →',
      'hero.btnAbout': 'ABOUT US',
      'hero.scroll': 'SCROLL',
      'img.alt': "Pindiborka, the studio's namesake",
      'proj.eyebrow': "WHAT WE'RE WORKING ON",
      'proj.title': 'Our Projects',
      'proj.intro': 'Every one of our projects is born from the same curiosity — each just sets off in a different direction: one watches the markets, one invites you to play, and one travels through time.',
      'proj.soon': 'COMING SOON →',
      'proj.warfare.sub': 'MOBILE · WORD DUEL',
      'proj.warfare.desc': 'Memorize words in a tight time window, then challenge your friends to a duel fought entirely in your head. Fast, sharp, addictive.',
      'proj.sss.sub': 'FINTECH · SIGNALS',
      'proj.sss.desc': "A scanner for market patterns and signals — turning noise into signal, so there's data behind your decisions.",
      'proj.mem.sub': 'FINTECH · RADAR',
      'proj.mem.desc': 'A radar for meme stocks: hype, sentiment and movement in one place — before the crowd gets there.',
      'proj.disclaimer': 'For informational purposes only. Not investment advice.',
      'proj.he.sub': 'DATA VISUALIZATION · HISTORY',
      'proj.he.desc': "A journey across the map of time: Earth's history, interactive, layer by layer, era by era.",
      'proj.riddloc.sub': 'GPS · TREASURE HUNT',
      'proj.riddloc.desc': 'A treasure hunt set in the real world: solving the riddle reveals your next destination. Crack it, walk there — and the next puzzle unlocks, all the way to the treasure.',
      'about.eyebrow': 'ABOUT',
      'about.title': 'We seek the new.',
      'about.p1': "Pindiborka Labs is an independent maker studio. <strong>We explore and experiment</strong> — and sometimes we hit dead ends, because that's part of exploring too. Every project starts from the same question: <strong>how could this be done a little better?</strong>",
      'about.p2': "We build tools and games that help people — learn, decide, play, understand the world. We don't want to save the world. <strong>Just make it a little better.</strong>",
      'about.caption': 'Pindiborka — our namesake, our mascot and our strictest quality inspector 🐾',
      'about.quote': 'What man is a man who does not make the world better?',
      'about.quoteSrc': '— KINGDOM OF HEAVEN (2005)',
      'about.quoteNote': "The question was carved into a beam of the film's blacksmith workshop — and we've made it our own. And with us, of course, it isn't just for men: it's for everyone who would make the world better.",
      'ai.eyebrow': 'ARTIFICIAL INTELLIGENCE',
      'ai.title': 'AI is our creative partner',
      'ai.intro': "For us, AI isn't a buzzword — it's <strong>an integral part of how we create</strong>, present from the first idea through design to delivery. And we believe its potential can be used not only to build products, but <strong>to make the world and people's lives better</strong>. We take that responsibility seriously.",
      'ai.p1.title': 'A PARTNER, NOT A STAND-IN',
      'ai.p1.text': 'AI thinks with us: it ideates, designs, codes and tests — but the decisions and the responsibility always remain ours.',
      'ai.p2.title': 'WE EXPERIMENT',
      'ai.p2.text': 'Every project is also an AI laboratory: we test what it can do, where its limits are, and what real value it adds.',
      'ai.p3.title': 'FOR PEOPLE',
      'ai.p3.text': 'We use the power of AI to make our products smarter, more accessible and more useful — for everyone.',
      'contact.eyebrow': 'CONTACT',
      'contact.title': "Let's talk!",
      'contact.text': 'Got an idea? A question? Or would you just like to pet Pindiborka? Drop us a line.',
      'footer.terms': 'Terms of Service',
      'footer.privacy': 'Privacy Policy'
    },

    es: {
      'meta.desc': 'Pindiborka Labs — un taller creativo independiente. Herramientas basadas en datos, juegos y exploraciones para hacer el mundo un poco mejor.',
      'nav.projects': 'PROYECTOS',
      'nav.about': 'NOSOTROS',
      'nav.ai': 'IA',
      'nav.contact': 'CONTACTO',
      'hero.btnProjects': 'PROYECTOS →',
      'hero.btnAbout': 'NOSOTROS',
      'hero.scroll': 'DESLIZA',
      'img.alt': 'Pindiborka, la que da nombre al taller',
      'proj.eyebrow': 'EN QUÉ TRABAJAMOS',
      'proj.title': 'Nuestros proyectos',
      'proj.intro': 'Todos nuestros proyectos nacen de la misma curiosidad — solo que cada uno parte en una dirección distinta: uno observa los mercados, otro te invita a jugar y otro viaja en el tiempo.',
      'proj.soon': 'PRÓXIMAMENTE →',
      'proj.warfare.sub': 'MÓVIL · DUELO DE PALABRAS',
      'proj.warfare.desc': 'Memoriza palabras en una ventana de tiempo ajustada y luego reta a tus amigos a un duelo librado de cabeza. Rápido, afilado, adictivo.',
      'proj.sss.sub': 'FINTECH · SEÑALES',
      'proj.sss.desc': 'Un escáner de patrones y señales de mercado — para convertir el ruido en señal y que haya datos detrás de tus decisiones.',
      'proj.mem.sub': 'FINTECH · RADAR',
      'proj.mem.desc': 'El radar de las acciones meme: hype, sentimiento y movimiento en un solo lugar — antes de que llegue la multitud.',
      'proj.disclaimer': 'Solo con fines informativos. No constituye asesoramiento de inversión.',
      'proj.he.sub': 'VISUALIZACIÓN DE DATOS · HISTORIA',
      'proj.he.desc': 'Un viaje por el mapa del tiempo: la historia de la Tierra, interactiva, capa a capa, época a época.',
      'proj.riddloc.sub': 'GPS · BÚSQUEDA DEL TESORO',
      'proj.riddloc.desc': 'Una búsqueda del tesoro en el mundo real: resolver el acertijo revela tu próximo destino. Descífralo, camina hasta allí — y se desbloquea el siguiente enigma, hasta llegar al tesoro.',
      'about.eyebrow': 'NOSOTROS',
      'about.title': 'Buscamos lo nuevo.',
      'about.p1': 'Pindiborka Labs es un taller creativo independiente. <strong>Exploramos y experimentamos</strong> — y a veces acabamos en callejones sin salida, porque eso también forma parte de explorar. Cada proyecto parte de la misma pregunta: <strong>¿cómo se podría hacer esto un poco mejor?</strong>',
      'about.p2': 'Construimos herramientas y juegos que ayudan a las personas — a aprender, decidir, jugar, entender el mundo. No queremos salvar el mundo. <strong>Solo hacerlo un poco mejor.</strong>',
      'about.caption': 'Pindiborka — la que da nombre al taller, nuestra mascota y la inspectora de calidad más estricta 🐾',
      'about.quote': '¿Qué hombre es un hombre que no hace mejor el mundo?',
      'about.quoteSrc': '— EL REINO DE LOS CIELOS (2005)',
      'about.quoteNote': 'La pregunta fue tallada en una viga de la herrería de la película — y la sentimos nuestra. Y por supuesto, para nosotros no es solo cosa de hombres: es para cualquiera que quiera hacer el mundo mejor.',
      'ai.eyebrow': 'INTELIGENCIA ARTIFICIAL',
      'ai.title': 'La IA es nuestra compañera de creación',
      'ai.intro': 'Para nosotros la IA no es una palabra de moda, sino <strong>parte integral del proceso creativo</strong> — presente desde la primera idea, pasando por el diseño, hasta la realización. Y creemos que su potencial no solo sirve para construir productos, sino también <strong>para mejorar el mundo y la vida de las personas</strong>. Nos tomamos esa responsabilidad en serio.',
      'ai.p1.title': 'COMPAÑERA, NO SUSTITUTA',
      'ai.p1.text': 'La IA piensa con nosotros: idea, diseña, programa y prueba — pero la decisión y la responsabilidad siempre son nuestras.',
      'ai.p2.title': 'EXPERIMENTAMOS',
      'ai.p2.text': 'Cada proyecto es también un laboratorio de IA: probamos qué puede hacer, dónde están sus límites y qué valor real aporta.',
      'ai.p3.title': 'PARA LAS PERSONAS',
      'ai.p3.text': 'Usamos el poder de la IA para que nuestros productos sean más inteligentes, más accesibles y más útiles — para todos.',
      'contact.eyebrow': 'CONTACTO',
      'contact.title': '¡Hablemos!',
      'contact.text': '¿Tienes una idea? ¿Una pregunta? ¿O solo quieres acariciar a Pindiborka? Escríbenos sin miedo.',
      'footer.terms': 'Términos del servicio',
      'footer.privacy': 'Política de privacidad'
    },

    fr: {
      'meta.desc': "Pindiborka Labs — un atelier de création indépendant. Des outils guidés par les données, des jeux et des explorations pour rendre le monde un peu meilleur.",
      'nav.projects': 'PROJETS',
      'nav.about': 'À PROPOS',
      'nav.ai': 'IA',
      'nav.contact': 'CONTACT',
      'hero.btnProjects': 'PROJETS →',
      'hero.btnAbout': 'À PROPOS',
      'hero.scroll': 'DÉFILER',
      'img.alt': "Pindiborka, l'éponyme de l'atelier",
      'proj.eyebrow': 'CE SUR QUOI NOUS TRAVAILLONS',
      'proj.title': 'Nos projets',
      'proj.intro': "Tous nos projets naissent de la même curiosité — chacun part simplement dans une direction différente : l'un observe les marchés, l'autre vous invite à jouer, et un autre voyage dans le temps.",
      'proj.soon': 'BIENTÔT →',
      'proj.warfare.sub': 'MOBILE · DUEL DE MOTS',
      'proj.warfare.desc': 'Mémorisez des mots dans un temps limité, puis défiez vos amis dans un duel mené de tête. Rapide, vif, addictif.',
      'proj.sss.sub': 'FINTECH · SIGNAUX',
      'proj.sss.desc': 'Un scanner de motifs et de signaux de marché — pour transformer le bruit en signal et appuyer vos décisions sur des données.',
      'proj.mem.sub': 'FINTECH · RADAR',
      'proj.mem.desc': "Le radar des actions mèmes : hype, sentiment et mouvement au même endroit — avant que la foule n'arrive.",
      'proj.disclaimer': 'À titre informatif uniquement. Ne constitue pas un conseil en investissement.',
      'proj.he.sub': 'DATAVISUALISATION · HISTOIRE',
      'proj.he.desc': "Un voyage sur la carte du temps : l'histoire de la Terre, interactive, couche par couche, époque par époque.",
      'proj.riddloc.sub': 'GPS · CHASSE AU TRÉSOR',
      'proj.riddloc.desc': "Une chasse au trésor dans le monde réel : résoudre l'énigme révèle votre prochaine destination. Déchiffrez-la, marchez-y — et l'énigme suivante se débloque, jusqu'au trésor.",
      'about.eyebrow': 'À PROPOS',
      'about.title': 'Nous cherchons le neuf.',
      'about.p1': "Pindiborka Labs est un atelier de création indépendant. <strong>Nous explorons, nous expérimentons</strong> — et parfois nous tombons sur des impasses, car cela fait aussi partie de l'exploration. Chaque projet part de la même question : <strong>comment faire cela un peu mieux ?</strong>",
      'about.p2': 'Nous construisons des outils et des jeux qui aident les gens — à apprendre, décider, jouer, comprendre le monde. Nous ne voulons pas sauver le monde. <strong>Juste le rendre un peu meilleur.</strong>',
      'about.caption': "Pindiborka — l'éponyme, la mascotte et notre contrôleuse qualité la plus stricte 🐾",
      'about.quote': 'Quel homme est un homme qui ne rend pas le monde meilleur ?',
      'about.quoteSrc': '— KINGDOM OF HEAVEN (2005)',
      'about.quoteNote': "Cette question a été gravée dans une poutre de la forge du film — nous l'avons faite nôtre. Et bien sûr, chez nous elle ne s'adresse pas qu'aux hommes : elle s'adresse à toute personne qui voudrait rendre le monde meilleur.",
      'ai.eyebrow': 'INTELLIGENCE ARTIFICIELLE',
      'ai.title': "L'IA est notre partenaire de création",
      'ai.intro': "Chez nous, l'IA n'est pas un mot à la mode : c'est <strong>une part intégrante de la création</strong> — présente de la première idée à la réalisation, en passant par la conception. Et nous croyons que son potentiel permet non seulement de construire des produits, mais aussi <strong>d'améliorer le monde et la vie des gens</strong>. Nous prenons cette responsabilité au sérieux.",
      'ai.p1.title': 'PARTENAIRE, PAS REMPLAÇANTE',
      'ai.p1.text': "L'IA pense avec nous : elle imagine, conçoit, code et teste — mais la décision et la responsabilité restent toujours les nôtres.",
      'ai.p2.title': 'NOUS EXPÉRIMENTONS',
      'ai.p2.text': "Chaque projet est aussi un laboratoire d'IA : nous testons ce qu'elle sait faire, où sont ses limites et quelle valeur réelle elle apporte.",
      'ai.p3.title': 'POUR LES GENS',
      'ai.p3.text': "Nous mettons la puissance de l'IA au service de produits plus intelligents, plus accessibles et plus utiles — pour tout le monde.",
      'contact.eyebrow': 'CONTACT',
      'contact.title': 'Discutons !',
      'contact.text': "Une idée ? Une question ? Ou simplement envie de caresser Pindiborka ? Écrivez-nous.",
      'footer.terms': 'Conditions d’utilisation',
      'footer.privacy': 'Politique de confidentialité'
    },

    it: {
      'meta.desc': 'Pindiborka Labs — un laboratorio creativo indipendente. Strumenti guidati dai dati, giochi ed esplorazioni per rendere il mondo un po’ migliore.',
      'nav.projects': 'PROGETTI',
      'nav.about': 'CHI SIAMO',
      'nav.ai': 'IA',
      'nav.contact': 'CONTATTI',
      'hero.btnProjects': 'PROGETTI →',
      'hero.btnAbout': 'CHI SIAMO',
      'hero.scroll': 'SCORRI',
      'img.alt': "Pindiborka, l'eponima del laboratorio",
      'proj.eyebrow': 'A COSA STIAMO LAVORANDO',
      'proj.title': 'I nostri progetti',
      'proj.intro': 'Tutti i nostri progetti nascono dalla stessa curiosità — semplicemente ognuno parte in una direzione diversa: uno osserva i mercati, uno ti invita a giocare e uno viaggia nel tempo.',
      'proj.soon': 'IN ARRIVO →',
      'proj.warfare.sub': 'MOBILE · DUELLO DI PAROLE',
      'proj.warfare.desc': 'Memorizza parole in una finestra di tempo ristretta, poi sfida i tuoi amici in un duello combattuto a mente. Veloce, tagliente, che dà dipendenza.',
      'proj.sss.sub': 'FINTECH · SEGNALI',
      'proj.sss.desc': 'Uno scanner di pattern e segnali di mercato — per trasformare il rumore in segnale e mettere i dati dietro le tue decisioni.',
      'proj.mem.sub': 'FINTECH · RADAR',
      'proj.mem.desc': 'Il radar delle meme stock: hype, sentiment e movimento in un unico posto — prima che arrivi la folla.',
      'proj.disclaimer': 'Solo a scopo informativo. Non costituisce consulenza in materia di investimenti.',
      'proj.he.sub': 'VISUALIZZAZIONE DATI · STORIA',
      'proj.he.desc': 'Un viaggio sulla mappa del tempo: la storia della Terra, interattiva, strato dopo strato, epoca dopo epoca.',
      'proj.riddloc.sub': 'GPS · CACCIA AL TESORO',
      'proj.riddloc.desc': "Una caccia al tesoro nel mondo reale: risolvere l'enigma rivela la tua prossima destinazione. Decifralo, raggiungila a piedi — e si sblocca l'enigma successivo, fino al tesoro.",
      'about.eyebrow': 'CHI SIAMO',
      'about.title': 'Cerchiamo il nuovo.',
      'about.p1': "Pindiborka Labs è un laboratorio creativo indipendente. <strong>Esploriamo, sperimentiamo</strong> — e a volte finiamo in vicoli ciechi, perché anche questo fa parte dell'esplorare. Ogni progetto parte dalla stessa domanda: <strong>come si potrebbe fare un po' meglio?</strong>",
      'about.p2': 'Costruiamo strumenti e giochi che aiutano le persone — a imparare, decidere, giocare, capire il mondo. Non vogliamo salvare il mondo. <strong>Solo renderlo un po’ migliore.</strong>',
      'about.caption': "Pindiborka — l'eponima, la mascotte e la nostra ispettrice di qualità più severa 🐾",
      'about.quote': 'Che uomo è un uomo che non rende il mondo migliore?',
      'about.quoteSrc': '— LE CROCIATE (2005)',
      'about.quoteNote': 'La domanda è stata incisa su una trave della fucina del film — e noi la sentiamo nostra. E naturalmente da noi non vale solo per gli uomini: vale per chiunque voglia rendere il mondo migliore.',
      'ai.eyebrow': 'INTELLIGENZA ARTIFICIALE',
      'ai.title': "L'IA è la nostra compagna di creazione",
      'ai.intro': "Da noi l'IA non è una parola di moda, ma <strong>parte integrante del processo creativo</strong> — presente dalla prima idea, attraverso la progettazione, fino alla realizzazione. E crediamo che il suo potenziale serva non solo a costruire prodotti, ma anche <strong>a migliorare il mondo e la vita delle persone</strong>. Prendiamo sul serio questa responsabilità.",
      'ai.p1.title': 'COMPAGNA, NON SOSTITUTA',
      'ai.p1.text': "L'IA pensa con noi: idea, progetta, programma e testa — ma la decisione e la responsabilità restano sempre nostre.",
      'ai.p2.title': 'SPERIMENTIAMO',
      'ai.p2.text': "Ogni progetto è anche un laboratorio di IA: proviamo cosa sa fare, dove sono i suoi limiti e quale valore reale aggiunge.",
      'ai.p3.title': 'PER LE PERSONE',
      'ai.p3.text': "Usiamo la forza dell'IA per rendere i nostri prodotti più intelligenti, più accessibili e più utili — per tutti.",
      'contact.eyebrow': 'CONTATTI',
      'contact.title': 'Parliamone!',
      'contact.text': "Hai un'idea? Una domanda? O vuoi solo accarezzare Pindiborka? Scrivici senza esitare.",
      'footer.terms': 'Termini di servizio',
      'footer.privacy': 'Informativa sulla privacy'
    },

    de: {
      'meta.desc': 'Pindiborka Labs — eine unabhängige Kreativwerkstatt. Datengetriebene Werkzeuge, Spiele und Entdeckungen, damit die Welt ein bisschen besser wird.',
      'nav.projects': 'PROJEKTE',
      'nav.about': 'ÜBER UNS',
      'nav.ai': 'KI',
      'nav.contact': 'KONTAKT',
      'hero.btnProjects': 'PROJEKTE →',
      'hero.btnAbout': 'ÜBER UNS',
      'hero.scroll': 'SCROLLEN',
      'img.alt': 'Pindiborka, die Namensgeberin der Werkstatt',
      'proj.eyebrow': 'WORAN WIR ARBEITEN',
      'proj.title': 'Unsere Projekte',
      'proj.intro': 'Alle unsere Projekte entstehen aus derselben Neugier — sie brechen nur in verschiedene Richtungen auf: eines beobachtet die Märkte, eines lädt zum Spielen ein, und eines reist durch die Zeit.',
      'proj.soon': 'DEMNÄCHST →',
      'proj.warfare.sub': 'MOBILE · WORTDUELL',
      'proj.warfare.desc': 'Präge dir Wörter in einem engen Zeitfenster ein und fordere dann deine Freunde zu einem im Kopf ausgetragenen Duell heraus. Schnell, scharf, macht süchtig.',
      'proj.sss.sub': 'FINTECH · SIGNALE',
      'proj.sss.desc': 'Ein Scanner für Marktmuster und Signale — damit aus Rauschen ein Signal wird und hinter deinen Entscheidungen Daten stehen.',
      'proj.mem.sub': 'FINTECH · RADAR',
      'proj.mem.desc': 'Das Radar für Meme-Aktien: Hype, Stimmung und Bewegung an einem Ort — bevor die Masse dort ankommt.',
      'proj.disclaimer': 'Nur zu Informationszwecken. Keine Anlageberatung.',
      'proj.he.sub': 'DATENVISUALISIERUNG · GESCHICHTE',
      'proj.he.desc': 'Eine Reise über die Landkarte der Zeit: die Geschichte der Erde, interaktiv, Schicht für Schicht, Epoche für Epoche.',
      'proj.riddloc.sub': 'GPS · SCHATZSUCHE',
      'proj.riddloc.desc': 'Eine Schatzsuche in der echten Welt: Die Lösung des Rätsels verrät dein nächstes Ziel. Knacke es, geh hin — und das nächste Rätsel wartet, bis hin zum Schatz.',
      'about.eyebrow': 'ÜBER UNS',
      'about.title': 'Wir suchen das Neue.',
      'about.p1': 'Pindiborka Labs ist eine unabhängige Kreativwerkstatt. <strong>Wir entdecken und experimentieren</strong> — und landen manchmal in Sackgassen, denn auch das gehört zum Entdecken. Jedes Projekt beginnt mit derselben Frage: <strong>Wie ließe sich das ein bisschen besser machen?</strong>',
      'about.p2': 'Wir bauen Werkzeuge und Spiele, die Menschen helfen — zu lernen, zu entscheiden, zu spielen, die Welt zu verstehen. Wir wollen die Welt nicht retten. <strong>Nur ein bisschen besser machen.</strong>',
      'about.caption': 'Pindiborka — Namensgeberin, Maskottchen und unsere strengste Qualitätsprüferin 🐾',
      'about.quote': 'Was für ein Mann ist ein Mann, der die Welt nicht besser macht?',
      'about.quoteSrc': '— KÖNIGREICH DER HIMMEL (2005)',
      'about.quoteNote': 'Die Frage wurde in einen Balken der Schmiede des Films geritzt — wir haben sie uns zu eigen gemacht. Und bei uns gilt sie natürlich nicht nur für Männer, sondern für alle, die die Welt besser machen wollen.',
      'ai.eyebrow': 'KÜNSTLICHE INTELLIGENZ',
      'ai.title': 'KI ist unsere Schaffenspartnerin',
      'ai.intro': 'KI ist für uns kein Modewort, sondern <strong>ein fester Bestandteil des Schaffens</strong> — von der ersten Idee über den Entwurf bis zur Umsetzung. Und wir glauben, dass sich mit ihrem Potenzial nicht nur Produkte bauen lassen, sondern <strong>auch die Welt und das Leben der Menschen verbessern lässt</strong>. Diese Verantwortung nehmen wir ernst.',
      'ai.p1.title': 'PARTNERIN, KEIN ERSATZ',
      'ai.p1.text': 'Die KI denkt mit uns: Sie entwickelt Ideen, entwirft, programmiert und testet — doch Entscheidung und Verantwortung bleiben immer bei uns.',
      'ai.p2.title': 'WIR EXPERIMENTIEREN',
      'ai.p2.text': 'Jedes Projekt ist zugleich ein KI-Labor: Wir probieren aus, was sie kann, wo ihre Grenzen liegen und welchen echten Wert sie beisteuert.',
      'ai.p3.title': 'FÜR DIE MENSCHEN',
      'ai.p3.text': 'Wir nutzen die Kraft der KI, um unsere Produkte klüger, zugänglicher und nützlicher zu machen — für alle.',
      'contact.eyebrow': 'KONTAKT',
      'contact.title': 'Reden wir!',
      'contact.text': 'Du hast eine Idee? Eine Frage? Oder möchtest du Pindiborka einfach nur streicheln? Schreib uns einfach.',
      'footer.terms': 'Nutzungsbedingungen',
      'footer.privacy': 'Datenschutzerklärung'
    },

    ko: {
      'meta.desc': 'Pindiborka Labs — 독립 크리에이티브 스튜디오. 세상을 조금 더 낫게 만드는 데이터 기반 도구, 게임, 탐험.',
      'nav.projects': '프로젝트',
      'nav.about': '소개',
      'nav.ai': 'AI',
      'nav.contact': '연락처',
      'hero.btnProjects': '프로젝트 →',
      'hero.btnAbout': '소개',
      'hero.scroll': '스크롤',
      'img.alt': '스튜디오 이름의 주인공, Pindiborka',
      'proj.eyebrow': '지금 만들고 있는 것',
      'proj.title': '우리의 프로젝트',
      'proj.intro': '우리의 모든 프로젝트는 같은 호기심에서 태어나 서로 다른 방향으로 나아갑니다. 어떤 것은 시장을 지켜보고, 어떤 것은 함께 놀자고 손짓하며, 어떤 것은 시간을 여행합니다.',
      'proj.soon': '곧 공개 →',
      'proj.warfare.sub': '모바일 · 단어 대결',
      'proj.warfare.desc': '짧은 시간 안에 단어를 외운 뒤, 머릿속에서 벌이는 대결로 친구들에게 도전하세요. 빠르고, 짜릿하고, 중독적입니다.',
      'proj.sss.sub': '핀테크 · 시그널',
      'proj.sss.desc': '시장의 패턴과 신호를 읽는 스캐너 — 소음을 신호로 바꾸어, 당신의 결정 뒤에 데이터가 서 있도록.',
      'proj.mem.sub': '핀테크 · 레이더',
      'proj.mem.desc': '밈 주식 레이더: 하이프, 심리, 움직임을 한곳에서 — 군중이 도착하기 전에.',
      'proj.disclaimer': '정보 제공 목적으로만 제공됩니다. 투자 조언이 아닙니다.',
      'proj.he.sub': '데이터 시각화 · 역사',
      'proj.he.desc': '시간의 지도를 여행하다: 지구의 역사를 층층이, 시대별로, 인터랙티브하게.',
      'proj.riddloc.sub': 'GPS · 보물찾기',
      'proj.riddloc.desc': '현실 세계에서 펼쳐지는 보물찾기: 수수께끼를 풀면 다음 목적지가 드러납니다. 풀고, 걸어가면 다음 수수께끼가 열립니다 — 보물에 닿을 때까지.',
      'about.eyebrow': '소개',
      'about.title': '우리는 새로움을 찾습니다.',
      'about.p1': 'Pindiborka Labs는 독립 크리에이티브 스튜디오입니다. <strong>우리는 탐험하고 실험합니다</strong> — 때로는 막다른 길에 부딪히기도 하지만, 그 역시 탐험의 일부입니다. 모든 프로젝트는 같은 질문에서 시작합니다: <strong>이걸 조금 더 잘할 수는 없을까?</strong>',
      'about.p2': '우리는 사람들이 배우고, 결정하고, 놀고, 세상을 이해하도록 돕는 도구와 게임을 만듭니다. 세상을 구하려는 것이 아닙니다. <strong>조금 더 나은 곳으로 만들고 싶을 뿐입니다.</strong>',
      'about.caption': 'Pindiborka — 이름의 주인공이자 마스코트, 그리고 가장 엄격한 품질 검사관 🐾',
      'about.quote': '세상을 더 나은 곳으로 만들지 않는 자가 어찌 사람이라 하겠는가?',
      'about.quoteSrc': '— 킹덤 오브 헤븐 (2005)',
      'about.quoteNote': '이 질문은 영화 속 대장간의 들보에 새겨져 있었습니다 — 우리는 이 말을 우리의 것으로 삼았습니다. 물론 우리에게 이 질문은 남자만을 위한 것이 아닙니다. 세상을 더 낫게 만들고 싶은 모든 이를 위한 것입니다.',
      'ai.eyebrow': '인공지능',
      'ai.title': 'AI는 우리의 창작 파트너입니다',
      'ai.intro': '우리에게 AI는 유행어가 아니라 <strong>창작의 본질적인 일부</strong>입니다 — 첫 아이디어부터 설계를 거쳐 구현까지 함께합니다. 그리고 그 잠재력으로 제품을 만드는 것을 넘어 <strong>세상과 사람들의 삶을 더 낫게 만들 수 있다</strong>고 믿습니다. 우리는 이 책임을 진지하게 받아들입니다.',
      'ai.p1.title': '대체가 아닌 동반자',
      'ai.p1.text': 'AI는 우리와 함께 생각합니다: 아이디어를 내고, 설계하고, 코딩하고, 테스트합니다 — 하지만 결정과 책임은 언제나 우리의 몫입니다.',
      'ai.p2.title': '우리는 실험합니다',
      'ai.p2.text': '모든 프로젝트는 동시에 AI 실험실입니다: 무엇을 할 수 있는지, 한계는 어디인지, 어떤 진짜 가치를 더하는지 시험합니다.',
      'ai.p3.title': '사람을 위해',
      'ai.p3.text': 'AI의 힘을 제품을 더 똑똑하고, 더 접근하기 쉽고, 더 유용하게 만드는 데 씁니다 — 모두를 위해.',
      'contact.eyebrow': '연락처',
      'contact.title': '이야기해요!',
      'contact.text': '아이디어가 있나요? 궁금한 점이 있나요? 아니면 그저 Pindiborka를 쓰다듬고 싶나요? 편하게 연락 주세요.',
      'footer.terms': '이용약관',
      'footer.privacy': '개인정보 처리방침'
    },

    ja: {
      'meta.desc': 'Pindiborka Labs — 独立系クリエイティブスタジオ。世界を少しだけ良くするための、データドリブンなツール、ゲーム、探検。',
      'nav.projects': 'プロジェクト',
      'nav.about': '私たちについて',
      'nav.ai': 'AI',
      'nav.contact': 'お問い合わせ',
      'hero.btnProjects': 'プロジェクト →',
      'hero.btnAbout': '私たちについて',
      'hero.scroll': 'スクロール',
      'img.alt': 'スタジオの名前の由来、Pindiborka',
      'proj.eyebrow': '取り組んでいること',
      'proj.title': 'プロジェクト',
      'proj.intro': '私たちのプロジェクトはすべて、同じ好奇心から生まれています — ただ、進む方向がそれぞれ違うだけ。市場を見つめるもの、遊びに誘うもの、そして時間を旅するものがあります。',
      'proj.soon': '近日公開 →',
      'proj.warfare.sub': 'モバイル · 単語デュエル',
      'proj.warfare.desc': '限られた時間で単語を記憶し、頭の中で戦うデュエルで友達に挑戦しよう。速くて、鋭くて、やみつきになる。',
      'proj.sss.sub': 'フィンテック · シグナル',
      'proj.sss.desc': '市場のパターンとシグナルを読み取るスキャナー — ノイズをシグナルに変え、あなたの判断の裏にデータを。',
      'proj.mem.sub': 'フィンテック · レーダー',
      'proj.mem.desc': 'ミーム株のレーダー：ハイプ、センチメント、値動きをひとつの場所で — 群衆が押し寄せる前に。',
      'proj.disclaimer': '情報提供のみを目的としています。投資助言ではありません。',
      'proj.he.sub': 'データビジュアライゼーション · 歴史',
      'proj.he.desc': '時間の地図をめぐる旅：地球の歴史を、層ごとに、時代ごとに、インタラクティブに。',
      'proj.riddloc.sub': 'GPS · 宝探し',
      'proj.riddloc.desc': '現実世界が舞台の宝探し：謎を解くと次の目的地が明らかになります。解いて、歩いて、また次の謎へ — 宝にたどり着くまで。',
      'about.eyebrow': '私たちについて',
      'about.title': '新しいものを探して。',
      'about.p1': 'Pindiborka Labs は独立系のクリエイティブスタジオです。<strong>私たちは探検し、実験します</strong> — 時には行き止まりにぶつかることもありますが、それも探検の一部です。すべてのプロジェクトは同じ問いから始まります：<strong>これをもう少し上手くやるには？</strong>',
      'about.p2': '人々の役に立つツールやゲームをつくっています — 学ぶため、決めるため、遊ぶため、世界を理解するために。世界を救おうとは思っていません。<strong>ただ、少しだけ良くしたいのです。</strong>',
      'about.caption': 'Pindiborka — 名前の由来であり、マスコットであり、最も厳しい品質検査官 🐾',
      'about.quote': '世界をより良くしない者が、どうして人と言えようか？',
      'about.quoteSrc': '— キングダム・オブ・ヘブン (2005)',
      'about.quoteNote': 'この問いは、映画に登場する鍛冶場の梁に刻まれていたもの — 私たちはこれを自分たちの言葉にしました。もちろん、私たちにとってこの問いは男性だけのものではありません。世界をより良くしたいと願うすべての人のためのものです。',
      'ai.eyebrow': '人工知能',
      'ai.title': 'AIは私たちの創作パートナー',
      'ai.intro': '私たちにとってAIは流行語ではなく、<strong>ものづくりに欠かせない一部</strong>です — 最初のアイデアから設計、実装まで、常にそばにいます。そしてその可能性は、プロダクトを作るだけでなく、<strong>世界と人々の暮らしをより良くする</strong>ためにも使えると信じています。その責任を、私たちは真剣に受け止めています。',
      'ai.p1.title': '代役ではなく相棒',
      'ai.p1.text': 'AIは私たちと共に考えます：アイデアを出し、設計し、コードを書き、テストします — しかし決定と責任は、常に私たちのものです。',
      'ai.p2.title': '実験を続ける',
      'ai.p2.text': 'すべてのプロジェクトはAIの実験室でもあります：何ができるのか、限界はどこか、どんな本当の価値を生むのかを試しています。',
      'ai.p3.title': '人々のために',
      'ai.p3.text': 'AIの力を、プロダクトをより賢く、より使いやすく、より役立つものにするために使います — すべての人のために。',
      'contact.eyebrow': 'お問い合わせ',
      'contact.title': '話しましょう！',
      'contact.text': 'アイデアがありますか？質問が？それとも Pindiborka を撫でてみたいだけ？気軽にご連絡ください。',
      'footer.terms': '利用規約',
      'footer.privacy': 'プライバシーポリシー'
    }
  };

  var LANGS = Object.keys(I18N);
  var CJK_FONTS = {
    ko: 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600&family=Noto+Serif+KR:wght@500;600;700&display=swap',
    ja: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;600&family=Noto+Serif+JP:wght@500;600;700&display=swap'
  };
  var loadedFonts = {};

  function loadCjkFont(lang) {
    if (!CJK_FONTS[lang] || loadedFonts[lang]) return;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = CJK_FONTS[lang];
    document.head.appendChild(link);
    loadedFonts[lang] = true;
  }

  function setLang(lang) {
    if (!I18N[lang]) lang = 'en';
    var dict = I18N[lang];

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict['meta.desc']);

    document.documentElement.lang = lang;
    loadCjkFont(lang);

    var select = document.getElementById('lang-select');
    if (select && select.value !== lang) select.value = lang;
  }

  /* Alapértelmezett nyelv: angol. Csak a ?lang= URL-paraméter vagy a
     látogató korábbi kézi választása (localStorage) írhatja felül. */
  function initialLang() {
    var fromUrl = new URLSearchParams(location.search).get('lang');
    if (fromUrl && I18N[fromUrl]) return fromUrl;
    try {
      var stored = localStorage.getItem('pindiborka-lang-choice');
      if (stored && I18N[stored]) return stored;
    } catch (e) { /* private mode */ }
    return 'en';
  }

  var select = document.getElementById('lang-select');
  if (select) {
    select.addEventListener('change', function () {
      setLang(this.value);
      try { localStorage.setItem('pindiborka-lang-choice', this.value); } catch (e) { /* private mode */ }
    });
  }

  setLang(initialLang());

  /* Szekciók finom fade-in-je görgetésre */
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveals = document.querySelectorAll('.reveal');
  if (!reduced && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
})();
