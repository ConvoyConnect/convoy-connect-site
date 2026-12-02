(function () {
  'use strict';

  // ---------- Language (EN in the HTML, NL and FR here) ----------
  var NL = {
    'skip': 'Naar de inhoud',
    'nav.mission': 'Missie',
    'nav.how': 'Werkwijze',
    'nav.pilot': 'Pilot',
    'nav.why': 'Waarom het werkt',
    'nav.cta': 'Doe mee',
    'nav.donate': 'Doneer',
    'nav.menu': 'Menu',
    'hero.bold': 'Oorlog in Soedan',
    'hero.intro': 'Ruim 33 miljoen mensen in Soedan hebben hulp nodig en 13 miljoen zijn op de vlucht. Zorgposten sluiten, terwijl in Nederland bruikbare medische apparatuur wordt afgeschreven. Niet de spullen ontbreken, maar de weg ernaartoe.',
    'hero.lead': 'Convoy Connect koppelt overtollige medische apparatuur uit Nederland aan erkende humanitaire organisaties. Wij regelen en financieren het transport daartussen.',
    'hero.cta1': 'Bied apparatuur of vrachtruimte aan',
    'hero.cta2': 'Bekijk de werkwijze',
    'hero.cue': 'Scroll om de reis te volgen',
    'hero.s3': 'Met uw donatie betalen we vracht, douane en opslag, zodat medische hulp in Soedan aankomt.',
    'hero.routeTitle': 'Van punt A naar punt B.',
    'route.aTitle': 'Nederland',
    'route.a': 'Punt A: overschot bij een Nederlands ziekenhuis, leverancier of havenbedrijf',
    'route.midTitle': 'Vracht, douane, opslag',
    'route.mid': 'Door ons geregeld en betaald',
    'route.b': 'Punt B: de vrachtdeur van een erkende hulppartner',
    'route.caption': 'Route van Nederland naar Port Sudan. Convoy Connect regelt vracht, douane en opslag tussen beide punten.',
    'feature.kicker': 'In voorbereiding',
    'feature.title': 'Onze eerste zending: overtollige medische apparatuur voor Soedan',
    'feature.body': 'De humanitaire gezondheidszorg in Soedan is zwaar ondergefinancierd. In oktober 2026 had de WHO pas 23% van haar noodoproep voor Soedan binnen. Zorginstellingen kampen met tekorten aan medische apparatuur.',
    'feature.link': 'Lees over de pilot',
    'mission.title': 'Het knelpunt zijn niet de goederen, maar de logistiek.',
    'mission.p1': 'Europese ziekenhuizen, groothandels en havenbedrijven schrijven regelmatig bruikbare voorraad af. Tegelijkertijd missen hulporganisaties met een concrete vraag de middelen om het transport te betalen, dat soms duurder is dan de goederen zelf.',
    'mission.p2': 'Vrachtcapaciteit, douaneafhandeling, afstemming met de juiste ontvangende partij en financiering van de reis: in die schakel loopt hulp vast. Op die schakel richten wij ons.',
    'who.title': 'Eén aanspreekpunt voor beide kanten',
    'who.intro': 'Bedrijven met overschot versturen zelden zelf een zending naar een crisisgebied: dat kost tijd, geld en kennis van sanctie- en exportregels. Hulporganisaties kunnen het transport vaak niet betalen. Wij nemen precies dat tussenstuk over.',
    'who.tab1': 'Ziekenhuizen & leveranciers',
    'who.tab2': 'Haven- & logistieke bedrijven',
    'who.tab3': 'Hulporganisaties',
    'who.tab4': 'Donateurs',
    'who.p1Title': 'U heeft bruikbare medische apparatuur die anders wordt afgeschreven',
    'who.p1a': 'Wij noteren wat u heeft en benaderen u zodra een erkende hulporganisatie erom vraagt',
    'who.p1b': 'Voordat iets wordt verstuurd, controleren we of het werkt, compleet is en geëxporteerd mag worden',
    'who.p1c': 'Wij regelen ophalen, documenten en vracht, zonder kosten voor u',
    'who.p2Title': 'U heeft onbenutte vrachtruimte, opslag of douanecapaciteit',
    'who.p2a': 'Draag vrachtruimte, opslag of douaneafhandeling bij in natura in plaats van op factuur',
    'who.p2b': 'Help mee om medische hulp te brengen waar die het hardst nodig is',
    'who.p3Title': 'U bent een erkende organisatie met een concrete behoefte',
    'who.p3a': 'Geef aan welke apparatuur u nodig heeft; het aanbod volgt de echte vraag, niet andersom',
    'who.p3b': 'Wij dekken vracht, douanedocumenten en opslag tot aan uw vrachtdeur',
    'who.p3c': 'We versturen alleen apparatuur die getest is en aantoonbaar werkt',
    'who.p4Title': 'U wilt dat uw gift hulp verplaatst die al bestaat',
    'who.p4a': 'Met uw donatie betalen we vracht, douane en opslag, zodat medische hulp aankomt waar die het hardst nodig is',
    'who.p4b': 'Elke zending wordt gedocumenteerd, van de eerste vraag tot bevestigde aankomst',
    'who.p4c': 'We gaan de ANBI-status aanvragen, zodat giften fiscaal aftrekbaar worden',
    'how.title': 'Zes stappen, bij elke zending',
    'how.intro': 'We regelen en financieren het transport van punt A naar punt B. Elke stap documenteren we zorgvuldig.',
    'how.s1t': 'Vraag ontvangen',
    'how.s1': 'Een erkende hulporganisatie vraagt om specifieke apparatuur. We leggen vast wat er nodig is, voor welke zorginstelling en onder welke omstandigheden de apparatuur wordt gebruikt.',
    'how.s2t': 'Vraag toetsen',
    'how.s2': 'We controleren of goederen of betrokken partijen onder sancties of exportbeperkingen vallen. Ook kijken we of de partner erkend is en of het vervoer haalbaar is.',
    'how.s3t': 'Aanbod zoeken',
    'how.s3': 'Pas dan zoeken we gericht naar passende apparatuur bij ziekenhuizen, leveranciers en organisaties die gebruikte apparatuur opknappen.',
    'how.s4t': 'Match controleren',
    'how.s4': 'We controleren of de apparatuur getest is, werkt en compleet is. De partner bevestigt schriftelijk dat dit precies is wat ze nodig heeft.',
    'how.s5t': 'Afspraken maken en verzenden',
    'how.s5': 'We leggen vast wie wat regelt en betaalt. Vracht en douane regelen wij, betaald uit donaties of sponsoring.',
    'how.s6t': 'Aankomst en nazorg',
    'how.s6': 'Na aankomst bij de erkende partner rapporteren we waaraan donaties zijn besteed, evalueren we wat beter kan en gaan we zes maanden later na hoe de goederen worden gebruikt.',
    'bound.title': 'Specialist in de ontbrekende schakel',
    'bound.intro': 'We richten ons op de logistiek tussen aanbod en vraag, zodat medische hulp terechtkomt waar die het hardst nodig is.',
    'bound.doTitle': 'Wat we wél doen',
    'bound.do1': 'Concrete vraag van erkende hulporganisaties ophalen',
    'bound.do2': 'Daarvoor gericht zoeken naar overtollige voorraad en restcapaciteit bij Nederlandse bedrijven',
    'bound.do3': 'Vracht, douane en opslag financieren via donaties en sponsoring',
    'bound.dontTitle': 'Wat we niet doen',
    'bound.dont4': 'Goederen versturen zonder concrete vraag; een erkende partner bevestigt altijd vooraf schriftelijk wat nodig is',
    'bound.dont5': 'Leveren voor militair gebruik; bij elke aanwijzing daarvoor stopt de zending',
    'bound.dont3': 'Direct afleveren aan begunstigden; onze rol stopt bij de vrachtdeur van een partner',
    'pilot.title': 'Waarom we beginnen met één pilot',
    'pilot.p1': 'Hulporganisaties krijgen veel goedbedoelde aanbiedingen die niet aansluiten op wat er echt nodig is. Bij ons gaat een zending pas door als een erkende hulporganisatie bevestigt dat ze precies deze goederen nodig heeft. We versturen alleen apparatuur die getest is en aantoonbaar werkt. Elke zending toetsen we vooraf op sancties en exportregels. We vertrekken pas als het transport betaald is.',
    'pilot.p2': 'Met één zorgvuldig gedocumenteerde pilot willen we laten zien dat die aanpak werkt. We volgen de zending van ophalen tot aankomst en leggen elke stap vast: de controles, de kosten en de doorlooptijden. Pas als de eerste zending aantoonbaar is aangekomen, schalen we op.',
    'pilot.critTitle': 'Het is een succes als',
    'pilot.c1': 'De zending aantoonbaar aankomt bij de beoogde, erkende ontvanger',
    'pilot.c2': 'Het proces gedocumenteerd en herhaalbaar is: checklist, contactpersonen, doorlooptijden',
    'pilot.c3': 'Bij onze controle na zes maanden blijkt dat de apparatuur nog steeds wordt gebruikt',
    'pilot.note': 'We starten nooit een zending zonder dat de transportkosten vooraf gedekt zijn.',
    'why.title': 'Het matchmaker-model werkt elders al',
    'why.intro': 'Wij zijn nieuw, het model niet. Twee internationale organisaties laten zien wat het op schaal kan.',
    'why.airlink': 'Bundelt beschikbare luchtvrachtcapaciteit en overtollige voorraad voor meer dan 300 geverifieerde hulporganisaties, zonder eigen vloot. Zo bereikte Airlink 86 miljoen mensen.',
    'why.medshare': 'Herverdeelt overtollige medische middelen naar zorginstellingen in 121 landen. Ontvangers bestellen precies wat ze nodig hebben, zodat gedoneerde apparatuur niet ongebruikt blijft liggen.',
    'why.usTitle': 'Convoy Connect',
    'why.us': 'Brengt dat model naar Nederland, te beginnen met één goed gedocumenteerde zending naar Soedan.',
    'contact.title': 'Apparatuur, vrachtruimte of vragen?',
    'contact.intro': 'Vertel ons wat u kunt aanbieden of nodig heeft. We reageren binnen enkele werkdagen.',
    'form.name': 'Naam',
    'form.nameErr': 'Vul uw naam in, zodat we weten wie we antwoorden.',
    'form.org': 'Organisatie',
    'form.optional': '(optioneel)',
    'form.email': 'E-mail',
    'form.emailErr': 'Vul een e-mailadres in.',
    'form.type': 'Ik wil graag',
    'form.t1': 'Medische apparatuur aanbieden',
    'form.t2': 'Vrachtruimte, opslag of douaneafhandeling aanbieden',
    'form.t3': 'Een behoefte melden als hulporganisatie',
    'form.t4': 'Doneren of een zending sponsoren',
    'form.t5': 'Iets anders vragen',
    'form.msg': 'Bericht',
    'form.msgErr': 'Beschrijf kort wat u kunt aanbieden of nodig heeft.',
    'form.submit': 'Bericht versturen',
    'form.privacyPre': 'Zo gaan we met uw gegevens om:',
    'form.privacyLink': 'privacyverklaring',
    'footer.about': 'Stichting Convoy Connect is een Rotterdamse stichting in oprichting die logistiek bemiddelt tussen overtollige medische apparatuur en geaccrediteerde humanitaire organisaties.',
    'footer.aboutTitle': 'Over ons',
    'footer.tagline': 'Wat hier overbodig is, is daar levensreddend.',
    'footer.nav': 'Navigatie',
    'footer.details': 'Stichtingsgegevens',
    'footer.contact': 'Contact',
    'footer.nl': 'Nederland',
    'footer.privacy': 'Privacyverklaring',
    'footer.kvk': 'KvK-nummer: volgt',
    'footer.anbi': 'ANBI-status: volgt'
  };
  var FR = {
    'skip': 'Aller au contenu',
    'nav.mission': 'Mission',
    'nav.how': 'Méthode',
    'nav.pilot': 'Projet pilote',
    'nav.why': 'Pourquoi ça marche',
    'nav.cta': 'Participer',
    'nav.donate': 'Faire un don',
    'nav.menu': 'Menu',
    'hero.bold': 'Guerre au Soudan',
    'hero.intro': 'Plus de 33 millions de personnes ont besoin d’aide au Soudan et 13 millions ont fui leur foyer. Les centres de santé ferment, alors qu’aux Pays-Bas du matériel médical utilisable est mis au rebut. Ce ne sont pas les équipements qui manquent, mais le chemin pour les acheminer.',
    'hero.lead': 'Convoy Connect met en relation le matériel médical excédentaire des Pays-Bas avec des organisations humanitaires reconnues, et organise et finance le transport entre les deux.',
    'hero.cta1': 'Proposer du matériel ou de l’espace de fret',
    'hero.cta2': 'Découvrir notre méthode',
    'hero.cue': 'Faites défiler pour suivre le trajet',
    'hero.s3': 'Votre don finance le fret, la douane et le stockage, pour que l’aide médicale arrive au Soudan.',
    'hero.routeTitle': 'Du point A au point B.',
    'route.aTitle': 'Pays-Bas',
    'route.a': 'Point A : les surplus d’un hôpital, d’un fournisseur ou d’une entreprise portuaire néerlandais',
    'route.midTitle': 'Fret, douane, stockage',
    'route.mid': 'Organisés et payés par nous',
    'route.b': 'Point B : la porte de fret d’un partenaire humanitaire reconnu',
    'route.caption': 'Trajet des Pays-Bas à Port-Soudan. Convoy Connect organise le fret, la douane et le stockage entre les deux points.',
    'feature.kicker': 'En préparation',
    'feature.title': 'Notre premier envoi : du matériel médical excédentaire pour le Soudan',
    'feature.body': 'Les soins de santé humanitaires au Soudan sont gravement sous-financés. En octobre 2026, l’OMS n’avait reçu que 23 % de son appel d’urgence pour le Soudan. Les établissements de santé manquent d’équipements médicaux.',
    'feature.link': 'En savoir plus sur le projet pilote',
    'mission.title': 'Le problème, ce ne sont pas les biens, mais la logistique.',
    'mission.p1': 'Les hôpitaux, grossistes et entreprises portuaires européens mettent régulièrement au rebut des stocks encore utilisables. Dans le même temps, les organisations humanitaires qui ont un besoin concret n’ont pas les moyens de payer le transport, parfois plus coûteux que les biens eux-mêmes.',
    'mission.p2': 'Capacité de fret, dédouanement, coordination avec le bon destinataire et financement du voyage : c’est à ce maillon que l’aide se bloque. C’est sur ce maillon que nous nous concentrons.',
    'who.title': 'Un seul interlocuteur pour les deux côtés',
    'who.intro': 'Les entreprises qui ont des surplus envoient rarement elles-mêmes un chargement vers une zone de crise : cela demande du temps, de l’argent et une connaissance des règles de sanctions et d’exportation. Les organisations humanitaires, elles, ne peuvent souvent pas payer le transport. Nous prenons en charge précisément ce maillon intermédiaire.',
    'who.tab1': 'Hôpitaux et fournisseurs',
    'who.tab2': 'Entreprises portuaires et logistiques',
    'who.tab3': 'Organisations humanitaires',
    'who.tab4': 'Donateurs',
    'who.p1Title': 'Vous disposez de matériel médical utilisable qui serait sinon mis au rebut',
    'who.p1a': 'Nous notons ce que vous avez et vous contactons dès qu’une organisation humanitaire reconnue en fait la demande',
    'who.p1b': 'Avant tout envoi, nous vérifions qu’il fonctionne, qu’il est complet et qu’il peut être exporté',
    'who.p1c': 'Nous organisons l’enlèvement, les documents et le fret, sans frais pour vous',
    'who.p2Title': 'Vous disposez d’espace de fret, de stockage ou de capacité douanière inutilisés',
    'who.p2a': 'Contribuez en nature avec de l’espace de fret, du stockage ou du dédouanement, plutôt que sur facture',
    'who.p2b': 'Aidez à acheminer l’aide médicale là où elle est le plus nécessaire',
    'who.p3Title': 'Vous êtes une organisation reconnue avec un besoin concret',
    'who.p3a': 'Indiquez le matériel dont vous avez besoin ; l’offre suit la demande réelle, et non l’inverse',
    'who.p3b': 'Nous prenons en charge le fret, les documents douaniers et le stockage jusqu’à votre porte de fret',
    'who.p3c': 'Nous n’envoyons que du matériel testé dont le bon fonctionnement est prouvé',
    'who.p4Title': 'Vous voulez que votre don achemine une aide qui existe déjà',
    'who.p4a': 'Votre don paie le fret, la douane et le stockage, pour que l’aide médicale arrive là où elle est le plus nécessaire',
    'who.p4b': 'Chaque envoi est documenté, de la première demande à l’arrivée confirmée',
    'who.p4c': 'Nous allons demander le statut ANBI néerlandais, afin que les dons deviennent fiscalement déductibles',
    'how.title': 'Six étapes, pour chaque envoi',
    'how.intro': 'Nous organisons et finançons le transport du point A au point B. Nous documentons soigneusement chaque étape.',
    'how.s1t': 'Recevoir la demande',
    'how.s1': 'Une organisation humanitaire reconnue demande un équipement précis. Nous consignons ce qui est nécessaire, pour quel établissement de santé et dans quelles conditions il sera utilisé.',
    'how.s2t': 'Vérifier la demande',
    'how.s2': 'Nous vérifions si les biens ou les parties concernées sont soumis à des sanctions ou à des restrictions à l’exportation. Nous vérifions aussi que le partenaire est reconnu et que le transport est réalisable.',
    'how.s3t': 'Chercher l’offre',
    'how.s3': 'Ensuite seulement, nous recherchons l’équipement adapté auprès d’hôpitaux, de fournisseurs et d’organisations qui remettent en état du matériel d’occasion.',
    'how.s4t': 'Contrôler la correspondance',
    'how.s4': 'Nous vérifions que l’équipement est testé, fonctionne et est complet. Le partenaire confirme par écrit que c’est exactement ce dont il a besoin.',
    'how.s5t': 'Accords et expédition',
    'how.s5': 'Nous consignons qui organise et paie quoi. Nous organisons le fret et la douane, financés par des dons ou du parrainage.',
    'how.s6t': 'Arrivée et suivi',
    'how.s6': 'Après l’arrivée chez le partenaire reconnu, nous rendons compte de l’utilisation des dons, évaluons ce qui peut être amélioré et vérifions six mois plus tard comment le matériel est utilisé.',
    'bound.title': 'Spécialistes du maillon manquant',
    'bound.intro': 'Nous nous concentrons sur la logistique entre l’offre et la demande, pour que l’aide médicale arrive là où elle est le plus nécessaire.',
    'bound.doTitle': 'Ce que nous faisons',
    'bound.do1': 'Recueillir les demandes concrètes d’organisations humanitaires reconnues',
    'bound.do2': 'Rechercher ensuite, auprès d’entreprises néerlandaises, les surplus de stock et les capacités disponibles qui y répondent',
    'bound.do3': 'Financer le fret, la douane et le stockage grâce aux dons et au parrainage',
    'bound.dontTitle': 'Ce que nous ne faisons pas',
    'bound.dont4': 'Envoyer des biens sans demande concrète ; un partenaire reconnu confirme toujours par écrit ce dont il a besoin',
    'bound.dont5': 'Livrer pour un usage militaire ; tout indice en ce sens arrête l’envoi',
    'bound.dont3': 'Livrer directement aux bénéficiaires ; notre rôle s’arrête à la porte de fret d’un partenaire',
    'pilot.title': 'Pourquoi nous commençons par un seul projet pilote',
    'pilot.p1': 'Les organisations humanitaires reçoivent beaucoup d’offres bien intentionnées qui ne correspondent pas aux besoins réels. Chez nous, un envoi n’a lieu que lorsqu’une organisation humanitaire reconnue confirme avoir besoin exactement de ces biens. Nous n’envoyons que du matériel testé dont le bon fonctionnement est prouvé, contrôlons chaque envoi au préalable au regard des sanctions et des règles d’exportation, et ne partons que lorsque le transport est payé.',
    'pilot.p2': 'Avec un seul projet pilote soigneusement documenté, nous voulons montrer que cette approche fonctionne. Nous suivons l’envoi de l’enlèvement à l’arrivée et consignons chaque étape : les contrôles, les coûts et les délais. Ce n’est qu’une fois l’arrivée du premier envoi prouvée que nous passerons à plus grande échelle.',
    'pilot.critTitle': 'C’est une réussite si',
    'pilot.c1': 'L’envoi arrive, de façon prouvée, chez le destinataire reconnu prévu',
    'pilot.c2': 'Le processus est documenté et reproductible : liste de contrôle, contacts, délais',
    'pilot.c3': 'Notre contrôle après six mois montre que le matériel est toujours utilisé',
    'pilot.note': 'Nous ne lançons jamais un envoi sans que les frais de transport soient couverts à l’avance.',
    'why.title': 'Le modèle de mise en relation fonctionne déjà ailleurs',
    'why.intro': 'Nous sommes nouveaux, le modèle ne l’est pas. Deux organisations internationales montrent ce qu’il permet à grande échelle.',
    'why.airlink': 'Réunit la capacité de fret aérien disponible et les surplus de stock au profit de plus de 300 organisations humanitaires vérifiées, sans flotte propre. Airlink a ainsi atteint 86 millions de personnes.',
    'why.medshare': 'Redistribue des fournitures médicales excédentaires à des établissements de santé dans 121 pays. Les destinataires commandent exactement ce dont ils ont besoin, pour que le matériel donné ne reste pas inutilisé.',
    'why.usTitle': 'Convoy Connect',
    'why.us': 'Apporte ce modèle aux Pays-Bas, en commençant par un envoi bien documenté vers le Soudan.',
    'contact.title': 'Du matériel, de l’espace de fret ou des questions ?',
    'contact.intro': 'Dites-nous ce que vous pouvez proposer ou ce dont vous avez besoin. Nous répondons sous quelques jours ouvrables.',
    'form.name': 'Nom',
    'form.nameErr': 'Indiquez votre nom, pour que nous sachions à qui répondre.',
    'form.org': 'Organisation',
    'form.optional': '(facultatif)',
    'form.email': 'E-mail',
    'form.emailErr': 'Indiquez une adresse e-mail.',
    'form.type': 'Je souhaite',
    'form.t1': 'Proposer du matériel médical',
    'form.t2': 'Proposer de l’espace de fret, du stockage ou du dédouanement',
    'form.t3': 'Signaler un besoin en tant qu’organisation humanitaire',
    'form.t4': 'Faire un don ou parrainer un envoi',
    'form.t5': 'Poser une autre question',
    'form.msg': 'Message',
    'form.msgErr': 'Décrivez brièvement ce que vous pouvez proposer ou ce dont vous avez besoin.',
    'form.submit': 'Envoyer le message',
    'form.privacyPre': 'Ce que nous faisons de vos données :',
    'form.privacyLink': 'déclaration de confidentialité',
    'footer.about': 'La Stichting Convoy Connect est une fondation en cours de création, basée à Rotterdam, qui fait le lien logistique entre le matériel médical excédentaire et des organisations humanitaires accréditées.',
    'footer.aboutTitle': 'À propos',
    'footer.tagline': 'Ce qui est superflu ici sauve des vies là-bas.',
    'footer.nav': 'Navigation',
    'footer.details': 'Informations sur la fondation',
    'footer.contact': 'Contact',
    'footer.nl': 'Pays-Bas',
    'footer.privacy': 'Déclaration de confidentialité',
    'footer.kvk': 'Numéro KvK (Chambre de commerce) : à venir',
    'footer.anbi': 'Statut ANBI : à venir'
  };
  var STATUS = {
    en: { opening: 'Your email app is opening with the message ready to send.', invalid: 'Some fields need attention. Check the messages below each field.',
          sending: 'Sending your message…', sent: 'Thank you. Your message has been sent. We\u2019ll get back to you within a few working days.', failed: 'Your message could not be sent. Please email us at info@convoyconnect.nl.' },
    nl: { opening: 'Uw e-mailprogramma opent met het bericht klaar om te versturen.', invalid: 'Enkele velden hebben aandacht nodig. Bekijk de meldingen onder de velden.',
          sending: 'Uw bericht wordt verstuurd…', sent: 'Bedankt. Uw bericht is verstuurd. We reageren binnen enkele werkdagen.', failed: 'Het versturen is niet gelukt. Mail ons op info@convoyconnect.nl.' },
    fr: { opening: 'Votre messagerie s\u2019ouvre avec le message prêt à être envoyé.', invalid: 'Certains champs demandent votre attention. Consultez les messages sous chaque champ.',
          sending: 'Envoi de votre message…', sent: 'Merci. Votre message a été envoyé. Nous répondons sous quelques jours ouvrables.', failed: 'L\u2019envoi n\u2019a pas abouti. Écrivez-nous à info@convoyconnect.nl.' }
  };

  var nodes = document.querySelectorAll('[data-i18n]');
  var EN = {};
  nodes.forEach(function (el) { EN[el.dataset.i18n] = el.innerHTML; });
  var current = 'en';

  function setLang(lang) {
    current = lang;
    var dict = lang === 'nl' ? NL : lang === 'fr' ? FR : EN;
    nodes.forEach(function (el) {
      var key = el.dataset.i18n;
      if (dict[key] != null) el[lang === 'en' ? 'innerHTML' : 'textContent'] = dict[key];
    });
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-href-' + lang + ']').forEach(function (a) { a.setAttribute('href', a.getAttribute('data-href-' + lang)); });
    document.dispatchEvent(new Event('cc:lang'));
    document.querySelectorAll('.lang__btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    var cur = document.querySelector('.lang-menu__current');
    if (cur) cur.textContent = lang.toUpperCase();
  }

  // Language dropdown
  var langBtn = document.querySelector('.lang-menu__btn');
  var langList = document.getElementById('lang-list');
  function setLangMenu(open) {
    langList.hidden = !open;
    langBtn.setAttribute('aria-expanded', String(open));
  }
  langBtn.addEventListener('click', function () { setLangMenu(langList.hidden); });
  document.addEventListener('click', function (e) {
    if (!langList.hidden && !e.target.closest('.lang-menu')) setLangMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !langList.hidden) { setLangMenu(false); langBtn.focus(); }
  });
  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.addEventListener('click', function () {
      setLang(b.dataset.lang);
      // Remember only a choice the visitor made, and only for this browser session
      // (strictly necessary storage: exempt under art. 11.7a lid 3 Telecommunicatiewet)
      try { sessionStorage.setItem('cc-lang', b.dataset.lang); } catch (e) {}
      setLangMenu(false); langBtn.focus();
    });
  });
  var saved = null;
  try { saved = sessionStorage.getItem('cc-lang'); } catch (e) {}
  // Older versions kept the choice permanently; remove that copy
  try { localStorage.removeItem('cc-lang'); } catch (e) {}
  var browserLang = (navigator.language || '').slice(0, 2).toLowerCase();
  var startLang = saved || browserLang;
  if (startLang === 'nl' || startLang === 'fr') setLang(startLang);

  // ---------- Logo: reload the page from the top ----------
  // Drops any #section from the address and stops the browser restoring the old scroll position
  document.querySelector('.site-header .brand').addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // keep "open in new tab"
    e.preventDefault();
    try { history.scrollRestoration = 'manual'; } catch (err) {}
    window.scrollTo(0, 0);
    window.location.href = window.location.pathname;
  });

  // ---------- Header: scrolled state + mobile menu ----------
  var header = document.querySelector('.site-header');
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 4); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  function closeNav() { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeNav(); toggle.focus(); }
  });

  // Highlight the section currently in view
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__list a'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s); });
  }

  // ---------- Tabs (WAI-ARIA pattern) ----------
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      selectTab(tabs[(next + tabs.length) % tabs.length], true);
    });
  });

  // ---------- Contact form: validate, then send it through our own Google Workspace (Apps Script) ----------
  // FORM_ENDPOINT is the web app address of the Apps Script in the Workspace account of info@convoyconnect.nl.
  // Left empty, the form falls back to opening a pre-filled email in the visitor's own email program.
  var FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzDSdttYWJJOmd1ytHzUqFTnBrArne_716JaqKQdlLB6Yjwp4E_3jXgWln7bDxQZjwF3w/exec';
  // Buttons like "Donate" jump to the form with the matching request type chosen
  document.querySelectorAll('[data-form-type]').forEach(function (link) {
    link.addEventListener('click', function () {
      document.getElementById('f-type').selectedIndex = parseInt(link.dataset.formType, 10);
    });
  });
  var form = document.getElementById('contact-form');
  var status = form.querySelector('.form__status');
  var rules = {
    'f-name': function (v) { return v.trim().length > 0; },
    'f-email': function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
    'f-msg': function (v) { return v.trim().length > 0; }
  };
  function check(id) {
    var input = document.getElementById(id);
    var ok = rules[id](input.value);
    input.setAttribute('aria-invalid', String(!ok));
    document.getElementById(id + '-err').hidden = ok;
    return ok;
  }
  Object.keys(rules).forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener('blur', function () { if (input.value) check(id); });
    input.addEventListener('input', function () { if (input.getAttribute('aria-invalid') === 'true') check(id); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).filter(function (id) { return !check(id); });
    if (bad.length) {
      status.textContent = STATUS[current].invalid;
      document.getElementById(bad[0]).focus();
      return;
    }
    var f = form.elements;
    if (!FORM_ENDPOINT) {
      var subject = f.type.value + ' | ' + f.name.value + (f.organisation.value ? ' (' + f.organisation.value + ')' : '');
      var body = f.message.value + '\n\n' + f.name.value + '\n' + (f.organisation.value ? f.organisation.value + '\n' : '') + f.email.value;
      status.textContent = STATUS[current].opening;
      window.location.href = 'mailto:info@convoyconnect.nl?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      return;
    }
    var button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.textContent = STATUS[current].sending;
    var data = new URLSearchParams();
    ['name', 'organisation', 'email', 'type', 'message', 'website'].forEach(function (k) { data.append(k, f[k].value); });
    fetch(FORM_ENDPOINT, { method: 'POST', body: data })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.fout || 'failed');
        status.textContent = STATUS[current].sent;
        form.reset();
      })
      .catch(function () { status.textContent = STATUS[current].failed; })
      .then(function () { button.disabled = false; });
  });

  // ---------- Video hero: scroll position picks the frame ----------
  var hero = document.querySelector('.vhero');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (hero && !reduce.matches) {
    var FRAMES = 110;
    var canvas = hero.querySelector('.vhero__canvas');
    var ctx = canvas.getContext('2d');
    var panels = Array.prototype.slice.call(hero.querySelectorAll('.vhero__panel'));
    var bar = hero.querySelector('.vhero__progress');
    var imgs = new Array(FRAMES);
    var shown = -1, frameGoal = 0, frameAt = 0, ticking = false;

    hero.classList.remove('is-static');

    function src(i) { return 'hero/hero-' + String(i).padStart(3, '0') + '.webp'; }
    // Load coarse frames first (every 8th), then fill in, so scrubbing works early
    var order = [];
    [8, 4, 2, 1].forEach(function (step) {
      for (var i = 0; i < FRAMES; i += step) if (order.indexOf(i) < 0) order.push(i);
    });
    var next = 0;
    function loadMore() {
      if (next >= order.length) return;
      var i = order[next++], img = new Image();
      img.decoding = 'async';
      img.onload = function () { imgs[i] = img; if (Math.abs(i - frameAt) < 2 || shown < 0) draw(true); loadMore(); };
      img.onerror = loadMore;
      img.src = src(i);
    }
    for (var k = 0; k < 4; k++) loadMore();

    function nearestLoaded(i) {
      for (var d = 0; d < FRAMES; d++) {
        if (imgs[i - d]) return i - d;
        if (imgs[i + d]) return i + d;
      }
      return -1;
    }

    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      shown = -1; draw(true);
    }

    function paint(img, alpha) {
      var cw = canvas.width, ch = canvas.height;
      var s = Math.max(cw / img.width, ch / img.height);   // object-fit: cover
      var w = img.width * s, h = img.height * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      ctx.globalAlpha = 1;
    }

    // Draw the frame at `frameAt`, blending the next frame in by the fractional part
    // so slow scrolling moves smoothly instead of stepping from frame to frame
    function draw(force) {
      var key = Math.round(frameAt * 20);
      if (key === shown && !force) return;
      var a = Math.floor(frameAt), t = frameAt - a;
      if (imgs[a] && (t < 0.05 || !imgs[a + 1])) {
        paint(imgs[a], 1);
      } else if (imgs[a] && imgs[a + 1]) {
        paint(imgs[a], 1);
        paint(imgs[a + 1], t);
      } else {
        var i = nearestLoaded(Math.round(frameAt));
        if (i < 0) return;
        paint(imgs[i], 1);
      }
      shown = key;
    }

    var stage = hero.querySelector('.vhero__stage');
    // the header's compact (scrolled) height, which is where the stage pins
    var headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 76;

    // 0 when the hero reaches the header, 1 when the pinned stage is about to scroll away
    function progress() {
      var span = hero.offsetHeight - stage.offsetHeight;
      return Math.min(1, Math.max(0, (headerH - hero.getBoundingClientRect().top) / span));
    }

    // Panel opacity: fades over 6% of the scroll at each edge; the first panel starts
    // fully visible and the last one stays visible at the end
    var EDGE = 0.06;
    function opacity(p, from, to) {
      if (p < from || p > to) return 0;
      var fadeIn = from === 0 ? 1 : (p - from) / EDGE;
      var fadeOut = to > 1 ? 1 : (to - p) / EDGE;
      return Math.min(1, fadeIn, fadeOut);
    }

    var lastP = -1;
    function update() {
      var p = progress();
      if (p === lastP) return; // e.g. scrolled past the hero: nothing to redo
      lastP = p;
      frameGoal = p * (FRAMES - 1);
      bar.style.setProperty('--p', p.toFixed(4));
      panels.forEach(function (el) {
        var o = opacity(p, parseFloat(el.dataset.from), parseFloat(el.dataset.to));
        el.style.setProperty('--o', o.toFixed(3));
        el.classList.toggle('is-on', o > 0.05);
      });
      if (!ticking) { ticking = true; requestAnimationFrame(tick); }
    }

    // Ease toward the frameGoal frame so fast scrolls still look like smooth footage
    function tick() {
      frameAt += (frameGoal - frameAt) * 0.2;
      if (Math.abs(frameGoal - frameAt) < 0.01) frameAt = frameGoal;
      draw(false);
      if (frameAt !== frameGoal) requestAnimationFrame(tick); else ticking = false;
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', size);
    reduce.addEventListener && reduce.addEventListener('change', function (e) { if (e.matches) location.reload(); });
    size(); update();
  }

  // ---------- Benchmark figures: count up once they scroll into view ----------
  var figures = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
  function formatFigure(el, value) {
    var dec = parseInt(el.dataset.decimals || '0', 10);
    var text = value.toFixed(dec);
    if (document.documentElement.lang !== 'en') text = text.replace('.', ',');
    el.textContent = text + (el.dataset.suffix || '');
  }
  function countUp(el) {
    var end = parseFloat(el.dataset.count), start = null, DURATION = 2500;
    el.dataset.done = 'running';
    function step(now) {
      if (start === null) start = now;
      var t = Math.min(1, (now - start) / DURATION);
      var eased = 1 - Math.pow(1 - t, 3);            // ease-out: fast start, gentle landing
      formatFigure(el, end * eased);
      if (t < 1) requestAnimationFrame(step); else el.dataset.done = 'yes';
    }
    requestAnimationFrame(step);
  }
  if (figures.length && !reduce.matches && 'IntersectionObserver' in window) {
    figures.forEach(function (el) { formatFigure(el, 0); });
    var fo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        countUp(en.target);
        fo.unobserve(en.target);
      });
    }, { threshold: 0.6 });
    figures.forEach(function (el) { fo.observe(el); });
  } else {
    figures.forEach(function (el) { formatFigure(el, parseFloat(el.dataset.count)); });
  }
  // keep the decimal separator in step with the language switch
  document.addEventListener('cc:lang', function () {
    figures.forEach(function (el) {
      if (el.dataset.done === 'yes' || !el.dataset.done) {
        formatFigure(el, el.dataset.done === 'yes' || reduce.matches ? parseFloat(el.dataset.count) : 0);
      }
    });
  });

  // ---------- Route diagram: the red line follows the scroll, both ways ----------
  var route = document.querySelector('.route');
  if (route && !reduce.matches) {
    var line = route.querySelector('.route__path--live');
    var routeTicking = false;
    route.classList.add('is-live');

    // 0 once the diagram's top has risen to 72% of the screen height,
    // 1 when its bottom reaches 68% (78% on desktop, so the line arrives a little sooner there)
    var wide = window.matchMedia('(min-width: 1024px)');
    function routeProgress() {
      var r = route.getBoundingClientRect(), vh = window.innerHeight;
      var start = vh * 0.72, end = vh * (wide.matches ? 0.78 : 0.68);
      return Math.min(1, Math.max(0, (start - r.top) / (r.height + start - end)));
    }
    // The line eases toward the scroll position instead of jumping to it,
    // so fast scrolls (big jumps per frame) still draw smoothly
    var routeGoal = routeProgress(), routeAt = routeGoal;
    function paintRoute() {
      line.style.strokeDashoffset = (1 - routeAt).toFixed(4);
      route.classList.toggle('reach-mid', routeAt > 0.5);
      route.classList.toggle('reach-b', routeAt > 0.97);
    }
    function routeTick() {
      routeAt += (routeGoal - routeAt) * 0.22;
      if (Math.abs(routeGoal - routeAt) < 0.001) routeAt = routeGoal;
      paintRoute();
      if (routeAt !== routeGoal) requestAnimationFrame(routeTick); else routeTicking = false;
    }
    function onRouteScroll() {
      routeGoal = routeProgress();
      if (!routeTicking && routeGoal !== routeAt) { routeTicking = true; requestAnimationFrame(routeTick); }
    }
    window.addEventListener('scroll', onRouteScroll, { passive: true });
    window.addEventListener('resize', onRouteScroll);
    paintRoute();
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
