"""Builds the privacy statement in Dutch, English and French.

Usage: python3 tools/legal-pages-generator.py .

The content follows Articles 13 and 14 GDPR and is limited to what Convoy Connect actually does:
email/phone contact (via Google Workspace), approaching contact persons ourselves to find
equipment (sources: the organisation's website or our network) and website hosting (GitHub Pages).
Update it before anything new starts (donations, shipments, a newsletter, analytics, ...).
"""
import os, sys
OUT = sys.argv[1]

UPDATED = {'nl': '3 december 2026', 'en': '3 December 2026', 'fr': '3 décembre 2026'}
SLUG = {'nl': 'privacyverklaring.html', 'en': 'privacy-statement.html', 'fr': 'declaration-de-confidentialite.html'}
LANGNAME = {'nl': 'Nederlands', 'en': 'English', 'fr': 'Français'}

ADDRESS = 'Coolhaven 222C<br>3024 AN Rotterdam'
MAIL = '<a href="mailto:info@convoyconnect.nl">info@convoyconnect.nl</a>'
PHONE = '<a href="tel:+31624546910">+31 6 24546910</a>'
GOOGLE_TERMS = 'https://cloud.google.com/terms/data-processing-addendum'
GITHUB_PRIVACY = 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement'
AP = {'nl': 'https://autoriteitpersoonsgegevens.nl', 'en': 'https://www.autoriteitpersoonsgegevens.nl/en', 'fr': 'https://www.autoriteitpersoonsgegevens.nl/en'}

UI = {
  'nl': dict(title='Privacyverklaring', desc='Privacyverklaring van Stichting Convoy Connect (in oprichting).', skip='Naar de inhoud',
             home='Naar de homepage', brand='Convoy Connect, naar de homepage', updated='Laatst bijgewerkt:'),
  'en': dict(title='Privacy statement', desc='Privacy statement of Stichting Convoy Connect (in formation).', skip='Skip to content',
             home='Back to the homepage', brand='Convoy Connect, to the homepage', updated='Last updated:'),
  'fr': dict(title='Déclaration de confidentialité', desc='Déclaration de confidentialité de la Stichting Convoy Connect (en cours de constitution).', skip='Aller au contenu',
             home='Retour à l’accueil', brand='Convoy Connect, vers l’accueil', updated='Dernière mise à jour :'),
}

BODY = {}

