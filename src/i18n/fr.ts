import type {Strings} from './en';

const fr: Strings = {
  aboutApp: 'À propos de cette appli',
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
  typeVoip: 'Téléphonie Internet',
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
  dataTitle: 'Données ouvertes de Google',
  dataBody:
    'Les pays, régions, opérateurs et fuseaux horaires viennent de libphonenumber. L’opérateur affiché est celui d’origine : on peut garder son numéro en changeant d’opérateur.',
  selectTitle: 'Depuis vos autres applis',
  selectBody:
    'Sélectionnez un numéro dans une autre appli, puis choisissez « Trouver le pays du numéro » dans le menu.',
  sourceCode: 'Voir le code source',
  writeDeveloper: 'Écrire au développeur',
  version: version => `Version ${version}`,
  madeBy: name => `Créé par ${name}`,
};

export default fr;
