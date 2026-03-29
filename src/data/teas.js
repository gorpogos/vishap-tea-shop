// Tea catalog data
// Replace image paths with your actual photos in /public/teas/
// Prices in AMD

export const teas = [
  {
    id: 'longjing',
    type: 'green',
    image: '/teas/longjing.jpg',
    name: { en: 'Dragon Well Longjing', ru: 'Лунцзин Колодец Дракона', am: 'Դրագոն Ուել Լոնջինգ' },
    shortDesc: {
      en: 'A classic Chinese green tea with a sweet, gentle flavour.',
      ru: 'Классический китайский зелёный чай с нежным, сладковатым вкусом.',
      am: 'Դասական չինական կանաչ թեյ՝ քաղցր, նուրբ համով։',
    },
    description: {
      en: 'Longjing, or Dragon Well, is one of China\'s most celebrated green teas. Grown in the hills around Hangzhou, it is pan-fired to achieve its signature flat shape and delivers a clean, vegetal sweetness with a lingering finish.',
      ru: 'Лунцзин — один из самых известных зелёных чаёв Китая. Выращивается в горах вокруг Ханчжоу, обжаривается на сковороде для получения характерной плоской формы. Вкус чистый, растительный, со сладким послевкусием.',
      am: 'Լոնջինգը Չինաստանի ամենահայտնի կանաչ թեյերից մեկն է։ Բաժ ծրբված Հանձջոուի շրջակա բլուրներում, ձեռք է բերում հատկանշական հարթ ձև։ Ունի մաքուր, բուսական քաղցրություն՝ երկարատև հետհամով։',
    },
    price: 4500,
    weight: '50g',
    origin: { en: 'Hangzhou, China', ru: 'Ханчжоу, Китай', am: 'Հանձջոու, Չինաստան' },
    featured: true,
  },
  {
    id: 'dian-hong',
    type: 'black',
    image: '/teas/dian-hong.jpg',
    name: { en: 'Dian Hong', ru: 'Дянь Хун', am: 'Դյան Հոնգ' },
    shortDesc: {
      en: 'A malty, smooth Yunnan black tea with golden tips.',
      ru: 'Солодовый, мягкий юньнаньский чёрный чай с золотыми ворсинками.',
      am: 'Յուննանի հարուստ, հարթ սև թեյ՝ ոսկե ծայրերով։',
    },
    description: {
      en: 'Dian Hong comes from Yunnan province, the birthplace of tea. Known for its abundant golden buds, it brews into a rich amber cup with notes of malt, dried fruit, and a natural sweetness that needs no sugar.',
      ru: 'Дянь Хун родом из провинции Юньнань — родины чая. Известен обилием золотых почек. Заваривается в насыщенный янтарный настой с нотами солода, сухофруктов и естественной сладостью.',
      am: 'Դյան Հոնգը գալիս է Յուննան նահանգից՝ թեյի ծննդավայրից։ Հայտնի է ոսկե բողբոջների առատությամբ։ Եփում է հարուստ սաթագույն գույն՝ ածիկի, չոր մրգի նոտաներով և բնական քաղցրությամբ։',
    },
    price: 5200,
    weight: '50g',
    origin: { en: 'Yunnan, China', ru: 'Юньнань, Китай', am: 'Յուննան, Չինաստան' },
    featured: true,
  },
  {
    id: 'silver-needle',
    type: 'white',
    image: '/teas/silver-needle.jpg',
    name: { en: 'Silver Needle', ru: 'Серебряные иглы', am: 'Արծաթե ասեղ' },
    shortDesc: {
      en: 'Delicate white tea made from only the finest buds.',
      ru: 'Нежный белый чай, приготовленный исключительно из лучших почек.',
      am: 'Նուրբ սպիտակ թեյ՝ պատրաստված միայն ամենաբարձրորակ բողբոջներից։',
    },
    description: {
      en: 'Bai Hao Yinzhen, or Silver Needle, is the king of white teas. Made solely from unopened buds covered in white down, it yields a pale golden liquor of extraordinary subtlety — floral, honeyed, and utterly serene.',
      ru: 'Байхао Иньчжэнь — король белых чаёв. Готовится только из нераскрывшихся почек, покрытых белым пушком. Даёт бледно-золотистый настой исключительной тонкости — цветочный, медовый, умиротворяющий.',
      am: 'Բայ Հաո Ինջեն, կամ Արծաթե ասեղ, սպիտակ թեյերի թագավորն է։ Պատրաստված է բացառապես փակ բողբոջներից՝ ծածկված սպիտակ թավշով։ Տալիս է բաց ոսկեգույն թրջոց՝ ծաղկային, մեղրային, խաղաղ նրբությամբ։',
    },
    price: 7800,
    weight: '30g',
    origin: { en: 'Fujian, China', ru: 'Фуцзянь, Китай', am: 'Ֆուջյան, Չինաստան' },
    featured: true,
  },
  {
    id: 'tie-guan-yin',
    type: 'oolong',
    image: '/teas/tie-guan-yin.jpg',
    name: { en: 'Tie Guan Yin', ru: 'Те Гуань Инь', am: 'Տի Գուան Ին' },
    shortDesc: {
      en: 'A floral oolong with a creamy, orchid-like character.',
      ru: 'Цветочный улун с кремовым, орхидейным характером.',
      am: 'Ծաղկային ուլոնգ՝ կաթնային, խոլորձանման բնույթով։',
    },
    description: {
      en: 'Tie Guan Yin — Iron Goddess of Mercy — is one of the most iconic oolongs from Fujian\'s Anxi county. Lightly oxidised, it opens with a burst of orchid fragrance, followed by a silky body and a long, sweet finish.',
      ru: 'Те Гуань Инь — «Железная Богиня Милосердия» — один из самых культовых улунов уезда Аньси. Слабо окисленный, раскрывается орхидейным ароматом, переходящим в шёлковое тело с долгим сладким послевкусием.',
      am: 'Տի Գուան Ին — «Ողորմության Երկաթե Աստվածուհի» — Անսի շրջանի ամենախորհրդանշական ուլոնգներից մեկն է։ Թեթևակի օքսիդացված, բացվում է խոլորձի բույրով, հետո՝ մետաքսային մարմնով և երկար, քաղցր հետհամով։',
    },
    price: 6100,
    weight: '50g',
    origin: { en: 'Anxi, Fujian, China', ru: 'Аньси, Фуцзянь, Китай', am: 'Անսի, Ֆուջյան, Չինաստան' },
    featured: false,
  },
  {
    id: 'chamomile',
    type: 'herbal',
    image: '/teas/chamomile.jpg',
    name: { en: 'Mountain Chamomile', ru: 'Горная ромашка', am: 'Լեռնային երիցուկ' },
    shortDesc: {
      en: 'Calming chamomile from the Armenian highlands.',
      ru: 'Успокаивающая ромашка с армянского высокогорья.',
      am: 'Հայկական լեռնաշխարհի հանգստացնող երիցուկ։',
    },
    description: {
      en: 'Harvested by hand from the meadows of the Armenian highlands, this chamomile is sun-dried to preserve its essential oils. It brews into a warm, golden cup with a gentle apple-honey aroma and a deeply calming effect.',
      ru: 'Собранная вручную с лугов армянского высокогорья, эта ромашка сушится на солнце для сохранения эфирных масел. Заваривается в тёплый золотистый настой с нежным яблочно-медовым ароматом и глубоким успокаивающим эффектом.',
      am: 'Հայաստանի բարձրլեռնային մարգագետիններից ձեռքով հավաքված, այս երիցուկը արևայինորեն չորացվում է եթերային յուղերը պահպանելու համար։ Եփում է տաք, ոսկեգույն ըմպելիք՝ թեթև խնձոր-մեղրի բույրով և խորապես հանգստացնող ազդեցությամբ։',
    },
    price: 3200,
    weight: '40g',
    origin: { en: 'Armenian Highlands', ru: 'Армянское нагорье', am: 'Հայկական լեռնաշխարհ' },
    featured: false,
  },
  {
    id: 'darjeeling',
    type: 'black',
    image: '/teas/darjeeling.jpg',
    name: { en: 'Darjeeling First Flush', ru: 'Дарджилинг первый сбор', am: 'Դարջիլինգ առաջին հավաք' },
    shortDesc: {
      en: 'The "champagne of teas" — bright, muscatel, and alive.',
      ru: '«Шампанское чаёв» — яркое, мускатное, живое.',
      am: '«Թեյի շամպայն» — վառ, մուսկատային, կենդանի։',
    },
    description: {
      en: 'The first flush Darjeeling, harvested in spring, is one of the world\'s most sought-after teas. Its leaves are light and greenish, and the resulting cup is bright and sparkling, with the famous muscatel grape character that defines this iconic tea.',
      ru: 'Дарджилинг первого сбора, собранный весной — один из самых желанных чаёв мира. Листья светлые, зеленоватые. Настой яркий, искрящийся, со знаменитым мускатно-виноградным характером.',
      am: 'Գարնան հավաքված Դարջիլինգ առաջին հավաքը աշխարհի ամենապահանջված թեյերից է։ Թերթիկները բաց և կանաչավուն են, ըմպելիքը՝ վառ, փայլուն, հայտնի մուսկատ-խաղողային բնույթով։',
    },
    price: 6800,
    weight: '50g',
    origin: { en: 'Darjeeling, India', ru: 'Дарджилинг, Индия', am: 'Դարջիլինգ, Հնդկաստան' },
    featured: false,
  },
];

export const teaTypes = ['green', 'black', 'white', 'oolong', 'herbal'];