BODY['nl'] = f'''
      <h2>Wie is verantwoordelijk</h2>
      <p>Stichting Convoy Connect is in oprichting. Totdat de stichting bij de notaris is opgericht, is Jonne Brandligt, de oprichter, verantwoordelijk voor de verwerking van de persoonsgegevens in deze verklaring.</p>
      <p>{ADDRESS}<br>E-mail: {MAIL}<br>Telefoon: {PHONE}</p>

      <h2>Als u contact met ons opneemt</h2>
      <p>Als u ons mailt, belt of het contactformulier op deze website gebruikt, verwerken wij de gegevens die u ons daarbij geeft: uw naam, de naam van uw organisatie, uw e-mailadres of telefoonnummer, het onderwerp dat u kiest en de inhoud van uw bericht. Het contactformulier stuurt uw bericht via Google Apps Script als e-mail naar onze mailbox. Apps Script is een onderdeel van onze Google Workspace. Het formulier slaat zelf niets op.</p>
      <p><strong>Doel en grondslag.</strong> Wij gebruiken deze gegevens om uw vraag of aanbod te beantwoorden en, als u dat wilt, een samenwerking voor te bereiden. Biedt u goederen aan waarvoor nog geen vraag is, dan noteren wij uw aanbod. Komt er later een passende vraag, dan nemen wij contact met u op. Dat doen wij op basis van ons gerechtvaardigd belang (artikel 6, lid 1, onder f, AVG): wij willen vragen en aanbiedingen van zorginstellingen, leveranciers, logistieke partners, hulporganisaties en donateurs kunnen afhandelen om het doel van de stichting te bereiken. U kunt bij ons opvragen hoe wij dit belang hebben afgewogen tegen uw privacy.</p>
      <p><strong>Verplicht?</strong> U bent niet verplicht ons gegevens te geven. Zonder e-mailadres of telefoonnummer kunnen wij u alleen niet antwoorden.</p>
      <p><strong>Bewaartermijn.</strong> Hoe lang wij uw gegevens bewaren, hangt af van waarover ons contact gaat:</p>
      <ul>
        <li>Stelt u een vraag, dan verwijderen wij uw e-mails, berichten en contactgegevens uiterlijk één jaar na ons laatste contact met u.</li>
        <li>Biedt u goederen aan waarvoor nog geen vraag is, dan bewaren wij uw aanbod en contactgegevens uiterlijk twee jaar na ons laatste contact met u. Komt er in die tijd geen passende vraag, dan verwijderen wij ze.</li>
        <li>Werken wij samen aan een zending, dan bewaren wij uw contactgegevens tot zeven jaar na die zending. Zo lang bewaren wij ook de stukken van elke zending.</li>
      </ul>
      <p><strong>Ontvanger.</strong> Onze e-mail en het contactformulier lopen via Google Workspace. Ook de lijst waarin wij aanbod en contactpersonen bijhouden, staat in onze Google Workspace. Google verwerkt de e-mails in onze opdracht, op basis van een verwerkersovereenkomst. Google kan de e-mails ook buiten de Europese Economische Ruimte (EER) verwerken, onder meer in de Verenigde Staten. Voor de Verenigde Staten geldt het adequaatheidsbesluit van de Europese Commissie voor het EU-VS Data Privacy Framework, waaronder Google LLC is gecertificeerd. Voor andere landen buiten de EER zonder adequaatheidsbesluit gelden de standaardcontractbepalingen van de Europese Commissie. Die standaardcontractbepalingen maken deel uit van de <a href="{GOOGLE_TERMS}" rel="noopener">verwerkersvoorwaarden van Google</a>.</p>

      <h2>Als wij u benaderen</h2>
      <p>Wij zoeken gericht naar apparatuur die een hulporganisatie nodig heeft. Daarvoor benaderen wij soms zelf contactpersonen bij ziekenhuizen, leveranciers en andere organisaties. Wij verwerken dan uw naam, uw functie, de naam van uw organisatie, uw zakelijke e-mailadres en uw zakelijke telefoonnummer. Wij noteren ook wat uw organisatie eventueel kan aanbieden.</p>
      <p><strong>Bron.</strong> Wij hebben deze gegevens van de website van uw organisatie, een openbare bron, of van iemand uit ons netwerk die u als contactpersoon heeft genoemd. Op uw verzoek vertellen wij u van wie.</p>
      <p><strong>Hoe wij u benaderen.</strong> Wij bellen uw organisatie of mailen naar een adres dat uw organisatie bekendmaakt voor aanbod of donaties. Bij het eerste contact wijzen wij u op deze privacyverklaring en op uw recht van bezwaar.</p>
      <p><strong>Doel en grondslag.</strong> Wij gebruiken deze gegevens om te vragen of uw organisatie apparatuur heeft die een hulporganisatie nodig heeft. Als u dat wilt, bereiden wij daarna een samenwerking voor. Dat doen wij op basis van ons gerechtvaardigd belang (artikel 6, lid 1, onder f, AVG): wij willen voor elke vraag van een hulporganisatie passende apparatuur kunnen vinden. U kunt bij ons opvragen hoe wij dit belang hebben afgewogen tegen uw privacy.</p>
      <p><strong>Bewaartermijn.</strong> Hoe lang wij uw gegevens bewaren, hangt af van wat er na ons contact gebeurt:</p>
      <ul>
        <li>Komt er geen samenwerking, dan verwijderen wij uw gegevens uiterlijk twee jaar na ons laatste contact met u.</li>
        <li>Werken wij samen aan een zending, dan bewaren wij uw contactgegevens tot zeven jaar na die zending.</li>
        <li>Maakt u bezwaar, dan bewaren wij alleen uw naam en de naam van uw organisatie, zodat wij u niet opnieuw benaderen. De rest verwijderen wij.</li>
      </ul>
      <p><strong>Ontvanger.</strong> Onze e-mail en de lijst waarin wij aanbod en contactpersonen bijhouden, staan in onze Google Workspace. Voor Google en de doorgifte buiten de EER geldt hetzelfde als hierboven bij ‘Als u contact met ons opneemt’.</p>

      <h2>Als u onze website bezoekt</h2>
      <p>Onze website wordt gehost door GitHub (GitHub Pages). Om de website naar uw browser te sturen, heeft GitHub uw IP-adres nodig, want zonder IP-adres kunt u de website niet bezoeken. Bij elk bezoek legt GitHub uw IP-adres vast om de website en de dienst te beveiligen. Dat gebeurt ook als uw e-mailprogramma het logo in onze e-mails van onze website laadt. Wij kunnen deze gegevens niet inzien. GitHub is er zelf verantwoordelijk voor en bepaalt zelf hoe lang het ze bewaart; zie de <a href="{GITHUB_PRIVACY}" rel="noopener">privacyverklaring van GitHub</a>. GitHub verwerkt gegevens onder meer in de Verenigde Staten en is gecertificeerd onder het EU-VS Data Privacy Framework.</p>
      <p>Wij hosten onze website bij GitHub op basis van ons gerechtvaardigd belang (artikel 6, lid 1, onder f, AVG): een website die betrouwbaar bereikbaar en beveiligd is.</p>

      <h2>Uw rechten</h2>
      <p>U hebt het recht ons te vragen om:</p>
      <ul>
        <li><strong>inzage:</strong> welke gegevens wij van u hebben en wat wij ermee doen;</li>
        <li><strong>rectificatie:</strong> het verbeteren van onjuiste of onvolledige gegevens;</li>
        <li><strong>wissing:</strong> het verwijderen van uw gegevens;</li>
        <li><strong>beperking:</strong> het tijdelijk stoppen van de verwerking, bijvoorbeeld terwijl wij uw bezwaar of de juistheid van uw gegevens beoordelen.</li>
      </ul>
      <p>Het recht op overdraagbaarheid van gegevens geldt hier niet, omdat wij uw gegevens niet verwerken op basis van toestemming of een overeenkomst.</p>
      <p>Stuur uw verzoek naar {MAIL}.</p>

      <h2>Recht van bezwaar</h2>
      <p>U kunt op elk moment bezwaar maken tegen de verwerking van uw gegevens op basis van ons gerechtvaardigd belang, om redenen die verband houden met uw specifieke situatie. Wij stoppen dan met de verwerking, tenzij wij dwingende gerechtvaardigde gronden hebben die zwaarder wegen dan uw belangen, rechten en vrijheden, of de gegevens nodig hebben om een rechtsvordering in te stellen, uit te oefenen of te onderbouwen (artikel 21 AVG). Stuur uw bezwaar naar {MAIL}.</p>

      <h2>Klacht</h2>
      <p>U hebt het recht een klacht in te dienen bij een toezichthoudende autoriteit. In Nederland is dat de <a href="{AP['nl']}" rel="noopener">Autoriteit Persoonsgegevens</a>.</p>'''

