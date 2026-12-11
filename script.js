const levels = {
  easy: { label: "Начальный · 7–8 класс" },
  medium: { label: "Средний · 9–10 класс" },
  advanced: { label: "Продвинутый" }
};

const places = [
  {
    id: 1, title: "Лавочка-шпаргалка", video: "videos/01-bench.mp4", x: 14, y: 40,
    quote: "«Предмет математики столь серьёзен, что не следует упускать ни одной возможности сделать его более занимательным». — Блез Паскаль.",
    comment: "Формулы помогают записать большую мысль всего несколькими знаками. Давай проверим, как это работает!",
    tasks: {
      easy: { question: "На лавочке можно увидеть формулы из разных наук. Представь, что на четырёх пластинах вырезано по 3 формулы. Сколько формул всего?", hint: "Умножь количество пластин на количество формул на каждой.", solution: "4 пластины × 3 формулы = 12 формул.", answer: 12, tolerance: 0 },
      
medium: {
    question: "На лавочке-шпаргалке можно встретить формулу движения S = vt. Два велосипедиста одновременно выехали навстречу друг другу из двух пунктов, расстояние между которыми 36 км. Скорости велосипедистов — 10 км/ч и 8 км/ч. Через сколько часов они встретятся?",
    hint: "При движении навстречу друг другу скорости складываются. Раздели расстояние на сумму скоростей.",
    solution: "Скорость сближения: 10 + 8 = 18 км/ч. Время встречи: 36 / 18 = 2 часа.",
    answer: 2,
    tolerance: 0},
advanced: {
    question: "Для массы 2 г по формуле E = mc² получаем 1,8·10¹⁴ Дж. Переведи эту энергию в кВт·ч. Используй 1 кВт·ч = 3,6·10⁶ Дж.",
    solution: "1,8·10¹⁴ / 3,6·10⁶ = 5·10⁷ кВт·ч.",
    answerAlternatives: [["50000000"], ["5·10⁷ кВт·ч"]]
    }
    },
  },
  {
    id: 2, title: "Мозаика НГУ", video: "videos/02-mosaic.mp4", x: 14, y: 70,
    quote: "«Философия написана в величественной книге, которая постоянно открыта нашему взору… Написана же она на языке математики». — Галилео Галилей.",
    comment: "В мозаике есть изображения и символы, связанные с небом. Астрономам приходится измерять углы и работать с геометрией на сфере.",
    tasks: {
      easy: { question: "Три дуги составляют полный круг. Их градусные меры относятся как 3 : 4 : 5. Найди градусную меру каждой дуги.", hint: "В полном круге 360°. Сначала сложи части отношения: 3 + 4 + 5.", solution: "3 + 4 + 5 = 12 частей. 360° : 12 = 30° — одна часть. Дуги: 3·30° = 90°, 4·30° = 120°, 5·30° = 150°.", answerText: ["90", "120", "150"] },
      medium: { question: "У сферического треугольника три угла: 80°, 80° и 80°. Найди сумму углов. На сколько она больше 180°?", hint: "Сложи три угла, затем вычти 180°.", solution: "80° + 80° + 80° = 240°. Это на 240° − 180° = 60° больше 180°. На сфере сумма углов треугольника может быть больше 180°.", answerText: ["240", "60"] },
      advanced: { question: "У сферического треугольника углы 95°, 80° и 70°. Найди сумму углов и величину превышения над 180°.", hint: "Сначала найди сумму трёх углов, затем сравни её с 180°.", solution: "95° + 80° + 70° = 245°. Превышение: 245° − 180° = 65°.", answerText: ["245", "65"] }
    }
  },
  {
    id: 3, title: "Новосибирский государственный университет", shortTitle: "НГУ", video: "videos/03-nsu.mp4", x: 40, y: 25,
    quote: "",
    comment: "НГУ — место, где математика встречается с физикой, программированием и другими науками. Посмотрим, как математика помогает ориентироваться на плане.",
    tasks: {
      easy: { question: "На плане кампуса масштаб 1 : 2000. Расстояние между двумя зданиями на плане — 3 см. Каково настоящее расстояние в метрах?", hint: "1 см на плане соответствует 2000 см в реальности. Переведи сантиметры в метры.", solution: "3 · 2000 = 6000 см. 6000 см = 60 м.", answer: 60, tolerance: 0 },
      medium: { question: "Масштаб плана 1 : 5000. Длина дорожки на плане — 4,2 см. Найди её настоящую длину в метрах.", hint: "Умножь 4,2 на 5000, затем раздели сантиметры на 100.", solution: "4,2 · 5000 = 21000 см. 21000 : 100 = 210 м.", answer: 210, tolerance: 0 },
      advanced: { question: "На плане две дорожки длиной 6 см и 8 см образуют прямой угол. Масштаб плана 1 : 1000. Если проложить прямую дорожку между концами этих отрезков, какой будет её реальная длина?", hint: "Сначала найди гипотенузу по теореме Пифагора. Затем переведи её длину по масштабу: 1 см = 10 м.", solution: "По теореме Пифагора: √(6² + 8²) = √100 = 10 см на плане. При масштабе 1 : 1000 это 10·1000 = 10000 см = 100 м.", answer: 100, tolerance: 0 }
    }
  },
  {
    id: 4, title: "Институт математики имени Соболева", shortTitle: "Институт Соболева", video: "videos/04-sobolev.mp4", x: 40, y: 59,
    quote: "",
    comment: "В этом институте изучают сложные математические идеи. А начнём мы с понятной вещи — линейной функции.",
    tasks: {
      easy: { question: "Дана функция y = 2x + 3. Найди y, если x = 1. Проходит ли график через точку (1; 5)?", hint: "Подставь вместо x число 1 и выполни действия по порядку.", solution: "y = 2·1 + 3 = 5. Значит, точка (1; 5) лежит на графике.", answerText: ["5", "да"] },
      medium: { question: "Дана функция y = 2x + 3. Найди x, если y = 17.", hint: "Подставь y = 17: 17 = 2x + 3. Сначала вычти 3, затем раздели на 2.", solution: "17 = 2x + 3; 14 = 2x; x = 7.", answer: 7, tolerance: 0 },
      advanced: { question: "Найди точку пересечения графиков y = 2x + 3 и y = 12 − x. Укажи координаты (x; y).", hint: "В точке пересечения значения y равны. Приравняй выражения: 2x + 3 = 12 − x.", solution: "2x + 3 = 12 − x; 3x = 9; x = 3. Тогда y = 2·3 + 3 = 9. Точка пересечения (3; 9).", answerText: ["3", "9"] }
    }
  },
  {
    id: 5, title: "Мышь, вяжущая ДНК", video: "videos/05-dna-mouse.mp4", x: 63, y: 34,
    quote: "",
    comment: "ДНК имеет форму двойной спирали. Её можно описывать с помощью геометрии и теоремы Пифагора.",
    tasks: {
      easy: { question: "За один виток спирали точка проходит по окружности длиной примерно 6,28 нм и одновременно поднимается на 3,4 нм. Оцени длину витка по теореме Пифагора. Округли до десятых.", hint: "Представь прямоугольный треугольник с катетами 6,28 и 3,4. Найди √(6,28² + 3,4²).", solution: "L = √(6,28² + 3,4²) = √(39,44 + 11,56) = √51 ≈ 7,1 нм.", answer: 7.1, tolerance: 0.15 },
      medium: { question: "Длина витка спирали: L = √((2πR)² + h²). При R = 1 нм и h = 3,4 нм найди L. Используй π ≈ 3,14. Округли до сотых.", hint: "Сначала вычисли 2πR = 6,28. Затем возведи 6,28 и 3,4 в квадрат, сложи и извлеки корень.", solution: "L = √(6,28² + 3,4²) = √(39,4384 + 11,56) = √50,9984 ≈ 7,14 нм (около 7,15 нм при округлении промежуточных значений).", answer: 7.14, tolerance: 0.04 },
      advanced: { question: "Используй формулу L = √((2πR)² + h²). Если радиус витка R = 2 нм, а шаг h = 3,4 нм, найди длину витка. Используй π ≈ 3,14. Округли до десятых.", hint: "2πR = 2·3,14·2 = 12,56. Затем L = √(12,56² + 3,4²).", solution: "L = √(157,7536 + 11,56) = √169,3136 ≈ 13,0 нм.", answer: 13, tolerance: 0.15 }
    }
  },
  {
    id: 6, title: "ФыМыШатам", video: "videos/06-fymyshatam.mp4", x: 64, y: 70,
    quote: "«Вдохновение нужно в геометрии не меньше, чем в поэзии». — Александр Пушкин.",
    comment: "У этой скульптуры необычные колёса. Их форма напоминает треугольник Рело — фигуру постоянной ширины.",
    tasks: {
      easy: { question: "Периметр треугольника Рело со стороной a можно найти по формуле P = πa. Найди периметр при a = 6 см. Используй π ≈ 3,14.", hint: "Подставь 6 вместо a: P = 3,14·6.", solution: "P = πa = 3,14·6 = 18,84 см.", answer: 18.84, tolerance: 0.05 },
      medium: { question: "Сторона правильного треугольника a = 6 см. Периметр соответствующего треугольника Рело равен πa. Запиши точный ответ и приближённое значение.", hint: "Подставь a = 6 в формулу P = πa. Для приближённого ответа возьми π ≈ 3,14.", solution: "P = π·6 = 6π см ≈ 18,84 см (около 18,85 см при более точном π).", answer: 6*Math.PI, tolerance: 0.05 },
      advanced: { question: "У треугольника Рело сторона исходного правильного треугольника равна 9 см. Найди периметр фигуры в точном виде и приближённо до сотых.", hint: "Используй P = πa и подставь a = 9.", solution: "P = 9π см ≈ 9·3,14159 ≈ 28,27 см.", answer: 9*Math.PI, tolerance: 0.02 }
    }
  },
  {
    id: 7, title: "Башни «Гуси»", video: "videos/07-geese.mp4", x: 86, y: 33,
    quote: "",
    comment: "Башни наклонены, но их устойчивость рассчитана инженерами. Геометрия помогает оценить смещение верхней части здания.",
    tasks: {
      easy: { question: "Высота башни h = 56 м, угол наклона α = 8°. Известно, что sin 8° ≈ 0,14. Найди горизонтальное смещение верхнего края: x = h·sin α.", hint: "Подставь числа в формулу: x = 56·0,14.", solution: "x = 56·0,14 = 7,84 м.", answer: 7.84, tolerance: 0.01 },
      medium: { question: "Башня высотой 56 м наклонена на 8°. Используй sin 8° ≈ 0,1392. Найди горизонтальное смещение верхнего края и округли до десятых.", hint: "Умножь 56 на 0,1392.", solution: "x = 56·0,1392 = 7,7952 м ≈ 7,8 м.", answer: 7.8, tolerance: 0.06 },
      advanced: { question: "Башня высотой 56 м наклонена на 8°. Найди горизонтальное смещение верхнего края с точностью до сотых, используя sin 8° ≈ 0,13917.", hint: "Вычисли 56·0,13917 и округли результат до сотых.", solution: "x = 56·0,13917 = 7,79352 м ≈ 7,79 м.", answer: 7.79, tolerance: 0.015 }
    }
  },
  {
    id: 8, title: "Лента Мёбиуса", video: "videos/08-mobius.mp4", x: 87, y: 70,
    quote: "",
    comment: "Лента Мёбиуса удивительна: у неё одна сторона и один край. Здесь можно не только считать, но и провести настоящий эксперимент.",
    tasks: {
      easy: { question: "Сделай бумажную ленту Мёбиуса: перекрути полоску один раз и склей концы. Разрежь её вдоль средней линии. Что получится?", hint: "У ленты Мёбиуса одна непрерывная сторона. Разрез по середине не разделяет её на два отдельных кольца.", solution: "Получится одно длинное кольцо с двумя полуоборотами (двойным перекрутом). У ленты Мёбиуса одна сторона и один край.", semanticGroups: [
        ["одно длинное кольц", "одна длинная петл", "одно кольц", "одна петл", "единое кольц", "один замкнутый контур"],
        ["двойным перекрут", "двойной перекрут", "двумя полуоборот", "двумя оборот", "двумя перекруч", "двойное скручиван", "дважды перекруч", "двукратн перекрут", "два полуоборот"]
      ] },
      medium: { question: "Почему у ленты Мёбиуса говорят об одной стороне и одном крае? Объясни коротко своими словами.", hint: "Если вести пальцем по поверхности, не пересекая край, можно пройти по обеим видимым сторонам полоски и вернуться в исходную точку.", solution: "Из-за одного полуоборота перед склеиванием поверхность становится непрерывной: у неё одна сторона и один край. Если вести линию по поверхности, она постепенно проходит по обеим сторонам обычной полоски.", semanticGroups: [
        ["одна сторон", "односторонн", "одна поверхност", "непрерывн поверхност", "единственн поверхност"],
        ["один край", "одна границ", "единственн край", "единственн границ"]
      ] },
      advanced: { question: "В презентации описан ещё один опыт: ленту Мёбиуса разрезают не по средней линии, а вдоль линии на расстоянии одной трети ширины от края. Что получится?", hint: "Вспомни, что линия разреза проходит не по центру. Она разделяет исходную ленту на две полосы разной ширины, которые остаются связанными.", solution: "Получаются два сцеплённых кольца. Это отличается от разреза по средней линии, при котором выходит одно длинное кольцо с двойным перекрутом.", semanticGroups: [
        ["два кольц", "две петл", "два контур", "две лент", "пара колец"],
        ["сцеп", "связан", "переплет", "зацеп", "соединен"]
      ] }
    }
  }
];

