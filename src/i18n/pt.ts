import type {Strings} from './en';

const pt: Strings = {
  aboutApp: 'Sobre este app',
  toDark: 'Mudar para o modo escuro',
  toLight: 'Mudar para o modo claro',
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
  typeVoip: 'VoIP ou app de chamadas',
  typeVirtual: 'Número virtual ou descartável',
  typePromotional: 'Chamadas publicitárias',
  typeOfficial: 'Banco ou serviço público',
  voipNote: 'Funciona pela internet',
  virtualNote: 'De uma empresa que aluga números',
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
  dataTitle: 'Dados abertos',
  dataBody:
    'Países, regiões, operadoras e fusos horários vêm do libphonenumber, do Google; os números virtuais e VoIP, dos registros públicos de telecomunicações. A operadora é a que forneceu o número originalmente; quem troca de operadora pode manter o número.',
  selectTitle: 'Funciona em outros apps',
  selectBody:
    'Selecione um número em qualquer outro app e escolha “Descobrir país do número” no menu.',
  sourceCode: 'Ver o código-fonte',
  privacyPolicy: 'Política de privacidade',
  writeDeveloper: 'Escrever para o desenvolvedor',
  version: version => `Versão ${version}`,
  madeBy: name => `Criado por ${name}`,

  callCard: 'Enquanto o telefone toca',
  on: 'Ativado',
  off: 'Desativado',
  callCardTitle: 'Veja quem liga antes de atender',
  callCardTip:
    'O país, a região e um aviso para números suspeitos, enquanto o telefone toca.',
  turnOn: 'Ativar',
  hideTip: 'Ocultar esta dica',
  cardShowsBody:
    'O país, a região e a hora local aparecem na tela da chamada, mesmo com o telefone bloqueado.',
  cardContactsBody:
    'O cartão aparece para números que você não salvou. Depois de ativar, você também pode incluir seus contatos.',
  cardWarnsBody:
    'Avisa sobre números falsos, caros e de vendas. Nem todo golpe é detectado, então tenha cuidado.',
  cardPrivateBody:
    'Funciona sem internet. O app nunca atende, bloqueia ou grava suas chamadas.',
  oneCallerApp:
    'O Android permite só um app de identificação de chamadas por vez. Este substitui apps como o Truecaller e pode desativar o filtro de spam do telefone.',
  callCardReady: 'Está ativado',
  callCardReadyBody:
    'O cartão aparece enquanto o celular toca. Arraste para mover ou deslize para fechar.',
  contactCalls: 'Mostrar também para contatos salvos',
  contactCallsOff:
    'Agora ele só aparece para números que você não salvou. O Android vai pedir acesso aos contatos. O app nunca os lê.',
  contactCallsBlocked:
    'O Android não pergunta mais. Toque para abrir as configurações e permita Contatos em Permissões.',
  contactCallsOn:
    'O Android agora avisa o app quando um contato liga. O app nunca lê seus contatos. Para desativar, toque e remova a permissão de contatos.',
  showExample: 'Ver um exemplo',
  turnOff: 'Desativar nas configurações',
  callCardBlocked: 'Só mais um passo',
  callCardBlockedBody:
    'Permita que o app apareça sobre outros apps para o cartão surgir na tela da chamada.',
  allow: 'Permitir',
  stillOff: 'Ainda está desativado. Escolha Find Phone Country para ativar.',
  shortNumber: 'Número curto',
  fakeTitle: 'Provavelmente um número falso',
  fakeBody: 'Nenhum número real é assim. Não passe códigos nem senhas.',
  unverifiedTitle: 'Chamada não confirmada',
  unverifiedBody:
    'A rede não conseguiu confirmar este número. Ele pode ser falso.',
  expensiveTitle: 'Retornar a ligação é caro',
  expensiveBody: 'Pode custar muito mais que uma ligação normal.',
  salesTitle: 'Provável ligação de vendas',
  salesBody: 'Este prefixo é usado para vendas e chamadas automáticas.',
};

export default pt;