BODY['en'] = f'''
      <h2>Who is responsible</h2>
      <p>Stichting Convoy Connect is a foundation in formation. Until the foundation has been established before a notary, its founder Jonne Brandligt is responsible for the processing of the personal data described in this statement.</p>
      <p>{ADDRESS}<br>The Netherlands<br>Email: {MAIL}<br>Phone: {PHONE}</p>

      <h2>When you contact us</h2>
      <p>When you email or call us, or use the contact form on this website, we process the information you give us: your name, the name of your organisation, your email address or phone number, the subject you choose and the content of your message. The contact form sends your message as an email to our mailbox through Google Apps Script, which is part of our Google Workspace. The form itself does not store anything.</p>
      <p><strong>Purpose and legal basis.</strong> We use this information to answer your question or offer and, if you wish, to prepare a collaboration. If you offer goods for which there is no request yet, we note your offer. If a matching request comes in later, we will contact you. We do so on the basis of our legitimate interest (Article 6(1)(f) GDPR): we want to be able to handle questions and offers from healthcare institutions, suppliers, logistics partners, aid organisations and donors in order to achieve the foundation’s purpose. You can ask us how we have balanced this interest against your privacy.</p>
      <p><strong>Required?</strong> You are not obliged to give us any information. Without an email address or phone number, however, we cannot reply to you.</p>
      <p><strong>Retention period.</strong> How long we keep your data depends on what our contact is about:</p>
      <ul>
        <li>If you ask a question, we delete your emails, messages and contact details no later than one year after our last contact with you.</li>
        <li>If you offer goods for which there is no request yet, we keep your offer and contact details for no longer than two years after our last contact with you. If no matching request comes in during that time, we delete them.</li>
        <li>If we work together on a shipment, we keep your contact details for up to seven years after that shipment. We keep the records of every shipment for the same period.</li>
      </ul>
      <p><strong>Recipient.</strong> Our email and the contact form run on Google Workspace. The list in which we keep track of offers and contact persons is also stored in our Google Workspace. Google processes the emails on our behalf, under a data processing agreement. Google may also process the emails outside the European Economic Area (EEA), including in the United States. For the United States, the European Commission’s adequacy decision for the EU-U.S. Data Privacy Framework applies; Google LLC is certified under that framework. For other countries outside the EEA without an adequacy decision, the European Commission’s standard contractual clauses apply. Those standard contractual clauses form part of <a href="{GOOGLE_TERMS}" rel="noopener">Google’s data processing terms</a>.</p>

      <h2>When we approach you</h2>
      <p>We search specifically for equipment that an aid organisation needs. To do so, we sometimes approach contact persons at hospitals, suppliers and other organisations ourselves. We then process your name, your job title, the name of your organisation, your business email address and your business phone number. We also note what your organisation may be able to offer.</p>
      <p><strong>Source.</strong> We obtained this information from your organisation’s website, which is a publicly accessible source, or from someone in our network who named you as a contact person. On request, we will tell you who.</p>
      <p><strong>How we approach you.</strong> We call your organisation or email an address that your organisation publishes for offers or donations. When we first contact you, we point you to this privacy statement and to your right to object.</p>
      <p><strong>Purpose and legal basis.</strong> We use this information to ask whether your organisation has equipment that an aid organisation needs. If you wish, we then prepare a collaboration. We do so on the basis of our legitimate interest (Article 6(1)(f) GDPR): we want to be able to find suitable equipment for every request from an aid organisation. You can ask us how we have balanced this interest against your privacy.</p>
      <p><strong>Retention period.</strong> How long we keep your data depends on what happens after we contact you:</p>
      <ul>
        <li>If no collaboration follows, we delete your data no later than two years after our last contact with you.</li>
        <li>If we work together on a shipment, we keep your contact details for up to seven years after that shipment.</li>
        <li>If you object, we keep only your name and the name of your organisation, so that we do not approach you again. We delete everything else.</li>
      </ul>
      <p><strong>Recipient.</strong> Our email and the list in which we keep track of offers and contact persons are stored in our Google Workspace. For Google and transfers outside the EEA, the same applies as described above under ‘When you contact us’.</p>

      <h2>When you visit our website</h2>
      <p>Our website is hosted by GitHub (GitHub Pages). GitHub needs your IP address to send the website to your browser, because without it you cannot visit the website. On every visit, GitHub logs your IP address to keep the website and its service secure. This also happens when your email program loads the logo in our emails from our website. We cannot access this data. GitHub is itself responsible for it and decides how long it keeps it; see <a href="{GITHUB_PRIVACY}" rel="noopener">GitHub’s privacy statement</a>. GitHub processes data in, among other places, the United States and is certified under the EU-U.S. Data Privacy Framework.</p>
      <p>We host our website with GitHub on the basis of our legitimate interest (Article 6(1)(f) GDPR): a website that is reliably available and secure.</p>

      <h2>Your rights</h2>
      <p>You have the right to ask us for:</p>
      <ul>
        <li><strong>access:</strong> which data we hold about you and what we do with it;</li>
        <li><strong>rectification:</strong> correction of inaccurate or incomplete data;</li>
        <li><strong>erasure:</strong> deletion of your data;</li>
        <li><strong>restriction:</strong> a temporary stop to the processing, for example while we assess your objection or the accuracy of your data.</li>
      </ul>
      <p>The right to data portability does not apply here, because we do not process your data on the basis of consent or a contract.</p>
      <p>Send your request to {MAIL}.</p>

      <h2>Right to object</h2>
      <p>You may object at any time, on grounds relating to your particular situation, to the processing of your data based on our legitimate interest. We will then stop the processing, unless we have compelling legitimate grounds that override your interests, rights and freedoms, or need the data to establish, exercise or defend legal claims (Article 21 GDPR). Send your objection to {MAIL}.</p>

      <h2>Complaints</h2>
      <p>You have the right to lodge a complaint with a supervisory authority. In the Netherlands, this is the <a href="{AP['en']}" rel="noopener">Dutch Data Protection Authority (Autoriteit Persoonsgegevens)</a>.</p>'''