const $ = id => document.getElementById(id);
const startScreen = $("startScreen"), mapScreen = $("mapScreen"), mapPoints = $("mapPoints");
const infoModal = $("infoModal"), levelModal = $("levelModal"), placeOverlay = $("placeOverlay");
const placeVideo = $("placeVideo"), videoPlaceholder = $("videoPlaceholder");
let activePlace = null, currentLevel = localStorage.getItem("mn-level") || "easy";
let completedPlaces = new Set(JSON.parse(localStorage.getItem("mn-completed") || "[]"));
let currentTaskCorrect = false;
let creditsTimer = null;
let typeTimer = null, typeAudio = null, mouseSoundOn = true;
const mouseSprite = $("mouseSprite"), mouseLine = $("mouseLine");
function setMouseMood(mood="talk"){
  if(mouseSprite) mouseSprite.src = `images/mouse-${mood}.png`;
}
function playPixelTick(){
  if(!mouseSoundOn) return;
  try{
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if(!AudioCtx) return;
    if(!typeAudio) typeAudio = new AudioCtx();
    if(typeAudio.state === "suspended") typeAudio.resume();
    const osc = typeAudio.createOscillator(), gain = typeAudio.createGain();
    osc.type = "square"; osc.frequency.value = 1280 + Math.random()*420;
    gain.gain.setValueAtTime(0.012,typeAudio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001,typeAudio.currentTime+0.018);
    osc.connect(gain); gain.connect(typeAudio.destination);
    osc.start(); osc.stop(typeAudio.currentTime+0.019);
  }catch(e){}
}
function typeMouseMessage(message,mood="talk"){
  if(typeTimer) clearInterval(typeTimer);
  setMouseMood(mood);
  mouseLine.textContent="";
  let i=0;
  typeTimer=setInterval(()=>{
    if(i>=message.length){clearInterval(typeTimer);typeTimer=null;return;}
    mouseLine.textContent+=message[i++];
    if(i%3===0 && message[i-1]!==" ") playPixelTick();
  },22);
}

