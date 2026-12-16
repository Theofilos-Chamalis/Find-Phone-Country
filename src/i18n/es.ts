import type {Strings} from './en';

const es: Strings = {
  aboutApp: 'Acerca de esta app',
  close: 'Cerrar',
  cancel: 'Cancelar',
  phoneNumber: 'Número de teléfono',
  clearNumber: 'Borrar número',
  countryButton: name => `País: ${name}. Cambiar`,
  notSet: 'sin definir',
  paste: 'Pegar',
  contacts: 'Contactos',
  hint: '¿Quién llamó? Escribe o pega el número para ver su país, zona, operador y hora local. Funciona sin conexión.',

  recent: 'Recientes',
  clear: 'Borrar',
  clearRecent: 'Borrar los números recientes',
  clearTitle: '¿Borrar los números recientes?',
  clearBody: 'Se eliminarán de este teléfono. No se puede deshacer.',
  yesterday: 'Ayer',
  showsDetails: 'Muestra los detalles de nuevo',
  removeRecent: number => `Quitar ${number} de recientes`,

  nothingToPaste: 'No hay ningún número de teléfono para pegar',
  contactsFailed: 'No se pudieron abrir tus contactos',
  noApp: 'Ninguna app puede abrir esto',

  partCountry: 'país',
  partArea: 'zona',
  partCarrier: 'red',
  partLine: 'línea',

  incomplete: 'Sigue escribiendo. El número aún no está completo.',
  tooLong: 'Este número tiene demasiados dígitos.',
  invalid: 'Ningún número real es así. Revisa los dígitos.',
  international: 'Internacional',

  area: 'Zona',
  type: 'Tipo',
  carrier: 'Operador',
  mayHaveSwitched: 'Puede haber cambiado desde entonces',
  localTime: 'Hora local',
  nightThere: 'Allí es de noche',
  dialledLocally: 'Desde el país',

  typeMobile: 'Móvil',
  typeLandline: 'Fijo',
  typeLandlineOrMobile: 'Fijo o móvil',
  typePremium: 'Tarificación especial',
  typeTollFree: 'Gratuito',
  typeSharedCost: 'Coste compartido',
  typeVoip: 'Telefonía por internet',
  typePersonal: 'Número personal',
  typePager: 'Buscapersonas',
  typeCompany: 'Número de empresa',
  typeVoicemail: 'Buzón de voz',

  call: 'Llamar',
  callHint: 'Abre tu app de teléfono',
  message: 'Mensaje',
  messageHint: 'Abre tu app de mensajes',
  copy: 'Copiar',
  copyHint: 'Copia el número completo',
  copied: 'Copiado',
  search: 'Buscar',
  searchHint: 'Busca este número en la web',

  yourCountry: 'Tu país',
  searchCountries: 'Buscar países',
  countryOrCode: 'País o prefijo',
  noCountry: query => `Ningún país coincide con “${query}”.`,

  about: 'Acerca de',
  privateTitle: 'Privada y sin conexión',
  privateBody:
    'Cada búsqueda se hace en este teléfono. La app no tiene permiso de internet, así que tus números nunca salen de él.',
  dataTitle: 'Datos abiertos de Google',
  dataBody:
    'Los países, zonas, operadores y husos horarios vienen de libphonenumber. El operador es el que asignó el número al principio; al cambiar de operador se puede conservar el número.',
  selectTitle: 'Funciona desde otras apps',
  selectBody:
    'Selecciona un número en cualquier otra app y elige “Buscar país del número” en el menú.',
  sourceCode: 'Ver el código fuente',
  writeDeveloper: 'Escribir al desarrollador',
  version: version => `Versión ${version}`,
  madeBy: name => `Creada por ${name}`,
};

export default es;
