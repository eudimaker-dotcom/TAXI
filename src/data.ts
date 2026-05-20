import { TransitHub, CandongueiroRoute, HandSignal, ActiveVehicle, Transaction } from './types';

export const HUBS: TransitHub[] = [
  { id: 'mutamba', name: 'Mutamba', description: 'Distrito Comercial Central, Baixa de Luanda', coords: { lat: -8.815, lng: 13.23 } },
  { id: 'congolenses', name: 'Congolenses', description: 'Paragem intermédia massiva na Avenida Deolinda Rodrigues', coords: { lat: -8.841, lng: 13.265 } },
  { id: 'viana', name: 'Viana', description: 'Município industrial altamente populoso na periferia de Luanda', coords: { lat: -8.895, lng: 13.361 } },
  { id: 'benfica', name: 'Benfica', description: 'Zona residencial costeira a sul e mercado de artesanato', coords: { lat: -8.938, lng: 13.195 } },
  { id: 'maianga', name: 'Maianga', description: 'Comunidade urbana histórica e vibrante perto do centro', coords: { lat: -8.832, lng: 13.233 } },
  { id: 'cazenga', name: 'Cazenga', description: 'Zona densamente populosa, rica em energia e criatividade urbana', coords: { lat: -8.828, lng: 13.284 } },
  { id: 'sao-paulo', name: 'São Paulo', description: 'Clássico distrito comercial e de mercado de Luanda', coords: { lat: -8.809, lng: 13.255 } },
];

export const TRANSIT_ROUTES: CandongueiroRoute[] = [
  {
    id: 'route-1',
    from: 'Viana',
    to: 'Mutamba',
    price: 300,
    duration: 45,
    stops: ['Viana Estalagem', 'Congolenses', 'São Paulo', 'Mutamba'],
    color: '#0052ff', // Azul Elétrico
    signalsNeeded: ['mutamba_signal']
  },
  {
    id: 'route-2',
    from: 'Congolenses',
    to: 'Mutamba',
    price: 150,
    duration: 25,
    stops: ['Congolenses Exterior', 'Maianga', 'Mutamba'],
    color: '#007550', // Verde Terciário
    signalsNeeded: ['mutamba_signal']
  },
  {
    id: 'route-3',
    from: 'Viana',
    to: 'Congolenses',
    price: 150,
    duration: 20,
    stops: ['Viana Estalagem', 'Rangel', 'Congolenses'],
    color: '#565e74', // Ardósia Muted
    signalsNeeded: ['indigo_cross']
  },
  {
    id: 'route-4',
    from: 'Benfica',
    to: 'Mutamba',
    price: 250,
    duration: 35,
    stops: ['Benfica Mercado', 'Rocha Pinto', 'Maianga', 'Mutamba'],
    color: '#ba1a1a', // Carmesim
    signalsNeeded: ['mutamba_signal', 'finger_south']
  },
  {
    id: 'route-5',
    from: 'Cazenga',
    to: 'São Paulo',
    price: 150,
    duration: 18,
    stops: ['Cazenga Hub', 'Desvio do Cuca', 'São Paulo'],
    color: '#004ced', // Azul Brilhante
    signalsNeeded: ['pointing_north']
  }
];

export const HAND_SIGNALS: HandSignal[] = [
  {
    id: 'mutamba_signal',
    name: 'Sinal para Baixo (Mutamba)',
    destination: 'Mutamba (Baixa de Luanda)',
    gesture: 'Aponte o dedo indicador repetidamente em direção ao chão.',
    description: 'Este é o sinal mais famoso da cidade. Diz ao motorista que pretendes ir até ao centro de Luanda (Mutamba / Baixa). Como a Baixa fica "em baixo" perto da costa, o gesto aponta estritamente para o solo.',
    slangPhrase: 'Dá lá uma chacha na Baixa!',
    slangTranslation: 'Leva-me até à zona da Baixa!',
    iconSvg: '👇'
  },
  {
    id: 'viana_signal',
    name: 'Sinal de Aceno para Cima (Viana)',
    destination: 'Viana (Periferia / Subúrbio)',
    gesture: 'Levante a mão bem alto, apontando para cima ou fazendo um gesto circular no ar.',
    description: 'Viana é considerada "lá em cima" e para fora. Levantar a mão alta indicando coordenadas de altitude avisa os candongueiros que vêm vazios que estás a caminho do grande município de Viana.',
    slangPhrase: 'Partiu Viana, de dunas!',
    slangTranslation: 'A caminho de Viana na Toyota Hiace!',
    iconSvg: '☝️'
  },
  {
    id: 'congolenses_signal',
    name: 'Toque Duplo de Dedos (Congolenses)',
    destination: 'Congolenses (Ponto Intermédio)',
    gesture: 'Aponte e alterne os dedos indicador e médio num suave movimento circular.',
    description: 'Para os Congolenses, o cruzamento rodoviário e mercado mais movimentado de Luanda, use os dois dedos apontados para a frente imitando pernas a andar. Os cobradores avistam este sinal a 50 metros de distância.',
    slangPhrase: 'Fica no Congolenses, patrão!',
    slangTranslation: 'Deixa-me nos Congolenses, chefe!',
    iconSvg: '✌️'
  },
  {
    id: 'sao_paulo_cross',
    name: 'Dedos Cruzados (São Paulo)',
    destination: 'Mercado de São Paulo',
    gesture: 'Forme uma cruz rapidamente sobrepondo o dedo indicador e o dedo médio.',
    description: 'Gesto de cruz que faz alusão à paróquia física de São Paulo no mercado homónimo. Cruza os dedos rapidamente para sinalizar esta paragem histórica.',
    slangPhrase: 'Vou saltar no São Paulo.',
    slangTranslation: 'Vou descer em São Paulo.',
    iconSvg: '🤞'
  },
  {
    id: 'local_step_down',
    name: 'Bater na Chapa (Paragem)',
    destination: 'Alighting / Descida Rápida',
    gesture: 'Bata com as chaves, moedas ou com os punhos no teto ou vidro da carrinha.',
    description: 'Se já estás dentro do candongueiro e chegas ao teu destino, bate com as moedas ou anéis no vidro para fazer o característico ruído metálico. O Cobrador grita imediatamente para o Motorista parar.',
    slangPhrase: 'Fica na paragem, chefe!',
    slangTranslation: 'Para na paragem, chefe!',
    iconSvg: '✊'
  }
];