function showInfo(title, text){ $("infoTitle").textContent=title; $("infoText").textContent=text; infoModal.classList.remove("hidden"); }
function openLevelChooser(){ levelModal.classList.remove("hidden"); }
function selectLevel(level){ currentLevel=level; localStorage.setItem("mn-level",level); $("currentLevelLabel").textContent=levels[level].label; levelModal.classList.add("hidden"); if(!startScreen.classList.contains("hidden")) showMap(); else renderMap(); }
function showMap(){ startScreen.classList.add("hidden"); mapScreen.classList.remove("hidden"); $("currentLevelLabel").textContent=levels[currentLevel].label; renderMap(); }
function showHome(){ closePlace(); mapScreen.classList.add("hidden"); startScreen.classList.remove("hidden"); }
function renderMap(){
  mapPoints.innerHTML="";
  places.forEach(place=>{
    const button=document.createElement("button");
    button.type="button"; button.className="map-point"+(completedPlaces.has(place.id)?" completed":"");
    button.style.left=place.x+"%"; button.style.top=place.y+"%";
    button.setAttribute("aria-label",`${place.id}. ${place.title}. Открыть видео и задание.`);
    const pin=document.createElement("span"); pin.className="pin-number"; pin.textContent=place.id;
    const label=document.createElement("span"); label.className="pin-label"; label.textContent=place.shortTitle||place.title;
    button.append(pin,label); button.addEventListener("click",()=>openPlace(place)); mapPoints.appendChild(button);
  });
  $("progressCount").textContent=`${completedPlaces.size} / ${places.length}`;
}
function openPlace(place){
  activePlace=place; currentTaskCorrect=false;
  $("placeNumber").textContent=`ОСТАНОВКА ${place.id} ИЗ ${places.length}`;
  $("placeTitle").textContent=place.title;
  $("videoStep").classList.remove("hidden"); $("taskStep").classList.add("hidden");
  placeVideo.pause(); placeVideo.removeAttribute("src"); placeVideo.load();
  videoPlaceholder.classList.add("hidden"); placeVideo.src=place.video; placeVideo.load();
  placeVideo.onerror=()=>videoPlaceholder.classList.remove("hidden");
  placeOverlay.classList.remove("hidden");
  typeMouseMessage("Привет! Сначала посмотри видео, а потом мы вместе разберём математическую загадку.","talk");
}
function closePlace(){ placeVideo.pause(); placeOverlay.classList.add("hidden"); activePlace=null; if(typeTimer){clearInterval(typeTimer);typeTimer=null;} }
function startTask(){
  if(!activePlace)return;
  placeVideo.pause(); $("videoStep").classList.add("hidden"); $("taskStep").classList.remove("hidden");
  const task=activePlace.tasks[currentLevel];
  $("taskLevelName").textContent=levels[currentLevel].label;
  $("taskCounter").textContent=`ЗАДАНИЕ ${activePlace.id} / 8`;
  $("taskQuestion").textContent=task.question;
  $("hintText").textContent=task.hint; $("solutionText").textContent=task.solution;
  $("hintBox").classList.add("hidden"); $("solutionBox").classList.add("hidden");
  $("feedbackBox").className="feedback hidden"; $("answerInput").value="";
  $("finishPlaceButton").classList.add("hidden"); currentTaskCorrect=false;
  setupCanvas();
  const mouseText = `${activePlace.quote ? activePlace.quote + " " : ""}${activePlace.comment} А теперь попробуй решить задачу!`;
  typeMouseMessage(mouseText,"talk");
}
function normalizeText(value){
  return value.toLowerCase().replaceAll("ё","е")
    .replace(/[«»“”\"'`]/g," ")
    .replace(/[.,;:!?()[\]{}]/g," ")
    .replace(/[—–-]/g," ")
    .replace(/\s+/g," ").trim();
}
function checkAnswer(task,value){
  if(task.answer!==undefined){
    const cleaned=value.toLowerCase().replace(/\s/g,"").replace(/,/g,".")
      .replace(/[мсмнквтчдж°]/g,"").replace(/·10\^?/g,"e").replace(/×10\^?/g,"e");
    const match=cleaned.match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/);
    const num=match?Number(match[0]):NaN;
    return Number.isFinite(num)&&Math.abs(num-task.answer)<=task.tolerance;
  }
  const clean=normalizeText(value);
  // Гибкая проверка смысловых признаков для открытых словесных ответов.
  // В каждой группе достаточно одного совпавшего корня/словосочетания,
  // но признаки из всех групп должны присутствовать одновременно.
  if(task.semanticGroups){
    const words = clean.split(" ").filter(Boolean);
    const phraseMatches = phrase => normalizeText(phrase).split(" ").filter(Boolean)
      .every(stem => words.some(word => word.startsWith(stem)));
    return task.semanticGroups.every(group => group.some(phraseMatches));
  }
  // Совместимость с остальными заданиями, где заданы точные варианты.
  if(task.answerAlternatives){
    return task.answerAlternatives.some(alternative=>
      alternative.every(phrase=>clean.includes(normalizeText(phrase)))
    );
  }
  if(task.answerText){return task.answerText.every(token=>clean.includes(normalizeText(token)));}
  if(task.answerIncludes){return task.answerIncludes.some(token=>clean.includes(normalizeText(token)));}
  return false;
}
function checkCurrentAnswer(){
  if(!activePlace)return;
  currentTaskCorrect=false; $("finishPlaceButton").classList.add("hidden");
  const task=activePlace.tasks[currentLevel], value=$("answerInput").value.trim();
  const box=$("feedbackBox"); box.classList.remove("hidden","good","try");
  if(!value){box.classList.add("try");box.textContent="Введи ответ в поле — и я его проверю."; typeMouseMessage("Впиши ответ в поле, и я проверю его!","talk"); return;}
  if(checkAnswer(task,value)){
    box.classList.add("good");box.textContent="Верно! Отличная работа. Эту остановку можно засчитать."; typeMouseMessage("Правильно! Отличная работа. Ещё одна математическая загадка разгадана!","happy");
    currentTaskCorrect=true; $("finishPlaceButton").classList.remove("hidden");
  }else{
    box.classList.add("try");box.textContent="Пока не совпало. Попробуй ещё раз или попроси меня показать решение."; typeMouseMessage("Почти! Проверь вычисления. Если нужно, я дам подсказку.","think");
  }
}
function showSolution(){
  $("solutionBox").classList.remove("hidden");
  typeMouseMessage("Вот полное решение. Внимательно посмотри на ход рассуждений, а затем впиши итоговый ответ в поле — только так мы сможем засчитать остановку!","think");
  const box=$("feedbackBox");box.className="feedback try";box.textContent="Решение показано, но для прохождения всё равно нужно самостоятельно вписать правильный итоговый ответ.";
  $("finishPlaceButton").classList.add("hidden");
}
function finishPlace(){
  if(!activePlace||!currentTaskCorrect)return;
  completedPlaces.add(activePlace.id);localStorage.setItem("mn-completed",JSON.stringify([...completedPlaces]));renderMap();
  const allDone=completedPlaces.size===places.length;
  closePlace();
  if(allDone) showCertificate(); else showToast("Остановка пройдена! Возвращайся на карту за следующей звёздочкой.");
}
let toastTimer;
function showToast(message){const toast=$("toast");toast.textContent=message;toast.classList.remove("hidden");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.add("hidden"),3200);}
function showCertificate(){
  const overlay=$("completionOverlay"), chest=$("voxelChest"), certificate=$("certificateCard"), credits=$("creditsCard");
  if(creditsTimer) clearTimeout(creditsTimer);
  credits.classList.add("hidden"); certificate.classList.add("hidden"); chest.classList.remove("open","hidden");
  overlay.classList.remove("hidden");
  window.setTimeout(()=>chest.classList.add("open"),450);
  window.setTimeout(()=>certificate.classList.remove("hidden"),1050);
  creditsTimer=null;
}
function showCredits(){
  $("certificateCard").classList.add("hidden"); $("voxelChest").classList.add("hidden"); $("creditsCard").classList.remove("hidden");
}
function hideCompletion(){
  if(creditsTimer) clearTimeout(creditsTimer);
  $("completionOverlay").classList.add("hidden"); $("voxelChest").classList.remove("hidden","open");
  $("certificateCard").classList.add("hidden"); $("creditsCard").classList.add("hidden");
}

