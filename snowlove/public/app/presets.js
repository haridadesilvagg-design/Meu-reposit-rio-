/* Snow love: modelos de presente, músicas e preços (compartilhado entre criador e página do presente) */
(function (g) {
  const A = (id) => ({
    cover: `/img/${id}-cover.webp`,
    open: `/img/${id}-open.mp4`,
    loop: `/img/${id}-loop.mp4`,
    end: `/img/${id}-end.webp`,
  });

  const PRESETS = [
    {
      id: 'xmas-north-pole-letter', occasion: 'christmas', name: 'Carta do Polo Norte',
      tagline: 'Veludo vermelho, selo dourado e azevinho que se acende', hint: 'Toque no selo',
      kind: 'tap', overlay: 'monogram', mono: { x: 50.3, y: 55.5, size: 23, color: 'rgba(96,62,20,.92)' }, nameY: 85,
      hotspot: { x: 50, y: 53, size: 24 }, ink: 'light',
      hero: { top: 30, color: '#7a1d22', scrim: 'rgba(244,238,228,.55)' },
      palette: { paper: '#f0e8de', card: '#fbf7f0', ink: '#3a2a22', accent: '#8f1d24', muted: '#8b7764' },
      closing: 'Feliz Natal', music: 'silent_night', ambient: 'gold',
    },
    {
      id: 'xmas-snow-globe', occasion: 'christmas', name: 'Globo de Neve',
      tagline: 'Chacoalhe o celular e entre na vilinha', hint: 'Toque no globo',
      kind: 'tap', overlay: 'name', nameY: 72, hotspot: { x: 50, y: 33, size: 46 }, ink: 'light',
      hero: { top: 28, color: '#f3e6c8', shadow: '0 2px 18px rgba(0,0,0,.6)' },
      palette: { paper: '#0c1d33', card: '#12284a', ink: '#e6ecf5', accent: '#e3c37f', muted: '#93a3bd' },
      closing: 'Feliz Natal', music: 'winter_wonderland', ambient: 'snow',
    },
    {
      id: 'xmas-frost-window', occasion: 'christmas', name: 'Janela Congelada',
      tagline: 'Desembace o vidro e espie a noite de Natal', hint: 'Passe o dedo no vidro',
      kind: 'frost', overlay: 'none', nameY: 80, hotspot: { x: 50, y: 50, size: 30 }, ink: 'light',
      hero: { top: 24, color: '#fff3dc', shadow: '0 2px 22px rgba(20,8,0,.85)', scrim: 'rgba(26,12,4,.55)' },
      palette: { paper: '#1e140d', card: '#2a1d14', ink: '#f2e6d4', accent: '#e0b36a', muted: '#a8957e' },
      closing: 'Feliz Natal', music: 'silent_night', ambient: 'snow',
    },
    {
      id: 'xmas-golden-star', occasion: 'christmas', name: 'Estrela Dourada',
      tagline: 'Uma estrela antiga que se abre para o céu', hint: 'Toque na estrela',
      kind: 'tap', overlay: 'name', nameY: 84, hotspot: { x: 47, y: 40, size: 34 }, ink: 'light',
      hero: { top: 32, color: '#f2dca6', shadow: '0 2px 20px rgba(0,6,20,.85)' },
      palette: { paper: '#0b1420', card: '#111d2e', ink: '#e7e2d4', accent: '#e2c27a', muted: '#8d97ad' },
      closing: 'Feliz Natal', music: 'silent_night', ambient: 'stars',
    },
    {
      id: 'love-red-rose', occasion: 'love', name: 'Caixa de Rosas',
      tagline: 'Veludo vinho, laço de cetim e rosas lá dentro', hint: 'Toque no laço',
      kind: 'tap', overlay: 'monogram', mono: { x: 50.2, y: 56, size: 9.5, color: 'rgba(98,66,22,.95)' }, nameY: 86,
      hotspot: { x: 50, y: 48, size: 30 }, ink: 'light',
      hero: { top: 30, color: '#f5dcc9', shadow: '0 2px 22px rgba(30,0,4,.9)' },
      palette: { paper: '#1c0306', card: '#2a0a0f', ink: '#f1e3e0', accent: '#e88a8f', muted: '#a88c8f' },
      closing: 'Eu te amo', music: 'our_love_waltz', ambient: 'petals',
    },
    {
      id: 'love-satin-letter', occasion: 'love', name: 'Carta de Cetim',
      tagline: 'Cetim rosé, selo perolado e laço de fita', hint: 'Toque no selo',
      kind: 'tap', overlay: 'monogram', mono: { x: 50, y: 50, size: 27, color: 'rgba(136,102,104,.95)' }, nameY: 85,
      hotspot: { x: 50, y: 50, size: 26 }, ink: 'dark',
      hero: { top: 30, color: '#7a4450', scrim: 'rgba(240,232,228,.5)' },
      palette: { paper: '#e4d9d4', card: '#f8f1ee', ink: '#4a3336', accent: '#a3505f', muted: '#9a8686' },
      closing: 'Sempre você', music: 'our_love_waltz', ambient: 'petals',
    },
    {
      id: 'birthday-balloon', occasion: 'birthday', name: 'Balão Rosa',
      tagline: 'Estoure e o confete cai', hint: 'Estoure o balão',
      kind: 'tap', overlay: 'name', nameY: 40, hotspot: { x: 47, y: 17, size: 34 }, ink: 'dark',
      hero: { top: 38, color: '#22385c', scrim: 'rgba(225,238,243,.5)' },
      palette: { paper: '#d2e3e8', card: '#f5fafc', ink: '#26324a', accent: '#d64f92', muted: '#7d8ea6' },
      closing: 'Feliz aniversário', music: 'happy_birthday', ambient: 'confetti',
    },
    {
      id: 'thanks-bouquet', occasion: 'thanks', name: 'Buquê de Rosas',
      tagline: 'Rosas cor-de-rosa para dizer obrigado', hint: 'Toque nas rosas',
      kind: 'tap', overlay: 'name', nameCaps: true, nameY: 86, hotspot: { x: 47, y: 30, size: 40 }, ink: 'dark',
      hero: { top: 31, color: '#6b3a4a' },
      palette: { paper: '#e8e4e1', card: '#fbf9f8', ink: '#46353a', accent: '#b45773', muted: '#9b8a8f' },
      closing: 'Meu muito obrigado', music: 'thankful_people', ambient: 'petals',
    },
  ].map((p) => Object.assign(p, { assets: A(p.id) }));

  const OCCASIONS = { christmas: 'Natal', love: 'Amor', birthday: 'Aniversário', thanks: 'Agradecimento' };

  const AR = 'https://archive.org/download/';
  const MUSIC = [
    { id: 'silent_night', name: 'Silent Night', url: AR + '78_silent-night_genoa-keawe-and-her-hula-maids_gbia0509705b/SILENT%20NIGHT%20-%20GENOA%20KEAWE%20and%20Her%20Hula%20Maids.mp3' },
    { id: 'winter_wonderland', name: 'Winter Wonderland', url: AR + '78_winter-wonderland_michael-reed-the-peter-pan-orchestra-vicky-kasen_gbia0534322a/WINTER%20WONDERLAND%20-%20MICHAEL%20REED%20-%20the%20Peter%20Pan%20Orchestra.mp3' },
    { id: 'a_guid_new_year', name: 'A Guid New Year', url: AR + '78_a-guid-new-year_the-five-smith-brothers-livingstone-hume-gleadhill_gbia3029249b/A%20GUID%20NEW%20YEAR%20-%20THE%20FIVE%20SMITH%20BROTHERS.mp3' },
    { id: 'our_love_waltz', name: "I'd Love to Waltz Through Life", url: AR + '78_id-love-to-waltz-through-life-with-you_kaplans-melodists-victor-herbert_gbia0321798b/I%27D%20LOVE%20TO%20WALTZ%20THROUGH%20LIFE%20WITH%20Y%20-%20KAPLAN%27S%20MELODISTS.mp3' },
    { id: 'toccata_fugue', name: 'Toccata & Fugue (D Minor)', url: AR + '78_toccata-and-fugue-in-d-minor-part-1_g-thalben-ball-bach_gbia3042835a/TOCCATA%20AND%20FUGUE%20IN%20D%20MINOR-PART%201%20-%20G.%20THALBEN%20BALL.mp3' },
    { id: 'thankful_people', name: 'Come, Ye Thankful People', url: AR + '78_come-ye-thankful-people_gbia8000637bc/Come%2C%20Ye%20Thankful%20People.mp3' },
    { id: 'stars_and_stripes', name: 'Stars and Stripes Forever', url: AR + '78_stars-and-stripes-forever_gbia0275899a/Stars%20and%20Stripes%20Forever.mp3' },
    { id: 'happy_birthday', name: 'Happy Birthday', url: AR + '78_happy-birthday-to-you-part-ii_the-sandpipers-mitch-miller-and-orchestra_gbia0534547b/HAPPY%20BIRTHDAY%20TO%20YOU%20PART%20II%20-%20THE%20SANDPIPERS.mp3' },
  ];

  const EXTRAS = [
    { id: 'morePhotos', name: 'Mais fotos', desc: 'Até 15 fotos em vez de 5, no álbum do presente.' },
    { id: 'voice', name: 'Mensagem de voz', desc: 'Grave um áudio. A pessoa ouve na sua voz.' },
    { id: 'youtube', name: 'Música do YouTube', desc: 'A música de vocês, de qualquer vídeo do YouTube.' },
    { id: 'openAt', name: 'Abrir só na data', desc: 'Fica trancado com contagem regressiva até o momento certo.' },
    { id: 'voucher', name: 'Vale-presente', desc: 'Um vale (iFood, Pix, um jantar…) que a pessoa revela tocando.' },
  ];

  const BASE_CENTS = 1990, EXTRA_CENTS = 490, BUNDLE_CAP_CENTS = 1290;
  function priceCents(extrasOn) {
    const n = extrasOn.length;
    const ex = n >= 3 ? Math.min(n * EXTRA_CENTS, BUNDLE_CAP_CENTS) : n * EXTRA_CENTS;
    return BASE_CENTS + ex;
  }
  const brl = (c) => 'R$ ' + (c / 100).toFixed(2).replace('.', ',');

  const SAMPLE_LETTERS = {
    christmas: (to) => `${to},\n\nEsse ano foi corrido, mas cada pedaço dele ficou melhor porque você estava junto.\n\nQue esse Natal seja leve, cheio de risada boa e de tudo aquilo que faz a gente se sentir em casa.\n\nQue sorte a minha ter você. De verdade.`,
    love: (to) => `${to},\n\nCom você, até os dias mais simples viram um momento para guardar.\n\nObrigado por ser o meu lugar favorito.`,
    birthday: (to) => `${to},\n\nFeliz aniversário! Que esse novo ano venha cheio de coisas boas, risadas e gente que te faz bem.\n\nVocê merece tudo isso e mais um pouco.`,
    thanks: (to) => `${to},\n\nNem sempre eu digo, mas tudo o que você fez por mim faz diferença todos os dias.\n\nObrigado, de coração.`,
  };

  g.SL = { PRESETS, OCCASIONS, MUSIC, EXTRAS, priceCents, brl, SAMPLE_LETTERS,
    preset: (id) => PRESETS.find((p) => p.id === id) || PRESETS[0],
    music: (id) => MUSIC.find((m) => m.id === id) };
  if (typeof module !== 'undefined') module.exports = g.SL;
})(typeof window !== 'undefined' ? window : globalThis);
