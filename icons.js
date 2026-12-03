/* مِكس — inline icon set (no external fonts, no emoji dependency) */
(function () {
  var P = {
    calculator: '<rect x="4" y="2.5" width="16" height="19" rx="3.5"/><rect x="7.2" y="6" width="9.6" height="3.6" rx="1.2"/><circle cx="8.6" cy="13.8" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="13.8" r="1" fill="currentColor" stroke="none"/><circle cx="15.4" cy="13.8" r="1" fill="currentColor" stroke="none"/><circle cx="8.6" cy="17.4" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="17.4" r="1" fill="currentColor" stroke="none"/><circle cx="15.4" cy="17.4" r="1" fill="currentColor" stroke="none"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.4V12l3.2 2"/>',
    timer: '<circle cx="12" cy="13.6" r="7.4"/><path d="M12 10v3.6l2.2 1.6M9.2 2.6h5.6"/>',
    stopwatch: '<circle cx="12" cy="13.6" r="7.4"/><path d="M12 13.6V9.4M10 2.6h4"/>',
    alarm: '<circle cx="12" cy="13" r="7"/><path d="M12 9.4V13l2.4 1.5M5.2 4.6 3 6.6M18.8 4.6 21 6.6"/>',
    calendar: '<rect x="3.5" y="4.5" width="17" height="16" rx="3.5"/><path d="M3.5 9.2h17M8 2.6v3.8M16 2.6v3.8"/>',
    money: '<rect x="2.6" y="6" width="18.8" height="12" rx="2.8"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01M18 12h.01"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="3.5"/><path d="M3 10.2h18M16.4 14.6h.01"/>',
    bank: '<path d="M3 9.6 12 4l9 5.6M5.2 10.4v8M9.6 10.4v8M14.4 10.4v8M18.8 10.4v8M3 20.6h18"/>',
    percent: '<circle cx="7.6" cy="7.6" r="2.6"/><circle cx="16.4" cy="16.4" r="2.6"/><path d="M19 5 5 19"/>',
    chart: '<path d="M4 19.4v-6M9.4 19.4V8M14.8 19.4v-9M20.2 19.4V4.6M2.6 19.4h18.8"/>',
    tag: '<path d="M20.6 12.6 12.4 20.8 3.4 11.8V3.4h8.4z"/><circle cx="7.8" cy="7.8" r="1.5"/>',
    scale: '<path d="M12 3.4v17.2M4.6 7.4h14.8M7.4 7.4 4.4 13.6h6zM16.6 7.4l-3 6.2h6z"/>',
    ruler: '<rect x="2.5" y="8" width="19" height="8" rx="2.4"/><path d="M7 8v3.2M11 8v4.2M15 8v3.2M19 8v4.2"/>',
    hash: '<path d="M9.4 3.2 7.8 20.8M16.2 3.2 14.6 20.8M3.6 8.6h17M2.6 15.4h17"/>',
    sigma: '<path d="M18.4 5.2H7.2l6 6.8-6 6.8h11.2"/>',
    heart: '<path d="M12 20.2S4.4 15.4 4.4 10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.6 3c0 5.2-7.6 10-7.6 10z"/>',
    activity: '<path d="M2.4 12h4l2.4-6 4 12 2.4-6h6.4"/>',
    droplet: '<path d="M12 3.2s6 6.5 6 10.6a6 6 0 0 1-12 0C6 9.7 12 3.2 12 3.2z"/>',
    flame: '<path d="M12 3.2s5 4.6 5 9a5 5 0 0 1-10 0c0-2 1-3.6 2-4.6 0 2 1 3 2 3s1-2 1-7.4z"/>',
    dumbbell: '<path d="M4 9v6M7.2 7v10M16.8 7v10M20 9v6M7.2 12h9.6"/>',
    apple: '<path d="M12 8.2c-1.6-2.2-5.2-2.6-6.7 0-1.6 2.7.2 8.2 3.1 10.2 1.3.9 2.5.3 3.6.3s2.3.6 3.6-.3c2.9-2 4.7-7.5 3.1-10.2-1.5-2.6-5.1-2.2-6.7 0z"/><path d="M12 8.2c0-2 1-3.6 3.2-4.2"/>',
    book: '<path d="M4.2 5.6A2.6 2.6 0 0 1 6.8 3H20v15H6.8a2.6 2.6 0 0 0-2.6 2.6z"/><path d="M4.2 20.6A2.6 2.6 0 0 1 6.8 18H20"/>',
    graduation: '<path d="M2.6 8.6 12 4.2l9.4 4.4L12 13z"/><path d="M6.4 10.8V16c0 1.7 2.6 3 5.6 3s5.6-1.3 5.6-3v-5.2"/>',
    note: '<rect x="4.2" y="3.2" width="15.6" height="17.6" rx="3"/><path d="M8.2 8h7.6M8.2 12h7.6M8.2 16h4.6"/>',
    check: '<path d="M4.2 12.6 9 17.4 20 6.4"/>',
    checklist: '<path d="M4 6.6 5.8 8.4 9.2 5M4 13.6 5.8 15.4 9.2 12M12.4 7h7.6M12.4 14h7.6"/>',
    list: '<path d="M8.4 6h12.2M8.4 12h12.2M8.4 18h12.2M3.6 6h.01M3.6 12h.01M3.6 18h.01"/>',
    target: '<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.4"/><circle cx="12" cy="12" r=".9" fill="currentColor" stroke="none"/>',
    bookmark: '<path d="M6.2 3.6h11.6v17l-5.8-4.4-5.8 4.4z"/>',
    text: '<path d="M4 6.4h16M4 12h12.4M4 17.6h8.4"/>',
    type: '<path d="M4 6.2V4.6h16v1.6M12 4.6v15M9.2 19.6h5.6"/>',
    link: '<path d="M9.6 14.4 14.4 9.6"/><path d="M10.6 7.4 12.6 5.4a4 4 0 0 1 5.7 5.7l-2 2M13.4 16.6l-2 2a4 4 0 0 1-5.7-5.7l2-2"/>',
    code: '<path d="m9 8-4.4 4L9 16M15 8l4.4 4L15 16"/>',
    terminal: '<rect x="2.6" y="4" width="18.8" height="16" rx="3.2"/><path d="m6.6 9.4 2.6 2.6-2.6 2.6M12.4 15h5"/>',
    shield: '<path d="M12 3 20 6v6c0 4.4-3.4 7.7-8 9-4.6-1.3-8-4.6-8-9V6z"/>',
    lock: '<rect x="4.6" y="10" width="14.8" height="10.4" rx="2.8"/><path d="M8 10V7.6a4 4 0 0 1 8 0V10"/>',
    key: '<circle cx="8" cy="12" r="3.6"/><path d="M11.6 12H21M17.2 12v3.2M20 12v2.6"/>',
    eye: '<path d="M2.6 12S6 6.6 12 6.6 21.4 12 21.4 12 18 17.4 12 17.4 2.6 12 2.6 12z"/><circle cx="12" cy="12" r="2.8"/>',
    palette: '<path d="M12 3a9 9 0 0 0 0 18c1.6 0 2.1-1 2.1-2s-1-1.6-1-2.6 1-2 2.6-2H18a3.6 3.6 0 0 0 3-3.6C21 6 17 3 12 3z"/><circle cx="8.2" cy="9" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="7.4" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.6" cy="9.4" r="1.2" fill="currentColor" stroke="none"/>',
    image: '<rect x="3" y="4.6" width="18" height="14.8" rx="3.2"/><path d="m4.4 16.2 4.6-4.6 3.4 3.4 3-3L20 16"/><circle cx="8.4" cy="9.2" r="1.4"/>',
    sparkles: '<path d="M12 3.4 13.9 9 19.6 11 13.9 13 12 18.6 10.1 13 4.4 11 10.1 9z"/><path d="M18.6 4.4v3M17.1 5.9h3"/>',
    gamepad: '<rect x="2.6" y="7" width="18.8" height="10" rx="5"/><path d="M7.6 10.4v3.2M6 12h3.2M15.4 11h.01M17.4 13h.01"/>',
    dice: '<rect x="3.6" y="3.6" width="16.8" height="16.8" rx="4"/><circle cx="8.6" cy="8.6" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.4" cy="15.4" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
    trophy: '<path d="M8 4.2h8v5a4 4 0 0 1-8 0z"/><path d="M8 5.8H5.6V8a3 3 0 0 0 2.9 3M16 5.8h2.4V8a3 3 0 0 1-2.9 3"/><path d="M12 13.2v4M9.2 20.2h5.6"/>',
    music: '<circle cx="7" cy="17" r="2.6"/><circle cx="17" cy="15" r="2.6"/><path d="M9.6 17V6.8l9.8-2v10"/>',
    bulb: '<path d="M9.4 17.4h5.2M10.4 20.4h3.2"/><path d="M12 3.2a6 6 0 0 0-3.4 10.9v1.5h6.8v-1.5A6 6 0 0 0 12 3.2z"/>',
    question: '<circle cx="12" cy="12" r="8.6"/><path d="M9.6 9.6a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1.1.9-1.1 1.6v.5"/><circle cx="12" cy="16.8" r=".95" fill="currentColor" stroke="none"/>',
    flag: '<path d="M6.2 20.6V3.6h11l-1.5 4 1.5 4h-11"/>',
    globe: '<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8M12 3.6c2.4 2.4 3.7 5.4 3.7 8.4S14.4 18 12 20.4C9.6 18 8.3 15 8.3 12S9.6 6 12 3.6z"/>',
    phone: '<rect x="6.6" y="2.6" width="10.8" height="18.8" rx="3"/><path d="M10.6 18.4h2.8"/>',
    mail: '<rect x="2.6" y="5" width="18.8" height="14" rx="3.2"/><path d="m3.6 7.2 8.4 5.8 8.4-5.8"/>',
    download: '<path d="M12 3.6v10.8M7.6 10.4 12 14.8l4.4-4.4M4.2 19.6h15.6"/>',
    star: '<path d="M12 3.6 14.7 9l6 .9-4.4 4.2 1 6-5.3-2.9L6.7 20.1l1-6L3.3 9.9 9.3 9z"/>',
    grid: '<rect x="3.6" y="3.6" width="7" height="7" rx="2.2"/><rect x="13.4" y="3.6" width="7" height="7" rx="2.2"/><rect x="3.6" y="13.4" width="7" height="7" rx="2.2"/><rect x="13.4" y="13.4" width="7" height="7" rx="2.2"/>',
    layers: '<path d="m12 3.2 9 4.8-9 4.8-9-4.8z"/><path d="m3 13 9 4.8 9-4.8"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
    filter: '<path d="M3.6 5.2h16.8l-6.4 7.4v7.2l-4-2v-5.2z"/>',
    sort: '<path d="M7 4.2v15.6M3.6 16.4 7 19.8l3.4-3.4M17 19.8V4.2M13.6 7.6 17 4.2l3.4 3.4"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2.8"/><path d="M10 2.6v3.2M14 2.6v3.2M10 18.2v3.2M14 18.2v3.2M2.6 10h3.2M2.6 14h3.2M18.2 10h3.2M18.2 14h3.2"/>',
    database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    rocket: '<path d="M12 3.2c3 2 4.5 5.5 4.5 9L12 16.2l-4.5-4c0-3.5 1.5-7 4.5-9z"/><circle cx="12" cy="9.2" r="1.6"/><path d="M9 17.2c-1.5.7-2.5 2-3 4 2-.5 3.3-1.5 4-3M15 17.2c1.5.7 2.5 2 3 4-2-.5-3.3-1.5-4-3"/>',
    hourglass: '<path d="M7 3.6h10M7 20.4h10M8 3.6v3.2c0 2 4 3.4 4 5.2 0 1.8-4 3.2-4 5.2v3.2M16 3.6v3.2c0 2-4 3.4-4 5.2 0 1.8 4 3.2 4 5.2v3.2"/>',
    moon: '<path d="M20 14.6A8.6 8.6 0 1 1 9.4 4a7 7 0 0 0 10.6 10.6z"/>',
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.4v2.2M12 19.4v2.2M2.4 12h2.2M19.4 12h2.2M5 5l1.6 1.6M17.4 17.4 19 19M19 5l-1.6 1.6M6.6 17.4 5 19"/>',
    compass: '<circle cx="12" cy="12" r="8.4"/><path d="m15.4 8.6-2 4.8-4.8 2 2-4.8z"/>',
    scissors: '<circle cx="6.4" cy="6.4" r="2.4"/><circle cx="6.4" cy="17.6" r="2.4"/><path d="M8.2 8.2 20 18M8.2 15.8 20 6"/>',
    wand: '<path d="M4 20 16.4 7.6M14.6 5.8l3.6 3.6"/><path d="M6 3.6v3M4.6 5.1h3M18.4 15.4v3M16.9 16.9h3"/>',
    coffee: '<path d="M4.4 8h12v6a5 5 0 0 1-5 5H9.4a5 5 0 0 1-5-5z"/><path d="M16.4 9.4h1.8a2.6 2.6 0 0 1 0 5.2h-1.8M3.4 21.4h14"/>',
    pin: '<path d="M12 21.2s6.4-6.4 6.4-11a6.4 6.4 0 1 0-12.8 0c0 4.6 6.4 11 6.4 11z"/><circle cx="12" cy="10" r="2.4"/>'
  };

  window.MXI = function (name, size, cls) {
    var d = P[name] || P.grid;
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" width="' + (size || 22) + '" height="' + (size || 22) + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  };
  window.MXI.has = function (n) { return !!P[n]; };

  var CAT = { time: 'clock', money: 'wallet', math: 'sigma', health: 'activity', study: 'book', text: 'text', sec: 'shield', dev: 'code', games: 'gamepad', gboard: 'grid', g2d: 'gamepad', g3d: 'layers', party: 'sparkles' };
  window.MXI.cat = function (c) { return CAT[c] || 'grid'; };

  var MAP={'dedupe':'sort','styles':'type','texttools':'text','qcard':'image','slug':'link','lorem':'text','tashkeel':'text','layout':'type','shuffle':'sort','findrep':'search','listmk':'list','secret':'key','acro':'type','palin':'text','repeat':'sort','ascii':'code','clean':'text','extract':'filter','occur':'chart','prefix':'list','csvmd':'grid','urlp':'link','clip':'note','linkclean':'link','phonetools':'phone','diff':'text','textfx':'sparkles','fancy':'sparkles','kaolib':'sparkles','emojistats':'chart','repeatx':'sort','textcase':'type','diffx':'text','loremx':'text','slugify':'link','lettercount':'chart','textrev':'sort','palinchk':'text','vowelcnt':'chart','listshuffle':'sort','listsort':'sort','nickname':'sparkles','wc':'text','notes':'note','todo':'checklist','backup':'database','gpa':'graduation','lists':'list','counters':'list','flashcards':'layers','goals':'target','reading':'book','homework':'book','grades':'chart','timetable':'calendar','readlater':'bookmark','speedread':'book','vocab':'graduation','studyplan':'calendar','readtime':'hourglass','rem':'alarm','timer':'timer','dates':'calendar','prayer':'compass','clock':'clock','events':'calendar','age':'calendar','datediff':'calendar','ts':'calendar','hhmm':'clock','sleep':'moon','tzconv':'globe','hijri':'moon','dow':'calendar','bizdays':'calendar','untilclock':'hourglass','chessclock':'hourglass','swatch':'stopwatch','agecalc':'calendar','pomo':'timer','sleepcalc':'moon','stopwatch':'stopwatch','countdown':'timer','epochx':'clock','bill':'percent','currency':'money','percent':'percent','loan':'bank','zakat':'money','vat':'percent','compound':'chart','margin':'percent','pchange':'chart','disc2':'percent','unitprice':'scale','salary':'wallet','thousands':'ruler','expenses':'wallet','savings':'wallet','wishlist':'tag','debts':'wallet','subs':'wallet','tipcalc':'percent','loancalc':'bank','pct':'percent','zakatc':'money','loansim':'bank','units':'ruler','roman':'ruler','digits':'hash','bin':'hash','avg':'chart','gcd':'sigma','prime':'calculator','num2w':'type','datasize':'ruler','aspect':'image','fraction':'calculator','quad':'calculator','pyth':'ruler','shapes':'compass','ratio':'sigma','rand':'dice','convert':'ruler','dataconv':'ruler','numbase':'hash','aspectcalc':'image','gcdlcm':'sigma','primechk':'calculator','romannum':'ruler','numconv':'hash','bmi':'scale','speed':'activity','fuel':'droplet','cook':'apple','water':'droplet','bmr':'flame','idealw':'scale','pace':'activity','habits':'flame','mood':'bulb','gym':'dumbbell','calories':'apple','fuelc':'droplet','bmic':'scale','idealwc':'scale','waterc':'droplet','pacec':'activity','passgen':'lock','b64':'key','morse':'activity','caesar':'key','hash':'hash','html':'code','txtbin':'code','pwstr':'lock','encdec':'key','uuidx':'pin','morsex':'activity','passgenx':'lock','hashx':'hash','passmeter':'lock','urlenc':'link','base64x':'key','htmlenc':'code','uuid':'pin','photo':'image','json':'code','color':'palette','draw':'image','regex':'terminal','contrast':'eye','shades':'palette','gradient':'palette','device':'phone','colorlab':'palette','jsonfmt':'code','rgbhex':'palette','fun':'dice','teams':'dice','typetest':'type','xo':'grid','rps':'scissors','memgame':'layers','guess':'question','reaction':'activity','quiz':'calculator','g2048':'grid','snakeg':'activity','score':'trophy','truthdare':'heart','wyr':'question','trivia':'question','hangman':'text','piano':'music','noise':'music','challenge':'rocket','ttlie':'heart','ship':'heart','horoscope':'moon','riddles':'question','nummem':'bulb','simon':'layers','personality':'bulb','wordle':'grid','anagram':'sort','flags':'flag','dice':'dice','mines':'flag','c4':'grid','slide':'grid','mathsprint':'calculator','stroop':'eye','decide':'compass','teamrnd':'dice','typetestx':'type','quote':'sparkles','randpick':'dice'};

  window.MXI.forTool = function (id, name) {
    if (MAP[id]) return MAP[id];
    var s = (id + ' ' + (name || '')).toLowerCase();
    var R = [[/calculator|حاسب|قسط|قرض|نسب/, 'calculator'], [/timer|مؤقت/, 'timer'], [/clock|ساعة/, 'clock'],
      [/date|تاريخ|calendar|تقويم/, 'calendar'], [/money|عملة|فلوس|مال/, 'money'], [/color|لون/, 'palette'],
      [/hash|بصمة/, 'hash'], [/text|نص/, 'text'], [/game|لعبة/, 'gamepad'], [/note|ملاحظ/, 'note']];
    for (var i = 0; i < R.length; i++) if (R[i][0].test(s)) return R[i][1];
    return null;
  };
})();