// Простая интерактивная доска: мышь, палец, отмена и очистка.
const canvas=$("workCanvas"), ctx=canvas.getContext("2d");let drawing=false,lastPoint=null,undoStack=[];
function saveCanvasState(){try{undoStack.push(canvas.toDataURL());if(undoStack.length>20)undoStack.shift();}catch(e){}}
function resizeCanvas(preserve=true){
  if(!canvas.clientWidth)return;
  let snapshot=null;if(preserve&&canvas.width&&canvas.height){try{snapshot=canvas.toDataURL();}catch(e){}}
  const ratio=window.devicePixelRatio||1,w=canvas.clientWidth,h=canvas.clientHeight;
  canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);
  ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle="#202033";
  if(snapshot){const img=new Image();img.onload=()=>ctx.drawImage(img,0,0,w,h);img.src=snapshot;}
}
function setupCanvas(){undoStack=[];resizeCanvas(false);}
function pointerPosition(event){const rect=canvas.getBoundingClientRect();return{x:event.clientX-rect.left,y:event.clientY-rect.top};}
canvas.addEventListener("pointerdown",event=>{event.preventDefault();drawing=true;canvas.setPointerCapture(event.pointerId);saveCanvasState();lastPoint=pointerPosition(event);ctx.beginPath();ctx.moveTo(lastPoint.x,lastPoint.y);ctx.lineWidth=Number($("penSize").value);});
canvas.addEventListener("pointermove",event=>{if(!drawing)return;event.preventDefault();const p=pointerPosition(event);ctx.lineTo(p.x,p.y);ctx.stroke();lastPoint=p;});
function stopDrawing(){drawing=false;lastPoint=null;}
canvas.addEventListener("pointerup",stopDrawing);canvas.addEventListener("pointercancel",stopDrawing);canvas.addEventListener("lostpointercapture",stopDrawing);
function restoreCanvas(data){const img=new Image();img.onload=()=>{ctx.clearRect(0,0,canvas.clientWidth,canvas.clientHeight);ctx.drawImage(img,0,0,canvas.clientWidth,canvas.clientHeight);};img.src=data;}
$("undoButton").addEventListener("click",()=>{const last=undoStack.pop();if(last)restoreCanvas(last);});
$("clearButton").addEventListener("click",()=>{saveCanvasState();ctx.clearRect(0,0,canvas.clientWidth,canvas.clientHeight);});
window.addEventListener("resize",()=>{if(!$("taskStep").classList.contains("hidden"))resizeCanvas(true);});

