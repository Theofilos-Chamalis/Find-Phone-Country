import type {Strings} from './en';

const pt: Strings = {
  aboutApp: 'Sobre este app',
  close: 'Fechar',
  cancel: 'Cancelar',
  phoneNumber: 'Número de telefone',
  clearNumber: 'Apagar número',
  countryButton: name => `País: ${name}. Alterar`,
  notSet: 'não definido',
  paste: 'Colar',
  contacts: 'Contatos',
  hint: 'Quem ligou? Digite ou cole o número para ver o país, a região, a operadora e a hora local. Funciona sem internet.',

  recent: 'Recentes',
  clear: 'Limpar',
  clearRecent: 'Limpar números recentes',
  clearTitle: 'Limpar números recentes?',
  clearBody:
    'Eles serão removidos deste celular. Não é possível desfazer essa ação.',
  yesterday: 'Ontem',
  showsDetails: 'Mostra os detalhes novamente',
  removeRecent: number => `Remover ${number} dos recentes`,

  nothingToPaste: 'Não há número de telefone para colar',
  contactsFailed: 'Não foi possível abrir seus contatos',
  noApp: 'Nenhum app consegue abrir isto',

  partCountry: 'país',
  partArea: 'região',
  partCarrier: 'rede',
  partLine: 'linha',

  incomplete: 'Continue digitando. O número ainda não está completo.',
  tooLong: 'Este número tem dígitos demais.',
  invalid: 'Nenhum número real é assim. Confira os dígitos.',
  international: 'Internacional',

  area: 'Região',
  type: 'Tipo',
  carrier: 'Operadora',
  mayHaveSwitched: 'Pode ter mudado desde então',
  localTime: 'Hora local',
  nightThere: 'É noite lá',
  dialledLocally: 'Dentro do país',

  typeMobile: 'Celular',
  typeLandline: 'Fixo',
  typeLandlineOrMobile: 'Fixo ou celular',
  typePremium: 'Tarifa especial',
  typeTollFree: 'Ligação gratuita',
  typeSharedCost: 'Custo compartilhado',
  typeVoip: 'Telefonia pela internet',
  typePersonal: 'Número pessoal',
  typePager: 'Pager',
  typeCompany: 'Número de empresa',
  typeVoicemail: 'Caixa postal',

  call: 'Ligar',
  callHint: 'Abre seu app de telefone',
  message: 'Mensagem',
  messageHint: 'Abre seu app de mensagens',
  copy: 'Copiar',
  copyHint: 'Copia o número completo',
  copied: 'Copiado',
  search: 'Pesquisar',
  searchHint: 'Pesquisa este número na web',

  yourCountry: 'Seu país',
  searchCountries: 'Pesquisar países',
  countryOrCode: 'País ou código',
  noCountry: query => `Nenhum país corresponde a “${query}”.`,

  about: 'Sobre',
  privateTitle: 'Privado e sem internet',
  privateBody:
    'Cada consulta acontece neste celular. O app não tem permissão de internet, então seus números nunca saem dele.',
  dataTitle: 'Dados abertos do Google',
  dataBody:
    'Países, regiões, operadoras e fusos horários vêm do libphonenumber. A operadora é a que forneceu o número originalmente; quem troca de operadora pode manter o número.',
  selectTitle: 'Funciona em outros apps',
  selectBody:
    'Selecione um número em qualquer outro app e escolha “Descobrir país do número” no menu.',
  sourceCode: 'Ver o código-fonte',
  writeDeveloper: 'Escrever para o desenvolvedor',
  version: version => `Versão ${version}`,
  madeBy: name => `Criado por ${name}`,
};

export default pt;