export const INITIAL_VEHICLES: ActiveVehicle[] = [
  {
    id: 'veh-1',
    registration: 'LD-45-88-GG',
    driverName: 'Matheus "Tio Zeca"',
    routeId: 'route-1',
    routeName: 'Viana ⇄ Mutamba',
    currentStopIndex: 0,
    capacity: 15,
    occupiedSeats: 12,
    speed: 48,
    status: 'active',
    progress: 15,
    coords: { lat: -8.855, lng: 13.28 }
  },
  {
    id: 'veh-2',
    registration: 'LD-12-09-AA',
    driverName: 'Ndombe "Mano Boy"',
    routeId: 'route-2',
    routeName: 'Congolenses ⇄ Mutamba',
    currentStopIndex: 1,
    capacity: 15,
    occupiedSeats: 15,
    speed: 35,
    status: 'full',
    progress: 60,
    coords: { lat: -8.825, lng: 13.245 }
  },
  {
    id: 'veh-3',
    registration: 'LD-99-43-XY',
    driverName: 'Pedro Corredor',
    routeId: 'route-4',
    routeName: 'Benfica ⇄ Mutamba',
    currentStopIndex: 2,
    capacity: 15,
    occupiedSeats: 6,
    speed: 62,
    status: 'active',
    progress: 40,
    coords: { lat: -8.885, lng: 13.218 }
  },
  {
    id: 'veh-4',
    registration: 'LD-88-11-BC',
    driverName: 'Sebastião "Sem Medo"',
    routeId: 'route-5',
    routeName: 'Cazenga ⇄ São Paulo',
    currentStopIndex: 1,
    capacity: 15,
    occupiedSeats: 14,
    speed: 10,
    status: 'active',
    progress: 85,
    coords: { lat: -8.815, lng: 13.26 }
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 't-1',
    type: 'payment',
    amount: 150,
    title: 'Corrida para Mutamba',
    subtitle: 'Cobrador: Mateus (LD-45-88-GG)',
    timestamp: 'Hoje, 14:32',
    status: 'completed',
    busReg: 'LD-45-88-GG'
  },
  {
    id: 't-2',
    type: 'payment',
    amount: 300,
    title: 'Corrida de Viana',
    subtitle: 'Motorista: Ndombe (LD-12-09-AA)',
    timestamp: 'Ontem, 08:15',
    status: 'completed',
    busReg: 'LD-12-09-AA'
  },
  {
    id: 't-3',
    type: 'deposit',
    amount: 2500,
    title: 'Recarga de Carteira',
    subtitle: 'Via Multicaixa Express',
    timestamp: '18 de Maio, 11:00',
    status: 'completed'
  }
];

export const BRAND_STORY = {
  quote: "Na Angola todo mundo corre, mas quem tem a rota no peito chega primeiro.",
  p1: "Em Luanda, a mobilidade urbana não é apenas um serviço – é o pulso da cidade. Todas as manhãs, centenas de carrinhas Toyota Hiace azuis e brancas, conhecidas carinhosamente como candongueiros, iluminam as estradas. Da periferia de Viana até aos arranha-céus da Mutamba, eles transportam milhões.",
  p2: "O Urban Kinetic faz a ponte entre essa rede informal e lendária de trânsito e ferramentas digitais limpas. Aprende os gestos que os cobradores esperam, mapeia rotas de forma dinâmica, paga a tua viagem sem moedas físicas e navega por Luanda com a máxima confiança."
};

export const SLANG_DICTIONARY = [
  { term: "Cobrador", definition: "O tripulante que se posiciona na porta de correr da carrinha, encarregue de recolher as notas de Kwanza e gritar o destino de forma audível." },
  { term: "Dunas", definition: "Gíria para a lendária carrinha de caixa Toyota HiAce azul e branca, o autêntico cavalo de batalha do transporte luandense." },
  { term: "Chapa", definition: "Termo geral para designar qualquer transporte público coletivo informal, táxi de rota ou viagem de candongueiro." },
  { term: "Lotassa", definition: "Indica que o candongueiro está cheio a transbordar (todos os 15 lugares preenchidos e por vezes com extras de pé!)." },
  { term: "Tá a Subir", definition: "Expressão gritada para indicar que estás prestes a embarcar, ou que a viatura se dirige para zonas de maior altitude (como a Maianga ou Viana)." },
  { term: "Fura-Fila", definition: "Candongueiros expresso que evitam o congestionamento pesado utilizando atalhos e desvios rápidos criativos." }
];