$("startButton").addEventListener("click",openLevelChooser);
$("aboutButton").addEventListener("click",()=>showInfo("О проекте","Это виртуальная экскурсия-квест по математическим достопримечательностям Новосибирского Академгородка. Смотри авторские видео, знакомься с объектами и решай задачи трёх уровней сложности."));
$("rulesButton").addEventListener("click",()=>showInfo("Правила","Выбери уровень сложности, затем нажимай на номера или объекты на карте. На каждой остановке посмотри видео, прочитай комментарий мышки и реши задачу. Если понадобится помощь, попроси мышку дать подсказку или показать решение. Чтобы пройти остановку, обязательно впиши правильный ответ. Записи можно делать на рабочей доске мышкой или пальцем."));
$("closeInfoModal").addEventListener("click",()=>infoModal.classList.add("hidden"));infoModal.addEventListener("click",e=>{if(e.target===infoModal)infoModal.classList.add("hidden");});
$("closeLevelModal").addEventListener("click",()=>levelModal.classList.add("hidden"));
levelModal.querySelectorAll("[data-level]").forEach(button=>{
  button.type="button";
  button.addEventListener("click",event=>{
    event.preventDefault(); event.stopPropagation();
    const chosen=button.dataset.level;
    if(chosen && levels[chosen]) selectLevel(chosen);
  });
});
$("mouseSoundButton").addEventListener("click",()=>{
  mouseSoundOn=!mouseSoundOn;
  $("mouseSoundButton").textContent=mouseSoundOn?"♪ Звук: вкл.":"♪ Звук: выкл.";
  $("mouseSoundButton").setAttribute("aria-pressed",String(mouseSoundOn));
});
$("settingsButton").addEventListener("click",openLevelChooser);
$("homeButton").addEventListener("click",showHome);
$("closePlace").addEventListener("click",closePlace);placeOverlay.addEventListener("click",e=>{if(e.target===placeOverlay)closePlace();});
$("toTaskButton").addEventListener("click",startTask);$("backToVideoButton").addEventListener("click",()=>{placeVideo.pause();$("taskStep").classList.add("hidden");$("videoStep").classList.remove("hidden");});
$("hintButton").addEventListener("click",()=>{
  $("hintBox").classList.toggle("hidden");
  if(!$("hintBox").classList.contains("hidden")) typeMouseMessage($("hintText").textContent,"think");
});$("solutionButton").addEventListener("click",showSolution);$("checkButton").addEventListener("click",checkCurrentAnswer);$("answerInput").addEventListener("input",()=>{currentTaskCorrect=false;$("finishPlaceButton").classList.add("hidden");});$("answerInput").addEventListener("keydown",e=>{if(e.key==="Enter")checkCurrentAnswer();});$("finishPlaceButton").addEventListener("click",finishPlace);
$("showCreditsButton").addEventListener("click",showCredits);
$("returnToMapButton").addEventListener("click",()=>{hideCompletion();mapScreen.classList.remove("hidden");renderMap();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){infoModal.classList.add("hidden");levelModal.classList.add("hidden");if(!placeOverlay.classList.contains("hidden"))closePlace();}});
renderMap();
