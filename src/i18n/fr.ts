import type {Strings} from './en';

const fr: Strings = {
  aboutApp: 'À propos de cette appli',
  toDark: 'Passer au mode sombre',
  toLight: 'Passer au mode clair',
  close: 'Fermer',
  cancel: 'Annuler',
  phoneNumber: 'Numéro de téléphone',
  clearNumber: 'Effacer le numéro',
  countryButton: name => `Pays : ${name}. Modifier`,
  notSet: 'non défini',
  paste: 'Coller',
  contacts: 'Contacts',
  hint: 'Qui a appelé ? Saisissez ou collez le numéro pour voir son pays, sa région, son opérateur et l’heure locale. Tout fonctionne hors ligne.',

  recent: 'Récents',
  clear: 'Effacer',
  clearRecent: 'Effacer les numéros récents',
  clearTitle: 'Effacer les numéros récents ?',
  clearBody:
    'Ils seront supprimés de ce téléphone. Cette action est irréversible.',
  yesterday: 'Hier',
  showsDetails: 'Affiche à nouveau les détails',
  removeRecent: number => `Retirer ${number} des récents`,

  nothingToPaste: 'Aucun numéro de téléphone à coller',
  contactsFailed: 'Impossible d’ouvrir vos contacts',
  noApp: 'Aucune appli ne peut ouvrir ceci',

  partCountry: 'pays',
  partArea: 'région',
  partCarrier: 'réseau',
  partLine: 'ligne',

  incomplete: 'Continuez. Ce numéro n’est pas encore complet.',
  tooLong: 'Ce numéro a trop de chiffres.',
  invalid: 'Aucun vrai numéro ne ressemble à ça. Vérifiez les chiffres.',
  international: 'International',

  area: 'Région',
  type: 'Type',
  carrier: 'Opérateur',
  mayHaveSwitched: 'A pu changer depuis',
  localTime: 'Heure locale',
  nightThere: 'Il fait nuit là-bas',
  dialledLocally: 'Depuis le pays',

  typeMobile: 'Mobile',
  typeLandline: 'Fixe',
  typeLandlineOrMobile: 'Fixe ou mobile',
  typePremium: 'Numéro surtaxé',
  typeTollFree: 'Numéro gratuit',
  typeSharedCost: 'Coût partagé',
  typeVoip: 'VoIP ou appli d’appel',
  typeVirtual: 'Numéro virtuel ou jetable',
  typePromotional: 'Appels publicitaires',
  typeOfficial: 'Banque ou service public',
  voipNote: 'Passe par Internet',
  virtualNote: 'D’une société qui loue des numéros',
  typePersonal: 'Numéro personnel',
  typePager: 'Bipeur',
  typeCompany: 'Numéro d’entreprise',
  typeVoicemail: 'Messagerie vocale',

  call: 'Appeler',
  callHint: 'Ouvre votre appli Téléphone',
  message: 'Message',
  messageHint: 'Ouvre votre appli de messages',
  copy: 'Copier',
  copyHint: 'Copie le numéro complet',
  copied: 'Copié',
  search: 'Rechercher',
  searchHint: 'Recherche ce numéro sur le Web',

  yourCountry: 'Votre pays',
  searchCountries: 'Rechercher un pays',
  countryOrCode: 'Pays ou indicatif',
  noCountry: query => `Aucun pays ne correspond à « ${query} ».`,

  about: 'À propos',
  privateTitle: 'Privé et hors ligne',
  privateBody:
    'Chaque recherche se fait sur ce téléphone. L’appli n’a pas accès à Internet : vos numéros n’en sortent jamais.',
  dataTitle: 'Données ouvertes',
  dataBody:
    'Les pays, régions, opérateurs et fuseaux horaires viennent de libphonenumber, de Google ; les numéros virtuels et VoIP, des registres publics des télécoms. L’opérateur affiché est celui d’origine : on peut garder son numéro en changeant d’opérateur.',
  selectTitle: 'Depuis vos autres applis',
  selectBody:
    'Sélectionnez un numéro dans une autre appli, puis choisissez « Trouver le pays du numéro » dans le menu.',
  sourceCode: 'Voir le code source',
  privacyPolicy: 'Politique de confidentialité',
  writeDeveloper: 'Écrire au développeur',
  version: version => `Version ${version}`,
  madeBy: name => `Créé par ${name}`,

  callCard: 'Pendant que le téléphone sonne',
  on: 'Activé',
  off: 'Désactivé',
  callCardTitle: 'Voyez qui appelle avant de répondre',
  callCardTip:
    'Le pays, la région et une alerte si le numéro est suspect, pendant que le téléphone sonne.',
  turnOn: 'Activer',
  hideTip: 'Masquer ce conseil',
  cardShowsBody:
    'Le pays, la région et l’heure locale s’affichent sur l’écran d’appel, même si le téléphone est verrouillé.',
  cardContactsBody:
    'La carte s’affiche pour les numéros que vous n’avez pas enregistrés. Une fois activée, vous pouvez ajouter vos contacts.',
  cardWarnsBody:
    'Signale les numéros faux, coûteux et commerciaux. Toutes les arnaques ne sont pas détectées, restez prudent.',
  cardPrivateBody:
    'Fonctionne hors ligne. L’appli ne répond jamais à vos appels, ne les bloque pas et ne les enregistre pas.',
  oneCallerApp:
    'Android n’autorise qu’une appli d’identification d’appels à la fois. Celle-ci remplace Truecaller ou une autre et peut désactiver le filtre anti-spam du téléphone.',
  callCardReady: 'C’est activé',
  callCardReadyBody:
    'La carte s’affiche pendant que le téléphone sonne. Faites-la glisser pour la déplacer, ou balayez-la pour la fermer.',
  contactCalls: 'L’afficher aussi pour les contacts enregistrés',
  contactCallsOff:
    'Pour l’instant, elle s’affiche seulement pour les numéros non enregistrés. Android vous demandera l’accès aux contacts. L’appli ne les lit jamais.',
  contactCallsBlocked:
    'Android ne demande plus. Touchez pour ouvrir les paramètres, puis autorisez Contacts dans Autorisations.',
  contactCallsOn:
    'Android signale maintenant à l’appli les appels de vos contacts. L’appli ne lit jamais vos contacts. Pour désactiver, touchez et retirez l’autorisation Contacts.',
  showExample: 'Voir un exemple',
  turnOff: 'Désactiver dans les paramètres',
  callCardBlocked: 'Encore une étape',
  callCardBlockedBody:
    'Autorisez l’appli à s’afficher par-dessus les autres pour que la carte apparaisse sur l’écran d’appel.',
  allow: 'Autoriser',
  stillOff: 'Toujours désactivé. Choisissez Find Phone Country pour l’activer.',
  shortNumber: 'Numéro court',
  fakeTitle: 'Probablement un faux numéro',
  fakeBody:
    'Aucun vrai numéro ne ressemble à ça. Ne donnez ni code ni mot de passe.',
  unverifiedTitle: 'Appelant non confirmé',
  unverifiedBody:
    'Le réseau n’a pas pu confirmer ce numéro. Il est peut-être usurpé.',
  expensiveTitle: 'Rappeler coûte cher',
  expensiveBody: 'Cela peut coûter bien plus qu’un appel normal.',
  salesTitle: 'Sans doute un appel commercial',
  salesBody: 'Ce préfixe est réservé aux appels commerciaux et automatisés.',
};

export default fr;