BODY['fr'] = f'''
      <h2>Qui est responsable</h2>
      <p>La Stichting Convoy Connect est une fondation en cours de constitution. Jusqu’à sa constitution par acte notarié, son fondateur Jonne Brandligt est responsable du traitement des données personnelles décrit dans la présente déclaration.</p>
      <p>{ADDRESS}<br>Pays-Bas<br>E-mail : {MAIL}<br>Téléphone : {PHONE}</p>

      <h2>Lorsque vous nous contactez</h2>
      <p>Lorsque vous nous écrivez par e-mail, nous appelez ou utilisez le formulaire de contact de ce site, nous traitons les informations que vous nous communiquez : votre nom, le nom de votre organisation, votre adresse e-mail ou votre numéro de téléphone, le sujet que vous choisissez et le contenu de votre message. Le formulaire de contact envoie votre message par e-mail à notre messagerie via Google Apps Script, qui fait partie de notre Google Workspace. Le formulaire lui-même n’enregistre rien.</p>
      <p><strong>Finalité et base juridique.</strong> Nous utilisons ces informations pour répondre à votre question ou à votre offre et, si vous le souhaitez, pour préparer une collaboration. Si vous proposez des biens pour lesquels il n’existe pas encore de demande, nous notons votre offre. Si une demande correspondante arrive plus tard, nous reprenons contact avec vous. Nous le faisons sur la base de notre intérêt légitime (article 6, paragraphe 1, point f), du RGPD) : nous voulons pouvoir traiter les questions et les offres des établissements de santé, des fournisseurs, des partenaires logistiques, des organisations humanitaires et des donateurs afin de réaliser l’objet de la fondation. Vous pouvez nous demander comment nous avons mis en balance cet intérêt et le respect de votre vie privée.</p>
      <p><strong>Obligatoire ?</strong> Vous n’êtes pas obligé de nous communiquer des informations. Sans adresse e-mail ni numéro de téléphone, nous ne pouvons toutefois pas vous répondre.</p>
      <p><strong>Durée de conservation.</strong> La durée pendant laquelle nous conservons vos données dépend de l’objet de notre contact :</p>
      <ul>
        <li>Si vous nous posez une question, nous supprimons vos e-mails, messages et coordonnées au plus tard un an après notre dernier contact avec vous.</li>
        <li>Si vous proposez des biens pour lesquels il n’existe pas encore de demande, nous conservons votre offre et vos coordonnées au plus tard deux ans après notre dernier contact avec vous. Si aucune demande correspondante n’arrive pendant cette période, nous les supprimons.</li>
        <li>Si nous collaborons à un envoi, nous conservons vos coordonnées jusqu’à sept ans après cet envoi. Nous conservons les documents de chaque envoi pendant la même durée.</li>
      </ul>
      <p><strong>Destinataire.</strong> Notre messagerie et le formulaire de contact fonctionnent avec Google Workspace. La liste dans laquelle nous suivons les offres et les interlocuteurs est également hébergée dans notre Google Workspace. Google traite les e-mails pour notre compte, dans le cadre d’un contrat de sous-traitance. Google peut également traiter les e-mails en dehors de l’Espace économique européen (EEE), notamment aux États-Unis. Pour les États-Unis s’applique la décision d’adéquation de la Commission européenne relative au cadre de protection des données UE-États-Unis (EU-U.S. Data Privacy Framework), au titre duquel Google LLC est certifiée. Pour les autres pays situés hors de l’EEE qui ne font pas l’objet d’une décision d’adéquation, les clauses contractuelles types de la Commission européenne s’appliquent. Ces clauses contractuelles types font partie des <a href="{GOOGLE_TERMS}" rel="noopener">conditions de traitement des données de Google</a>.</p>

      <h2>Lorsque nous prenons contact avec vous</h2>
      <p>Nous recherchons de manière ciblée l’équipement dont une organisation humanitaire a besoin. Pour cela, nous contactons parfois nous-mêmes des interlocuteurs au sein d’hôpitaux, de fournisseurs et d’autres organisations. Nous traitons alors votre nom, votre fonction, le nom de votre organisation, votre adresse e-mail professionnelle et votre numéro de téléphone professionnel. Nous notons également ce que votre organisation pourrait proposer.</p>
      <p><strong>Source.</strong> Nous avons obtenu ces informations sur le site internet de votre organisation, une source accessible au public, ou auprès d’une personne de notre réseau qui vous a désigné comme interlocuteur. Sur demande, nous vous indiquons de qui il s’agit.</p>
      <p><strong>Comment nous vous contactons.</strong> Nous appelons votre organisation ou écrivons à une adresse que votre organisation publie pour les offres ou les dons. Lors du premier contact, nous attirons votre attention sur la présente déclaration et sur votre droit d’opposition.</p>
      <p><strong>Finalité et base juridique.</strong> Nous utilisons ces informations pour demander si votre organisation dispose d’un équipement dont une organisation humanitaire a besoin. Si vous le souhaitez, nous préparons ensuite une collaboration. Nous le faisons sur la base de notre intérêt légitime (article 6, paragraphe 1, point f), du RGPD) : nous voulons pouvoir trouver un équipement adapté pour chaque demande d’une organisation humanitaire. Vous pouvez nous demander comment nous avons mis en balance cet intérêt et le respect de votre vie privée.</p>
      <p><strong>Durée de conservation.</strong> La durée pendant laquelle nous conservons vos données dépend de ce qui se passe après notre prise de contact :</p>
      <ul>
        <li>Si aucune collaboration ne s’ensuit, nous supprimons vos données au plus tard deux ans après notre dernier contact avec vous.</li>
        <li>Si nous collaborons à un envoi, nous conservons vos coordonnées jusqu’à sept ans après cet envoi.</li>
        <li>Si vous vous y opposez, nous conservons uniquement votre nom et celui de votre organisation, afin de ne plus vous contacter. Nous supprimons tout le reste.</li>
      </ul>
      <p><strong>Destinataire.</strong> Notre messagerie et la liste dans laquelle nous suivons les offres et les interlocuteurs sont hébergées dans notre Google Workspace. Pour Google et les transferts hors de l’EEE, les informations données plus haut sous « Lorsque vous nous contactez » s’appliquent.</p>

      <h2>Lorsque vous visitez notre site</h2>
      <p>Notre site est hébergé par GitHub (GitHub Pages). GitHub a besoin de votre adresse IP pour transmettre le site à votre navigateur, car sans elle vous ne pouvez pas consulter le site. À chaque visite, GitHub enregistre votre adresse IP afin d’assurer la sécurité du site et du service. Cela se produit également lorsque votre messagerie charge depuis notre site le logo figurant dans nos e-mails. Nous n’avons pas accès à ces données. GitHub en est lui-même responsable et décide de leur durée de conservation ; voir la <a href="{GITHUB_PRIVACY}" rel="noopener">déclaration de confidentialité de GitHub</a>. GitHub traite des données notamment aux États-Unis et est certifié au titre du cadre de protection des données UE-États-Unis.</p>
      <p>Nous hébergeons notre site chez GitHub sur la base de notre intérêt légitime (article 6, paragraphe 1, point f), du RGPD) : disposer d’un site fiable, accessible et sécurisé.</p>

      <h2>Vos droits</h2>
      <p>Vous avez le droit de nous demander :</p>
      <ul>
        <li><strong>l’accès :</strong> quelles données nous détenons sur vous et ce que nous en faisons ;</li>
        <li><strong>la rectification :</strong> la correction de données inexactes ou incomplètes ;</li>
        <li><strong>l’effacement :</strong> la suppression de vos données ;</li>
        <li><strong>la limitation :</strong> l’arrêt temporaire du traitement, par exemple pendant que nous examinons votre opposition ou l’exactitude de vos données.</li>
      </ul>
      <p>Le droit à la portabilité des données ne s’applique pas ici, car nous ne traitons pas vos données sur la base de votre consentement ou d’un contrat.</p>
      <p>Envoyez votre demande à {MAIL}.</p>

      <h2>Droit d’opposition</h2>
      <p>Vous pouvez à tout moment vous opposer, pour des raisons tenant à votre situation particulière, au traitement de vos données fondé sur notre intérêt légitime. Nous cessons alors le traitement, sauf si nous avons des motifs légitimes et impérieux qui prévalent sur vos intérêts, droits et libertés, ou si les données sont nécessaires à la constatation, à l’exercice ou à la défense de droits en justice (article 21 du RGPD). Envoyez votre opposition à {MAIL}.</p>

      <h2>Réclamation</h2>
      <p>Vous avez le droit d’introduire une réclamation auprès d’une autorité de contrôle. Aux Pays-Bas, il s’agit de l’<a href="{AP['fr']}" rel="noopener">Autoriteit Persoonsgegevens (autorité néerlandaise de protection des données)</a>.</p>'''


