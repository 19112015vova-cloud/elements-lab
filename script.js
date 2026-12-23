'use strict';

// Типы элементов: класс с цветом и объяснение простыми словами
const TYPES = {
  'щелочной металл': { css: 't-alkali', title: 'Щелочные металлы', hint: 'Мягкие и очень активные: бурно реагируют даже с водой.' },
  'щёлочноземельный металл': { css: 't-alkaline', title: 'Щёлочноземельные металлы', hint: 'Активные, но спокойнее щелочных. Среди них кальций из наших костей.' },
  'переходный металл': { css: 't-transition', title: 'Переходные металлы', hint: 'Обычно крепкие и блестящие: железо, медь, золото.' },
  'постпереходный металл': { css: 't-post', title: 'Постпереходные металлы', hint: 'Металлы помягче, многие легко плавятся: олово, свинец.' },
  'полуметалл': { css: 't-metalloid', title: 'Полуметаллы', hint: 'Что-то среднее между металлом и неметаллом. Нужны для электроники.' },
  'неметалл': { css: 't-nonmetal', title: 'Неметаллы', hint: 'Не похожи на металл. Из них в основном состоит всё живое.' },
  'галоген': { css: 't-halogen', title: 'Галогены', hint: 'Очень активные: легко соединяются с металлами, и получаются соли.' },
  'благородный газ': { css: 't-noble', title: 'Благородные газы', hint: 'Тихони: почти ни с чем не соединяются.' },
  'лантаноид': { css: 't-lanthanide', title: 'Лантаноиды', hint: 'Металлы, похожие друг на друга, как братья. Нужны для магнитов и экранов.' },
  'актиноид': { css: 't-actinide', title: 'Актиноиды', hint: 'Тяжёлые металлы, которые сами понемногу распадаются. Это называют радиоактивностью.' },
  'свойства неизвестны': { css: 't-unknown', title: 'Свойства неизвестны', hint: 'Этих атомов получили так мало, что их характер ещё не изучен.' },
};

// Отдельные строки под таблицей
const SERIES = [
  { type: 'лантаноид', title: 'Лантаноиды', range: '57–71', first: 57, period: 6, row: 10 },
  { type: 'актиноид', title: 'Актиноиды', range: '89–103', first: 89, period: 7, row: 11 },
];

// Словарик: если трудное слово есть в рассказе, карточка его объяснит
const WORDS = [
  [/(^|[^а-яё])газ(а|ы|ом)?([^а-яё]|$)/i, 'Газ', 'вещество, которое летает и расползается во все стороны, как воздух. Его обычно не видно, и в руку его не возьмёшь.'],
  [/(^|[^а-яё])металл/i, 'Металл', 'обычно твёрдый и блестящий, проводит тепло и электричество. Из металла сделаны ложка, ключ и гвоздь.'],
  [/неметалл/i, 'Неметалл', 'вещество, не похожее на металл: обычно не блестит и плохо проводит электричество.'],
  [/жидк(ость|ий|ие|им)/i, 'Жидкость', 'то, что можно налить в стакан: она течёт, как вода.'],
  [/кристалл/i, 'Кристалл', 'твёрдый кусочек с ровными гранями, как крупинка соли или снежинка.'],
  [/микросхем/i, 'Микросхема', 'крошечная деталь, которая «думает» внутри телефона и компьютера.'],
  [/радиоактивн/i, 'Радиоактивный', 'сам понемногу распадается и испускает невидимые лучи. Они могут быть опасны.'],
  [/сплав/i, 'Сплав', 'смесь металлов, которые расплавили вместе.'],
  [/реактор/i, 'Атомный реактор', 'огромная «печка», где тепло получают из атомов, а не из огня.'],
  [/соединени/i, 'Соединение', 'вещество, в котором атомы разных элементов крепко сцеплены, как детальки конструктора.'],
  [/сверхтяжёл/i, 'Сверхтяжёлый', 'его атомы одни из самых тяжёлых на свете, поэтому они быстро разваливаются.'],
];

const $ = (id) => document.getElementById(id);
const card = $('card');

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function putAt(node, row, column) {
  node.style.gridRow = row;
  node.style.gridColumn = column;
  $('table').append(node);
}

function formatMass(element) {
  return element.massApprox ? `[${element.mass}]` : String(element.mass).replace('.', ',');
}

function makeCell(element) {
  const cell = make('button', `cell ${TYPES[element.type].css}`);
  cell.type = 'button';
  cell.id = `el-${element.number}`;
  cell.setAttribute('aria-label', `${element.name}, номер ${element.number}, ${element.type}`);
  cell.append(
    make('span', 'cell-number', element.number),
    make('span', 'cell-symbol', element.symbol),
    make('span', 'cell-name', element.name),
  );
  cell.addEventListener('click', () => openCard(element));
  return cell;
}

