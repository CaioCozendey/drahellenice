// ===== Edite aqui os dados do site =====
export const medica = {
  nome: 'Dra. Hellè-Nice Haddad',
  titulo: 'Neuropediatra',
  // OBRIGATÓRIO antes de publicar (publicidade médica, Resolução CFM 2.336/2023):
  crm: '', // ex.: 'CRM-RJ 000000'
  rqe: '', // ex.: 'RQE 00000' (registro da especialidade)
  foto: 'dra.jpg',
  avatar: 'dra-avatar.jpg',
  consultorio: 'consultorio.jpg', // deixe vazio para esconder a seção
  whatsapp: '5522998793298',
  telefone: '(22) 99879-3298',
  instagram: 'https://www.instagram.com/drahellenice',
}
export const zap = (msg = 'Olá! Vim pelo site e gostaria de informações sobre consulta.') => `https://wa.me/${medica.whatsapp}?text=${encodeURIComponent(msg)}`

export const locais = [
  { cidade: 'Campos dos Goytacazes', uf: 'RJ', endereco: 'R. Dr. Oliveira Botelho, 192, Centro · CEP 28010-320' },
  { cidade: 'Barreiras', uf: 'BA', endereco: '' },
  { cidade: 'Luís Eduardo Magalhães', uf: 'BA', endereco: '' },
]
const consulta = encodeURIComponent(`${locais[0].endereco}, ${locais[0].cidade}, ${locais[0].uf}`)
export const mapaEmbed = `https://www.google.com/maps?q=${consulta}&output=embed`
export const mapaLink = `https://www.google.com/maps/search/?api=1&query=${consulta}`

// Textos informativos: a doutora deve revisar antes de publicar.
export const areas = [
  { titulo: 'Desenvolvimento infantil', texto: 'Acompanhamento de como a criança se movimenta, fala, brinca, aprende e se relaciona em cada fase.' },
  { titulo: 'Autismo (TEA)', texto: 'Avaliação e acompanhamento de crianças com sinais ou diagnóstico de Transtorno do Espectro Autista, com orientação à família.' },
  { titulo: 'TDAH', texto: 'Avaliação de desatenção, agitação e impulsividade que atrapalham a rotina em casa ou na escola.' },
]
export const sinais = [
  'Não costuma atender quando chamada pelo nome',
  'Faz pouco contato visual ou quase não aponta para mostrar coisas',
  'Demora para começar a falar ou para juntar palavras',
  'Perdeu habilidades que já tinha',
  'Desatenção ou agitação que prejudicam a aprendizagem',
  'Dificuldade para lidar com mudanças, sons ou texturas',
]
export const levar = ['Caderneta da criança', 'Exames, laudos e receitas anteriores', 'Relatórios da escola e dos terapeutas', 'Vídeos curtos do comportamento que preocupa', 'Lista com as suas dúvidas']
export const perguntas = [
  ['Preciso de encaminhamento para marcar?', 'Pergunte pelo WhatsApp no momento do agendamento. A equipe informa o que é necessário.'],
  ['A criança precisa ir à consulta?', 'Em geral, sim: observar a criança faz parte da avaliação. Confirme no agendamento.'],
  ['O diagnóstico sai na primeira consulta?', 'Depende de cada caso. Algumas avaliações pedem retornos, relatórios e a participação de outros profissionais.'],
  ['Onde a doutora atende?', 'Em Campos dos Goytacazes (RJ), Barreiras e Luís Eduardo Magalhães (BA). Consulte as datas de cada cidade pelo WhatsApp.'],
]