# Homepage of each language (built by tools/build-pages.js)
HOME = {'nl': '/', 'en': '/en/', 'fr': '/fr/'}


def page(lang):
    ui = UI[lang]
    others = ' · '.join(f'<a href="{SLUG[o]}" lang="{o}" hreflang="{o}">{LANGNAME[o]}</a>' for o in ('en', 'fr', 'nl') if o != lang)
    alternates = '\n'.join(f'  <link rel="alternate" hreflang="{o}" href="https://convoyconnect.nl/{SLUG[o]}">' for o in ('en', 'fr', 'nl'))
    return f'''<!doctype html>
<html lang="{lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{ui['title']} | Convoy Connect</title>
  <meta name="description" content="{ui['desc']}">
{alternates}
  <link rel="icon" type="image/svg+xml" href="logo/favicon.svg?v=8">
  <link rel="icon" type="image/png" href="logo/favicon.png?v=8">
  <link rel="stylesheet" href="styles.css?v=106">
</head>
<body>
  <a class="skip-link" href="#main">{ui['skip']}</a>
  <header class="site-header legal-header">
    <div class="container site-header__inner">
      <a href="{HOME[lang]}" class="brand" aria-label="{ui['brand']}">
        <picture>
          <source media="(max-width: 499px)" srcset="logo/mark.svg?v=7" width="378" height="235">
          <img src="logo/logo.svg?v=8" alt="Convoy Connect" width="1326" height="224">
        </picture>
      </a>
      <a href="{HOME[lang]}" class="legal-back">{ui['home']}</a>
    </div>
  </header>

  <main id="main" class="legal">
    <div class="container">
      <h1>{ui['title']}</h1>
      <p class="legal__meta">{ui['updated']} {UPDATED[lang]} · {others}</p>
{BODY[lang]}
    </div>
  </main>

  <footer class="site-footer">
    <div class="container site-footer__bottom">
      <p>&copy; 2026 Stichting Convoy Connect</p>
      <ul class="site-footer__legal">
        <li><a href="{SLUG[lang]}" aria-current="page">{ui['title']}</a></li>
      </ul>
    </div>
  </footer>
</body>
</html>
'''

for lang in ('nl', 'en', 'fr'):
    with open(os.path.join(OUT, SLUG[lang]), 'w', encoding='utf-8') as f:
        f.write(page(lang))
print('written', [SLUG[l] for l in ('nl', 'en', 'fr')])