// Первый столбец сетки занят номерами периодов, первая строка — номерами групп
function drawTable(elements) {
  for (let group = 1; group <= 18; group++) putAt(make('div', 'axis', group), 1, group + 1);
  for (let period = 1; period <= 7; period++) putAt(make('div', 'axis', period), period + 1, 1);

  for (const element of elements) {
    const series = SERIES.find((s) => s.type === element.type);
    if (series) putAt(makeCell(element), series.row, element.number - series.first + 4);
    else putAt(makeCell(element), element.period + 1, element.group + 1);
  }

  const gap = make('div', 'gap-row');
  gap.style.gridRow = 9;
  $('table').append(gap);

  for (const series of SERIES) {
    const label = make('div', 'row-label', series.title);
    label.append(make('span', '', series.range));
    putAt(label, series.row, '1 / 4');

    const link = make('button', `cell cell-link ${TYPES[series.type].css}`);
    link.type = 'button';
    link.setAttribute('aria-label', `${series.title}, номера ${series.range}: перейти к строке внизу`);
    link.append(make('b', '', series.range), make('span', 'cell-name', 'ниже ↓'));
    link.addEventListener('click', () => {
      const first = $(`el-${series.first}`);
      first.focus({ preventScroll: true });
      first.scrollIntoView({ block: 'center', inline: 'center' });
    });
    putAt(link, series.period + 1, 4);
  }
}

function drawLegend() {
  for (const type of Object.values(TYPES)) {
    const item = make('li', type.css);
    const text = make('div');
    text.append(make('b', '', type.title), make('span', '', type.hint));
    item.append(make('i'), text);
    $('legend').append(item);
  }
}

function openCard(element) {
  const type = TYPES[element.type];
  card.className = `card ${type.css}`;
  $('card-symbol').textContent = element.symbol;
  $('card-number').textContent = `Элемент № ${element.number}`;
  $('card-name').textContent = element.name;

  const story = [
    ['Что это?', element.what],
    ['Где встречается?', element.where],
    ['Удивительно!', element.wow],
  ];
  $('card-story').replaceChildren(...story.flatMap(([title, text]) => [make('h3', '', title), make('p', '', text)]));

  const allText = story.map(([, text]) => text).join(' ');
  const words = WORDS.filter(([pattern]) => pattern.test(allText));
  $('card-words').hidden = words.length === 0;
  $('card-words').replaceChildren(make('h3', '', 'Словарик'), ...words.map(([, word, meaning]) => {
    const line = make('p');
    line.append(make('b', '', word), ` — ${meaning}`);
    return line;
  }));

  const rows = [
    ['Тип', element.type, type.hint],
    ['Атомная масса', formatMass(element), element.massApprox
      ? 'Насколько тяжёлый один атом. Скобки значат, что элемент сам распадается, поэтому вес примерный.'
      : 'Насколько тяжёлый один атом. Самый лёгкий, водород, весит около 1.'],
    ['Группа', element.group ?? 'нет', element.group
      ? 'Номер столбца. В одном столбце часто стоят похожие элементы.'
      : 'Этот элемент стоит в отдельной строке под таблицей.'],
    ['Период', element.period, 'Номер ряда. Он показывает, сколько слоёв у атома.'],
  ];
  $('card-data').replaceChildren(...rows.map(([name, value, hint]) => {
    const row = make('div');
    const data = make('dd');
    data.append(make('b', '', value), make('small', '', hint));
    row.append(make('dt', '', name), data);
    return row;
  }));

  card.showModal();
  card.scrollTop = 0;
  document.body.classList.add('locked');
}

$('card-close').addEventListener('click', () => card.close());
// Нажатие мимо карточки попадает на сам dialog, а не на его содержимое
card.addEventListener('click', (event) => { if (event.target === card) card.close(); });
card.addEventListener('close', () => document.body.classList.remove('locked'));

async function start() {
  drawLegend();
  try {
    const response = await fetch('data/elements.json?v=2');
    if (!response.ok) throw new Error(`Ошибка ${response.status}`);
    drawTable(await response.json());
    $('status').hidden = true;
    $('scroller').hidden = false;
  } catch (error) {
    console.error(error);
    $('status').textContent = location.protocol === 'file:'
      ? 'Таблица не загрузилась: браузер не читает данные, если открыть файл двойным щелчком. Открой сайт по ссылке в интернете.'
      : 'Таблица не загрузилась. Проверь интернет и обнови страницу.';
  }
}

start();
