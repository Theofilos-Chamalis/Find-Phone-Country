import type {Strings} from './en';

const es: Strings = {
  aboutApp: 'Acerca de esta app',
  toDark: 'Cambiar al modo oscuro',
  toLight: 'Cambiar al modo claro',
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
  typeVoip: 'VoIP o app de llamadas',
  typeVirtual: 'Número virtual o temporal',
  typePromotional: 'Llamadas publicitarias',
  typeOfficial: 'Banco o servicio público',
  voipNote: 'Funciona por internet',
  virtualNote: 'De una empresa que alquila números',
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
  dataTitle: 'Datos abiertos',
  dataBody:
    'Los países, zonas, operadores y husos horarios vienen de libphonenumber, de Google; los números virtuales y VoIP, de los registros públicos de telecomunicaciones. El operador es el que asignó el número al principio; al cambiar de operador se puede conservar el número.',
  selectTitle: 'Funciona desde otras apps',
  selectBody:
    'Selecciona un número en cualquier otra app y elige “Buscar país del número” en el menú.',
  sourceCode: 'Ver el código fuente',
  privacyPolicy: 'Política de privacidad',
  writeDeveloper: 'Escribir al desarrollador',
  version: version => `Versión ${version}`,
  madeBy: name => `Creada por ${name}`,

  callCard: 'Mientras suena el teléfono',
  on: 'Activado',
  off: 'Desactivado',
  callCardTitle: 'Mira quién llama antes de contestar',
  callCardTip:
    'El país, la zona y un aviso si el número es sospechoso, mientras suena el teléfono.',
  turnOn: 'Activar',
  hideTip: 'Ocultar este consejo',
  cardShowsBody:
    'El país, la zona y la hora local aparecen en la pantalla de llamada, incluso con el teléfono bloqueado.',
  cardContactsBody:
    'La tarjeta aparece con los números que no has guardado. Cuando esté activada, también puedes incluir tus contactos.',
  cardWarnsBody:
    'Avisa de números falsos, caros y comerciales. No detecta todas las estafas, así que ve con cuidado.',
  cardPrivateBody:
    'Funciona sin conexión. La app nunca contesta, bloquea ni graba tus llamadas.',
  oneCallerApp:
    'Android solo permite una app de identificación de llamadas a la vez. Esta sustituye a otras como Truecaller y puede desactivar el filtro de spam del teléfono.',
  callCardReady: 'Activado',
  callCardReadyBody:
    'La tarjeta aparece mientras suena el teléfono. Arrástrala para moverla o deslízala para quitarla.',
  contactCalls: 'Mostrarla también con contactos guardados',
  contactCallsOff:
    'Ahora solo aparece con números que no has guardado. Android te pedirá acceso a los contactos. La app nunca los lee.',
  contactCallsBlocked:
    'Android ya no pregunta. Toca para abrir los ajustes y permite Contactos en Permisos.',
  contactCallsOn:
    'Android ya avisa a la app cuando llama un contacto. La app nunca lee tus contactos. Para desactivarlo, toca y quita el permiso de contactos.',
  showExample: 'Ver un ejemplo',
  turnOff: 'Desactivar en los ajustes',
  callCardBlocked: 'Un paso más',
  callCardBlockedBody:
    'Permite que la app se muestre sobre otras apps para que la tarjeta aparezca en la pantalla de llamada.',
  allow: 'Permitir',
  stillOff: 'Sigue desactivado. Elige Find Phone Country para activarlo.',
  shortNumber: 'Número corto',
  fakeTitle: 'Probablemente un número falso',
  fakeBody: 'Ningún número real es así. No compartas códigos ni contraseñas.',
  unverifiedTitle: 'Llamada sin confirmar',
  unverifiedBody:
    'La red no pudo confirmar este número. Puede estar falsificado.',
  expensiveTitle: 'Devolver la llamada es caro',
  expensiveBody: 'Puede costar mucho más que una llamada normal.',
  salesTitle: 'Probable llamada comercial',
  salesBody: 'Este prefijo se usa para ventas y llamadas automáticas.',
};

export default es;
