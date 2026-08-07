const data = [
  {
    "srNo": "1",
    "code": "IP133",
    "items": "1 MILLION IL TYPE",
    "designer": "P.RABANNE",
    "company": "GIVAUDAN",
    "pack": "20,800/Kg",
    "itemsArabic": "ون ملين الهام",
    "slug": "1-million-il-prabanne"
  },
  {
    "srNo": "2",
    "code": "20044",
    "items": "502 TYPE",
    "designer": "J. TYPE",
    "company": "GLOBAL HOUSE",
    "pack": "55,000/Kg",
    "itemsArabic": "502 TYPE",
    "slug": "502-j"
  },
  {
    "srNo": "3",
    "code": "IF002",
    "items": "724 TYPE",
    "designer": "MFK",
    "company": "GLOBAL HOUSE",
    "pack": "30,600/Kg",
    "itemsArabic": "724 TYPE",
    "slug": "724-mfk"
  },
  {
    "srNo": "4",
    "code": "20579",
    "items": "9 PM AFNAN",
    "designer": "LATTAFA",
    "company": "GLOBAL HOUSE",
    "pack": "30,000/Kg",
    "itemsArabic": "پی ایم افنان 9",
    "slug": "9-pm-afnan-lattafa"
  },
  {
    "srNo": "5",
    "code": "20456",
    "items": "AMIR AL OUD GLOBAL HOUSE",
    "designer": "GLOBAL HOUSE",
    "company": "GLOBAL HOUSE",
    "pack": "24,000/Kg",
    "itemsArabic": "",
    "slug": "amir-al-oud-global-house-global-house"
  },
  {
    "srNo": "6",
    "code": "32273",
    "items": "AFKAAR TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "27,000/Kg",
    "itemsArabic": "افکار",
    "slug": "afkaar-arabic"
  },
  {
    "srNo": "7",
    "code": "PP001",
    "items": "AFSAHAN TYPE",
    "designer": "RASASI",
    "company": "PREMIUM",
    "pack": "15,000/Kg",
    "itemsArabic": "افشان",
    "slug": "afsahan-rasasi"
  },
  {
    "srNo": "8",
    "code": "PP002",
    "items": "AJOOBA TYPE",
    "designer": "PREMIUM HOUSE",
    "company": "PREMIUM",
    "pack": "52,000/Kg",
    "itemsArabic": "عجوبہ",
    "slug": "ajooba-premium-house"
  },
  {
    "srNo": "9",
    "code": "IP365",
    "items": "AKOYA TYPE",
    "designer": "GISSA",
    "company": "GIVAUDAN",
    "pack": "45,000/Kg",
    "itemsArabic": "اكويا",
    "slug": "akoya-gissa"
  },
  {
    "srNo": "10",
    "code": "PP003",
    "items": "AL FARIS",
    "designer": "AL REHAB TYPE",
    "company": "PREMIUM",
    "pack": "14,000/Kg",
    "itemsArabic": "الفارس",
    "slug": "al-faris-al-rehab"
  },
  {
    "srNo": "11",
    "code": "PP004",
    "items": "AL HAITHAM TYPE",
    "designer": "PREMIUM HOUSE",
    "company": "PREMIUM",
    "pack": "60,000/Kg",
    "itemsArabic": "الهيتم",
    "slug": "al-haitham-premium-house"
  },
  {
    "srNo": "12",
    "code": "20459",
    "items": "AL HIJAZ TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "320,000/Kg",
    "itemsArabic": "الحجاز",
    "slug": "al-hijaz-arabic"
  },
  {
    "srNo": "13",
    "code": "20109",
    "items": "AL MADINA TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "25,000/Kg",
    "itemsArabic": "المدينة",
    "slug": "al-madina-arabic"
  },
  {
    "srNo": "14",
    "code": "PP005",
    "items": "ALF ZAHRA TYPE",
    "designer": "PREMIUM HOUSE",
    "company": "PREMIUM",
    "pack": "18,800/3GM",
    "itemsArabic": "الف زبره",
    "slug": "alf-zahra-premium-house"
  },
  {
    "srNo": "15",
    "code": "PP006",
    "items": "AMBER TYPE",
    "designer": "PREMIUM HOUSE",
    "company": "PREMIUM",
    "pack": "17,300/Kg",
    "itemsArabic": "عمبر",
    "slug": "amber-premium-house"
  },
  {
    "srNo": "16",
    "code": "IP013",
    "items": "AMIR AL OUD TYPE",
    "designer": "LATTAFA",
    "company": "GIVAUDAN",
    "pack": "25,400/Kg",
    "itemsArabic": "امير العود",
    "slug": "amir-al-oud-lattafa"
  },
  {
    "srNo": "17",
    "code": "IP238",
    "items": "AMIR ONE TYPE",
    "designer": "AJMAL",
    "company": "GIVAUDAN",
    "pack": "43,700/Kg",
    "itemsArabic": "اميرون",
    "slug": "amir-one-ajmal"
  },
  {
    "srNo": "18",
    "code": "20302",
    "items": "ARABIAN MUSK TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "60,000/Kg",
    "itemsArabic": "عربین مسک",
    "slug": "arabian-musk-arabic"
  },
  {
    "srNo": "19",
    "code": "PP007",
    "items": "ASAD TYPE",
    "designer": "LATTAFA",
    "company": "PREMIUM",
    "pack": "25,000/Kg",
    "itemsArabic": "اسد",
    "slug": "asad-lattafa"
  },
  {
    "srNo": "20",
    "code": "32095",
    "items": "ASEEL CREAM TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "15,600/Kg",
    "itemsArabic": "اصيل كريم",
    "slug": "aseel-cream-arabic"
  },
  {
    "srNo": "21",
    "code": "32105",
    "items": "ASEEL DUBΑΙ ΤΥΡΕ",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "22,800/Kg",
    "itemsArabic": "اصيل دبئی",
    "slug": "aseel-dub-arabic"
  },
  {
    "srNo": "22",
    "code": "32012",
    "items": "ASEEL TYPE",
    "designer": "AL REHAB TYPE",
    "company": "SELUZ",
    "pack": "18,600/Kg",
    "itemsArabic": "اصيل",
    "slug": "aseel-al-rehab"
  },
  {
    "srNo": "23",
    "code": "20357",
    "items": "ASWAK TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "21,600/Kg",
    "itemsArabic": "اسواک",
    "slug": "aswak-arabic"
  },
  {
    "srNo": "24",
    "code": "20530",
    "items": "AWAL HEKAYATANA TYPE",
    "designer": "GISSA",
    "company": "GLOBAL HOUSE",
    "pack": "58,000/Kg",
    "itemsArabic": "اول حکائتنه",
    "slug": "awal-hekayatana-gissa"
  },
  {
    "srNo": "25",
    "code": "20380",
    "items": "AXE CHOCLATE TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "12,000/Kg",
    "itemsArabic": "ایکس چاکلیٹ",
    "slug": "axe-choclate-arabic"
  },
  {
    "srNo": "26",
    "code": "20498",
    "items": "ACCENTO TYPE",
    "designer": "SOSPIRO",
    "company": "GLOBAL HOUSE",
    "pack": "46,000/Kg",
    "itemsArabic": "ایسسنٹو",
    "slug": "accento-sospiro"
  },
  {
    "srNo": "27",
    "code": "32337",
    "items": "ACQU DI GIO PROFONDOTYPE",
    "designer": "GIORGIO ARMANI",
    "company": "SELUZ",
    "pack": "46,000/Kg",
    "itemsArabic": "ایکوا دی جیو پروفونڈه",
    "slug": "acqu-di-gio-profondo-giorgio-armani"
  },
  {
    "srNo": "28",
    "code": "IF019",
    "items": "ACQUA DI GIO IF TYPE",
    "designer": "GIORGIO ARMANI",
    "company": "FIRMANICH",
    "pack": "31,100/Kg",
    "itemsArabic": "ایکوا ڈی جیو آئی ایف",
    "slug": "acqua-di-gio-if-giorgio-armani"
  },
  {
    "srNo": "29",
    "code": "32137",
    "items": "ACQUA DI GIO PROFUMO",
    "designer": "GIORGIO ARMANI",
    "company": "SELUZ",
    "pack": "39,700/Kg",
    "itemsArabic": "ایکوا دی جیو پروفومو",
    "slug": "acqua-di-gio-profumo-giorgio-armani"
  },
  {
    "srNo": "30",
    "code": "20268",
    "items": "ACQUA DI GIO TYPE",
    "designer": "GIORGIO ARMANI",
    "company": "GLOBAL HOUSE",
    "pack": "20,000/Kg",
    "itemsArabic": "ایکوا ڈی جیو",
    "slug": "acqua-di-gio-giorgio-armani"
  },
  {
    "srNo": "31",
    "code": "32340",
    "items": "AFTERNOON SWIMM TYPE",
    "designer": "LV",
    "company": "SELUZ",
    "pack": "36,100/Kg",
    "itemsArabic": "آفٹر نون سوئیم",
    "slug": "afternoon-swimm-lv"
  },
  {
    "srNo": "32",
    "code": "20486",
    "items": "ALEXANDRIA 2 TYPE",
    "designer": "XERJOFF",
    "company": "GLOBAL HOUSE",
    "pack": "63,000/Kg",
    "itemsArabic": "الیگزندریا",
    "slug": "alexandria-2-xerjoff"
  },
  {
    "srNo": "33",
    "code": "IP030",
    "items": "ALLURE HOMME SPORTS TYPE",
    "designer": "CHANEL",
    "company": "GIVAUDAN",
    "pack": "32,300/Kg",
    "itemsArabic": "اليور بوم اسپورٹس",
    "slug": "allure-homme-sports-chanel"
  },
  {
    "srNo": "34",
    "code": "32243",
    "items": "AMBER OUD TYPE",
    "designer": "ROJA DOVE",
    "company": "SELUZ",
    "pack": "43,000/Kg",
    "itemsArabic": "عمبر عود",
    "slug": "amber-oud-roja-dove"
  },
  {
    "srNo": "35",
    "code": "20497",
    "items": "AMYRIS TYPE",
    "designer": "MFK",
    "company": "GLOBAL HOUSE",
    "pack": "48,000/Kg",
    "itemsArabic": "امیرس",
    "slug": "amyris-mfk"
  },
  {
    "srNo": "36",
    "code": "20298",
    "items": "ANGEL MAN TYPE",
    "designer": "T.MUGLER",
    "company": "GLOBAL HOUSE",
    "pack": "13,000/Kg",
    "itemsArabic": "اینجل مين",
    "slug": "angel-man-tmugler"
  },
  {
    "srNo": "37",
    "code": "IF059",
    "items": "ANGEL SHARE TYPE",
    "designer": "KILIAN",
    "company": "FIRMANICH",
    "pack": "34,900/Kg",
    "itemsArabic": "اینجل شئیر",
    "slug": "angel-share-kilian"
  },
  {
    "srNo": "38",
    "code": "IF003",
    "items": "APRES L AMOR TYPE",
    "designer": "THOMAS KOSMAL",
    "company": "FIRMANICH",
    "pack": "32,400/Kg",
    "itemsArabic": "اپرس ایل امور",
    "slug": "apres-l-amor-thomas-kosmal"
  },
  {
    "srNo": "39",
    "code": "IP068",
    "items": "ARMANI CODE TYPE",
    "designer": "GIORGIO ARMANI",
    "company": "GIVAUDAN",
    "pack": "20,700/Kg",
    "itemsArabic": "ارمانی کود",
    "slug": "armani-code-giorgio-armani"
  },
  {
    "srNo": "40",
    "code": "32221",
    "items": "AVENTUS HER TYPE",
    "designer": "CREED",
    "company": "SELUZ",
    "pack": "21,500/Kg",
    "itemsArabic": "ایونٹس بر",
    "slug": "aventus-her-creed"
  },
  {
    "srNo": "41",
    "code": "IP006",
    "items": "AVENTUS TYPE",
    "designer": "CREED",
    "company": "GIVAUDAN",
    "pack": "26,100/Kg",
    "itemsArabic": "ایونٹس",
    "slug": "aventus-creed"
  },
  {
    "srNo": "42",
    "code": "32019",
    "items": "AVENTUS TYPE S",
    "designer": "CREED",
    "company": "SELUZ",
    "pack": "63,000/Kg",
    "itemsArabic": "ایونٹس",
    "slug": "aventus-s-creed"
  },
  {
    "srNo": "43",
    "code": "IP049",
    "items": "AZZARO TYPE",
    "designer": "AZZARO",
    "company": "GIVAUDAN",
    "pack": "14,800/Kg",
    "itemsArabic": "ازارو",
    "slug": "azzaro-azzaro"
  },
  {
    "srNo": "44",
    "code": "32068",
    "items": "AZZARO WANTED TYPE",
    "designer": "AZZARO",
    "company": "SELUZ",
    "pack": "30,500/Kg",
    "itemsArabic": "ازارو",
    "slug": "azzaro-wanted-azzaro"
  },
  {
    "srNo": "45",
    "code": "32013",
    "items": "BAKHOOR TYPE",
    "designer": "AL REHAB TYPE",
    "company": "SELUZ",
    "pack": "11,100/Kg",
    "itemsArabic": "بخور",
    "slug": "bakhoor-al-rehab"
  },
  {
    "srNo": "46",
    "code": "20560",
    "items": "BIDUN ISM TYPE",
    "designer": "AHMED AL MAGH",
    "company": "GLOBAL HOUSE",
    "pack": "60,000/Kg",
    "itemsArabic": "بدون اسم",
    "slug": "bidun-ism-ahmed-al-magh"
  },
  {
    "srNo": "47",
    "code": "20548",
    "items": "BIN SHAIKH ΤΥΡΕ",
    "designer": "AHMED AL MAGH",
    "company": "GLOBAL HOUSE",
    "pack": "75,000/Kg",
    "itemsArabic": "بن شيخ",
    "slug": "bin-shaikh-ahmed-al-magh"
  },
  {
    "srNo": "48",
    "code": "32071",
    "items": "BLACK MUSK TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "15,000/Kg",
    "itemsArabic": "بلییک مسک",
    "slug": "black-musk-arabic"
  },
  {
    "srNo": "49",
    "code": "20489",
    "items": "BLUE OUD TYPE",
    "designer": "ARABIAN OUD",
    "company": "GLOBAL HOUSE",
    "pack": "60,000/Kg",
    "itemsArabic": "بلو عود",
    "slug": "blue-oud-arabian-oud"
  },
  {
    "srNo": "50",
    "code": "20243",
    "items": "BLUE SEA TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "12,900/Kg",
    "itemsArabic": "بلیو سی",
    "slug": "blue-sea-arabic"
  },
  {
    "srNo": "51",
    "code": "20531",
    "items": "BABYCAT TYPE",
    "designer": "YSL",
    "company": "GLOBAL HOUSE",
    "pack": "49,500/Kg",
    "itemsArabic": "",
    "slug": "babycat-ysl"
  },
  {
    "srNo": "52",
    "code": "20315",
    "items": "BACCARAT ROUGE GL TYPE",
    "designer": "MFK",
    "company": "GLOBAL HOUSE",
    "pack": "46,500/Kg",
    "itemsArabic": "بکرات روگ",
    "slug": "baccarat-rouge-gl-mfk"
  },
  {
    "srNo": "53",
    "code": "IP159",
    "items": "BACCARAT ROUGE TYPE IL",
    "designer": "MFK",
    "company": "GIVAUDAN",
    "pack": "21,300/Kg",
    "itemsArabic": "بکرات روگ",
    "slug": "baccarat-rouge-il-mfk"
  },
  {
    "srNo": "54",
    "code": "32216",
    "items": "BAD BOY TYPE",
    "designer": "CAROLINA HERRE",
    "company": "SELUZ",
    "pack": "26,000/Kg",
    "itemsArabic": "بید بوائے",
    "slug": "bad-boy-carolina-herre"
  },
  {
    "srNo": "55",
    "code": "20537",
    "items": "BAL D AFRIQUE TYPE",
    "designer": "BYREDO",
    "company": "GLOBAL HOUSE",
    "pack": "45,000/Kg",
    "itemsArabic": "بیل ڈی افریق",
    "slug": "bal-d-afrique-byredo"
  },
  {
    "srNo": "56",
    "code": "32332",
    "items": "BARAONDA TYPE",
    "designer": "NASOMATTO",
    "company": "SELUZ",
    "pack": "64,000/Kg",
    "itemsArabic": "براونڈا",
    "slug": "baraonda-nasomatto"
  },
  {
    "srNo": "57",
    "code": "IP364",
    "items": "BARENIA TYPE",
    "designer": "HERMES",
    "company": "GIVAUDAN",
    "pack": "35,000/Kg",
    "itemsArabic": "برينيا",
    "slug": "barenia-hermes"
  },
  {
    "srNo": "58",
    "code": "20467",
    "items": "BDC PARFUM TYPE",
    "designer": "CHANEL",
    "company": "GLOBAL HOUSE",
    "pack": "90,500/Kg",
    "itemsArabic": "بی ڈی سی پرفوم",
    "slug": "bdc-parfum-chanel"
  },
  {
    "srNo": "59",
    "code": "IP132",
    "items": "BE DELICIOUS TYPE",
    "designer": "D.K.N.Y",
    "company": "GIVAUDAN",
    "pack": "23,900/Kg",
    "itemsArabic": "بی ڈیلیشس",
    "slug": "be-delicious-dkny"
  },
  {
    "srNo": "60",
    "code": "32210",
    "items": "BLACK AFGANO TYPE",
    "designer": "NASOMATTO",
    "company": "SELUZ",
    "pack": "36,900/Kg",
    "itemsArabic": "بلیک افغانو",
    "slug": "black-afgano-nasomatto"
  },
  {
    "srNo": "61",
    "code": "IP035",
    "items": "BLACK OPIUM TYPE",
    "designer": "YSL",
    "company": "GIVAUDAN",
    "pack": "20,100/Kg",
    "itemsArabic": "بلیک اوپیم",
    "slug": "black-opium-ysl"
  },
  {
    "srNo": "62",
    "code": "IP061",
    "items": "BLACK ORCHID TYPE",
    "designer": "TOM FORD",
    "company": "GIVAUDAN",
    "pack": "30,700/Kg",
    "itemsArabic": "بلیک اورچڈ",
    "slug": "black-orchid-tom-ford"
  },
  {
    "srNo": "63",
    "code": "IP025",
    "items": "BLEU D CHANNEL IL TYPE",
    "designer": "CHANEL",
    "company": "GIVAUDAN",
    "pack": "25,200/Kg",
    "itemsArabic": "بلیو ڈی چینل",
    "slug": "bleu-d-channel-il-chanel"
  },
  {
    "srNo": "64",
    "code": "32267",
    "items": "BLEU D CHANNEL SUPER TYPE",
    "designer": "CHANEL",
    "company": "SELUZ",
    "pack": "44,000/Kg",
    "itemsArabic": "بلیو ڈی چینل سپر",
    "slug": "bleu-d-channel-super-chanel"
  },
  {
    "srNo": "65",
    "code": "32229",
    "items": "BLEU D CHANNEL TYPE",
    "designer": "CHANEL",
    "company": "SELUZ",
    "pack": "22,400/Kg",
    "itemsArabic": "بلیو ڈی چینل",
    "slug": "bleu-d-channel-chanel"
  },
  {
    "srNo": "66",
    "code": "IP310",
    "items": "BLOOM TYPE",
    "designer": "GUCCI",
    "company": "GIVAUDAN",
    "pack": "25,600/Kg",
    "itemsArabic": "بلوم",
    "slug": "bloom-gucci"
  },
  {
    "srNo": "67",
    "code": "32060",
    "items": "BLUE LADY ΤΥΡΕ",
    "designer": "RASASI",
    "company": "SELUZ",
    "pack": "16,100/Kg",
    "itemsArabic": "بلیو لیڈی",
    "slug": "blue-lady-rasasi"
  },
  {
    "srNo": "68",
    "code": "20577",
    "items": "BLUE TALISMAN TYPE",
    "designer": "EX NIHILIO",
    "company": "GLOBAL HOUSE",
    "pack": "75,500/Kg",
    "itemsArabic": "بليو تلسمان",
    "slug": "blue-talisman-ex-nihilio"
  },
  {
    "srNo": "69",
    "code": "IP156",
    "items": "BOMB SHELL IL",
    "designer": "VICTORIA'S SECR",
    "company": "GIVAUDAN",
    "pack": "22,500/Kg",
    "itemsArabic": "بومب شيل",
    "slug": "bomb-shell-il-victorias-secr"
  },
  {
    "srNo": "70",
    "code": "20577",
    "items": "BOMB SHELL TYPE",
    "designer": "VICTORIA'S SECR",
    "company": "GLOBAL HOUSE",
    "pack": "18,100/Kg",
    "itemsArabic": "بوم شيل",
    "slug": "bomb-shell-victorias-secr"
  },
  {
    "srNo": "71",
    "code": "IP301",
    "items": "BOMB SHELL TYPE",
    "designer": "VICTORIA'S SECR",
    "company": "GIVAUDAN",
    "pack": "19,400/Kg",
    "itemsArabic": "بوم شيل الهام",
    "slug": "bomb-shell-victorias-secr-71"
  },
  {
    "srNo": "72",
    "code": "32212",
    "items": "BRIGHT CRYSTAL TYPE",
    "designer": "VICTORIA'S SECR",
    "company": "SELUZ",
    "pack": "18,800/Kg",
    "itemsArabic": "برائٹ کرسٹل",
    "slug": "bright-crystal-victorias-secr"
  },
  {
    "srNo": "73",
    "code": "03152",
    "items": "BRUT TYPE",
    "designer": "BURBERRY",
    "company": "GLOBAL HOUSE",
    "pack": "10,600/Kg",
    "itemsArabic": "بروٹ",
    "slug": "brut-burberry"
  },
  {
    "srNo": "74",
    "code": "IF006",
    "items": "BUKHOOR NO 9 TYPE",
    "designer": "THOMAS KOSMAL",
    "company": "FIRMANICH",
    "pack": "24,000/Kg",
    "itemsArabic": "بخور ؟",
    "slug": "bukhoor-no-9-thomas-kosmal"
  },
  {
    "srNo": "75",
    "code": "32098",
    "items": "CHAMBELI TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "17,000/Kg",
    "itemsArabic": "چمبیلی",
    "slug": "chambeli-arabic"
  },
  {
    "srNo": "76",
    "code": "20228",
    "items": "CHOCLATE TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "14,000/Kg",
    "itemsArabic": "چاکلیٹ",
    "slug": "choclate-arabic"
  },
  {
    "srNo": "77",
    "code": "32103",
    "items": "CLIMATE TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "31,500/Kg",
    "itemsArabic": "کلامت",
    "slug": "climate-arabic"
  },
  {
    "srNo": "78",
    "code": "20051",
    "items": "COOL BREEZ TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "15,000/Kg",
    "itemsArabic": "کول بريز",
    "slug": "cool-breez-arabic"
  },
  {
    "srNo": "79",
    "code": "20013",
    "items": "COOL WATER BLUE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "16,200/Kg",
    "itemsArabic": "كول واثر بلو",
    "slug": "cool-water-blue-arabic"
  },
  {
    "srNo": "80",
    "code": "32334",
    "items": "CEDRAT BOISE TYPE",
    "designer": "MANCERA",
    "company": "SELUZ",
    "pack": "36,900/Kg",
    "itemsArabic": "سيدرات بوائيس",
    "slug": "cedrat-boise-mancera"
  },
  {
    "srNo": "81",
    "code": "32165",
    "items": "CHANEL 5 TYPE",
    "designer": "CHANEL",
    "company": "SELUZ",
    "pack": "11,800/Kg",
    "itemsArabic": "چینل 5",
    "slug": "chanel-5-chanel"
  },
  {
    "srNo": "82",
    "code": "IF022",
    "items": "CIGAR TYPE",
    "designer": "REMY LATOUR",
    "company": "FIRMANICH",
    "pack": "29,700/Kg",
    "itemsArabic": "سگار",
    "slug": "cigar-remy-latour"
  },
  {
    "srNo": "83",
    "code": "IP165",
    "items": "CK ONE TYPE",
    "designer": "CALVIN KLEIN",
    "company": "GIVAUDAN",
    "pack": "14,800/Kg",
    "itemsArabic": "سی کے ون",
    "slug": "ck-one-calvin-klein"
  },
  {
    "srNo": "84",
    "code": "32047",
    "items": "CLIVE CHRISTINE 1872 TYPE",
    "designer": "CLIVE CHRISTIAN",
    "company": "SELUZ",
    "pack": "75,000/Kg",
    "itemsArabic": "كلائو کرسچن 1872",
    "slug": "clive-christine-1872-clive-christian"
  },
  {
    "srNo": "85",
    "code": "32330",
    "items": "COCO MEDIMOISELLE TYPE",
    "designer": "CHANEL",
    "company": "SELUZ",
    "pack": "22,000/Kg",
    "itemsArabic": "کوکو میڈیموسئیل",
    "slug": "coco-medimoiselle-chanel"
  },
  {
    "srNo": "86",
    "code": "IP076",
    "items": "COCO TYPE",
    "designer": "CHANEL",
    "company": "GIVAUDAN",
    "pack": "18,900/Kg",
    "itemsArabic": "كوكو",
    "slug": "coco-chanel"
  },
  {
    "srNo": "87",
    "code": "IP270",
    "items": "COCONUT PASSION TYPE",
    "designer": "VICTORIA'S SECR",
    "company": "GIVAUDAN",
    "pack": "19,300/Kg",
    "itemsArabic": "کوکو پیشن",
    "slug": "coconut-passion-victorias-secr"
  },
  {
    "srNo": "88",
    "code": "32005",
    "items": "COOL WATER MAN TYPE",
    "designer": "DAVIDOFF",
    "company": "SELUZ",
    "pack": "15,600/Kg",
    "itemsArabic": "كول واثر مين",
    "slug": "cool-water-man-davidoff"
  },
  {
    "srNo": "89",
    "code": "32016",
    "items": "COOL WATER WOMEN TYPE",
    "designer": "DAVIDOFF",
    "company": "SELUZ",
    "pack": "11,400/Kg",
    "itemsArabic": "كول واثر ويمن",
    "slug": "cool-water-women-davidoff"
  },
  {
    "srNo": "90",
    "code": "20552",
    "items": "CUIR INFRA ROUGE TYPE",
    "designer": "MAISON CRIVELL",
    "company": "GLOBAL HOUSE",
    "pack": "106,000/Kg",
    "itemsArabic": "کیور انفرا روگ",
    "slug": "cuir-infra-rouge-maison-crivell"
  },
  {
    "srNo": "91",
    "code": "20482",
    "items": "DARBAR INDIAN TYPE GLOBAL",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "49,000/Kg",
    "itemsArabic": "",
    "slug": "darbar-indian-global-arabic"
  },
  {
    "srNo": "92",
    "code": "32037",
    "items": "DEHN AL OUD TYPE",
    "designer": "GLOBAL HOUSE",
    "company": "SELUZ",
    "pack": "40,000/Kg",
    "itemsArabic": "دين العود",
    "slug": "dehn-al-oud-global-house"
  },
  {
    "srNo": "93",
    "code": "IP304",
    "items": "DELA AL SABAYA IL",
    "designer": "ARABIC",
    "company": "GIVAUDAN",
    "pack": "19,000/Kg",
    "itemsArabic": "دلا الصبايا الهام",
    "slug": "dela-al-sabaya-il-arabic"
  },
  {
    "srNo": "94",
    "code": "20006",
    "items": "DELA AL SABAYA TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "27,000/Kg",
    "itemsArabic": "دلا الصبايا",
    "slug": "dela-al-sabaya-arabic"
  },
  {
    "srNo": "95",
    "code": "32055",
    "items": "DIRHAM TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "25,300/Kg",
    "itemsArabic": "درهم",
    "slug": "dirham-arabic"
  },
  {
    "srNo": "96",
    "code": "IF041",
    "items": "DELINA TYPE",
    "designer": "PARFUMS D MARI",
    "company": "FIRMANICH",
    "pack": "72,300/Kg",
    "itemsArabic": "ديلينا",
    "slug": "delina-parfums-d-mari"
  },
  {
    "srNo": "97",
    "code": "IP362",
    "items": "DELPHINUS TYPE",
    "designer": "CREED",
    "company": "GIVAUDAN",
    "pack": "38,000/Kg",
    "itemsArabic": "ڈیلپ بائنس",
    "slug": "delphinus-creed"
  },
  {
    "srNo": "98",
    "code": "20118",
    "items": "DELYCIA BEAUTY TYPE",
    "designer": "MEDORA",
    "company": "GLOBAL HOUSE",
    "pack": "16,800/Kg",
    "itemsArabic": "ديليشياة",
    "slug": "delycia-beauty-medora"
  },
  {
    "srNo": "99",
    "code": "32062",
    "items": "DESIRE DUNHILL TYPE",
    "designer": "DUNHILL",
    "company": "SELUZ",
    "pack": "21,000/Kg",
    "itemsArabic": "ڈیزائر تنبل",
    "slug": "desire-dunhill-dunhill"
  },
  {
    "srNo": "100",
    "code": "IP098",
    "items": "DESIRE DUNHILL TYPE GIV",
    "designer": "DUNHILL",
    "company": "GIVAUDAN",
    "pack": "14,900/Kg",
    "itemsArabic": "ڈیزائر دنبل",
    "slug": "desire-dunhill-giv-dunhill"
  },
  {
    "srNo": "101",
    "code": "IP363",
    "items": "DEVOTION TYPE",
    "designer": "DOLCE GABBANA",
    "company": "GIVAUDAN",
    "pack": "38,000/Kg",
    "itemsArabic": "ڈیوشن",
    "slug": "devotion-dolce-gabbana"
  },
  {
    "srNo": "102",
    "code": "32008",
    "items": "DIAMOND MAN TYPE",
    "designer": "GIORGIO ARMANI",
    "company": "SELUZ",
    "pack": "14,900/Kg",
    "itemsArabic": "ڈائیمنڈ مین",
    "slug": "diamond-man-giorgio-armani"
  },
  {
    "srNo": "103",
    "code": "IF044",
    "items": "DIOR HOMME INTENSE TYPE",
    "designer": "C.DIOR",
    "company": "FIRMANICH",
    "pack": "35,000/Kg",
    "itemsArabic": "ڈیور بوم انٹینس",
    "slug": "dior-homme-intense-cdior"
  },
  {
    "srNo": "104",
    "code": "32331",
    "items": "DIOR HOMME PARFUM TYPE",
    "designer": "C.DIOR",
    "company": "SELUZ",
    "pack": "25,900/Kg",
    "itemsArabic": "ڈیور بوم پرفوم",
    "slug": "dior-homme-parfum-cdior"
  },
  {
    "srNo": "105",
    "code": "IP360",
    "items": "DONNA BORN IN ROMA TYPE",
    "designer": "valentino",
    "company": "GIVAUDAN",
    "pack": "33,500/Kg",
    "itemsArabic": "دونا بورن ان روما",
    "slug": "donna-born-in-roma-valentino"
  },
  {
    "srNo": "106",
    "code": "32241",
    "items": "DRAKKAR NOIR TYPE",
    "designer": "LAROCHE",
    "company": "SELUZ",
    "pack": "20,700/Kg",
    "itemsArabic": "دریکر نوئر",
    "slug": "drakkar-noir-laroche"
  },
  {
    "srNo": "107",
    "code": "IF007",
    "items": "DYLAN BLUE TYPE",
    "designer": "VERSACE",
    "company": "FIRMANICH",
    "pack": "31,500/Kg",
    "itemsArabic": "دیلان بلو",
    "slug": "dylan-blue-versace"
  },
  {
    "srNo": "108",
    "code": "32168",
    "items": "EROLAFA TYPE",
    "designer": "CREED",
    "company": "SELUZ",
    "pack": "39,000/Kg",
    "itemsArabic": "",
    "slug": "erolafa-creed"
  },
  {
    "srNo": "109",
    "code": "PP011",
    "items": "EHSAAS AL ARABIA TYPE",
    "designer": "ARABIC",
    "company": "PREMIUM",
    "pack": "40,000/Kg",
    "itemsArabic": "احساس العربية",
    "slug": "ehsaas-al-arabia-arabic"
  },
  {
    "srNo": "110",
    "code": "20427",
    "items": "ERTUGRAT TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "18,000/Kg",
    "itemsArabic": "ارطغرل",
    "slug": "ertugrat-arabic"
  },
  {
    "srNo": "111",
    "code": "IP197",
    "items": "EAU D SAUVAGE TYPE",
    "designer": "C.DIOR",
    "company": "GIVAUDAN",
    "pack": "17,800/Kg",
    "itemsArabic": "یو ڈی سواج",
    "slug": "eau-d-sauvage-cdior"
  },
  {
    "srNo": "112",
    "code": "IP285",
    "items": "EDEN JUICY TYPE",
    "designer": "KAYALI",
    "company": "GIVAUDAN",
    "pack": "17,900/Kg",
    "itemsArabic": "ادن جوسی",
    "slug": "eden-juicy-kayali"
  },
  {
    "srNo": "113",
    "code": "IP286",
    "items": "EILISH TYPE",
    "designer": "BILLIE EILISH",
    "company": "GIVAUDAN",
    "pack": "23,500/Kg",
    "itemsArabic": "آنلیش",
    "slug": "eilish-billie-eilish"
  },
  {
    "srNo": "114",
    "code": "32230",
    "items": "ELYSIUM TYPE",
    "designer": "ROJA DOVE",
    "company": "SELUZ",
    "pack": "130,000/Kg",
    "itemsArabic": "ایلیسیم",
    "slug": "elysium-roja-dove"
  },
  {
    "srNo": "115",
    "code": "IF009",
    "items": "ENCELADE TYPE",
    "designer": "Marc Antoine Barr",
    "company": "FIRMANICH",
    "pack": "27,500/Kg",
    "itemsArabic": "انکیلیڈ",
    "slug": "encelade-marc-antoine-barr"
  },
  {
    "srNo": "116",
    "code": "32244",
    "items": "ENIGMA TYPE",
    "designer": "ROJA DOVE",
    "company": "SELUZ",
    "pack": "97,000/Kg",
    "itemsArabic": "انیگمہ",
    "slug": "enigma-roja-dove"
  },
  {
    "srNo": "117",
    "code": "IF024",
    "items": "ERBA PURA IF TYPE",
    "designer": "XERJOFF",
    "company": "FIRMANICH",
    "pack": "33,700/Kg",
    "itemsArabic": "اربع پوره",
    "slug": "erba-pura-if-xerjoff"
  },
  {
    "srNo": "118",
    "code": "IF024-B",
    "items": "ERBA PURA MAGICA",
    "designer": "SOSPIRO",
    "company": "FIRMANICH",
    "pack": "62,400/Kg",
    "itemsArabic": "اربع پورا میجیکا",
    "slug": "erba-pura-magica-sospiro"
  },
  {
    "srNo": "119",
    "code": "IP057",
    "items": "ERBA PURA TYPE",
    "designer": "XERJOFF",
    "company": "GIVAUDAN",
    "pack": "69,000/Kg",
    "itemsArabic": "اربع پوره",
    "slug": "erba-pura-xerjoff"
  },
  {
    "srNo": "120",
    "code": "32155",
    "items": "EROS MEN TYPE",
    "designer": "VERSACE",
    "company": "SELUZ",
    "pack": "35,500/Kg",
    "itemsArabic": "ای روز مین",
    "slug": "eros-men-versace"
  },
  {
    "srNo": "121",
    "code": "IP281",
    "items": "ETERNITY GREEN TYPE",
    "designer": "CALVIN KLEIN",
    "company": "GIVAUDAN",
    "pack": "27,700/Kg",
    "itemsArabic": "اثرنشی گرین",
    "slug": "eternity-green-calvin-klein"
  },
  {
    "srNo": "122",
    "code": "20010",
    "items": "EXCLUSIVE TYPE",
    "designer": "J. TYPE",
    "company": "GLOBAL HOUSE",
    "pack": "23,000/Kg",
    "itemsArabic": "ایکسلوسیو",
    "slug": "exclusive-j"
  },
  {
    "srNo": "123",
    "code": "IF072",
    "items": "EXPLORER TYPE",
    "designer": "MONT BLANC",
    "company": "FIRMANICH",
    "pack": "37,500/Kg",
    "itemsArabic": "ایکسپلورر",
    "slug": "explorer-mont-blanc"
  },
  {
    "srNo": "124",
    "code": "32035",
    "items": "EXTREME MAN TYPE",
    "designer": "HUGO BOSS",
    "company": "SELUZ",
    "pack": "23,500/Kg",
    "itemsArabic": "ایکسٹریم میں",
    "slug": "extreme-man-hugo-boss"
  },
  {
    "srNo": "125",
    "code": "20065",
    "items": "FOGG TYPE",
    "designer": "",
    "company": "GLOBAL HOUSE",
    "pack": "19,200/Kg",
    "itemsArabic": "فوگ",
    "slug": "fogg"
  },
  {
    "srNo": "126",
    "code": "IP306",
    "items": "FAQAT LIL RIJAL TYPE",
    "designer": "RASASI",
    "company": "GIVAUDAN",
    "pack": "28,400/Kg",
    "itemsArabic": "فقط اللرجال",
    "slug": "faqat-lil-rijal-rasasi"
  },
  {
    "srNo": "127",
    "code": "32066",
    "items": "FASLI GULAB TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "16,600/Kg",
    "itemsArabic": "فصلی گلاب",
    "slug": "fasli-gulab-arabic"
  },
  {
    "srNo": "128",
    "code": "32057",
    "items": "FAWAKEH TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "11,700/Kg",
    "itemsArabic": "فواکہ",
    "slug": "fawakeh-arabic"
  },
  {
    "srNo": "129",
    "code": "20220",
    "items": "FEDAI TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "18,300/Kg",
    "itemsArabic": "فدائی",
    "slug": "fedai-arabic"
  },
  {
    "srNo": "130",
    "code": "07019",
    "items": "FRESH ROSE TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "7,500/Kg",
    "itemsArabic": "فریش روز",
    "slug": "fresh-rose-arabic"
  },
  {
    "srNo": "131",
    "code": "20409",
    "items": "FULL MOTIA ΤΥΡΕ",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "11,100/Kg",
    "itemsArabic": "فل موتيا",
    "slug": "full-motia-arabic"
  },
  {
    "srNo": "132",
    "code": "32166",
    "items": "FABULOUS TYPE",
    "designer": "TOM FORD",
    "company": "SELUZ",
    "pack": "37,000/Kg",
    "itemsArabic": "فيبولس",
    "slug": "fabulous-tom-ford"
  },
  {
    "srNo": "133",
    "code": "IF027",
    "items": "FAHRENHIET TYPE",
    "designer": "C.DIOR",
    "company": "FIRMANICH",
    "pack": "33,700/Kg",
    "itemsArabic": "فارن بانت",
    "slug": "fahrenhiet-cdior"
  },
  {
    "srNo": "134",
    "code": "IP080",
    "items": "FENDI FOR MEN TYPE",
    "designer": "FENDI",
    "company": "GIVAUDAN",
    "pack": "29,400/Kg",
    "itemsArabic": "فینڈی",
    "slug": "fendi-for-men-fendi"
  },
  {
    "srNo": "135",
    "code": "IP333",
    "items": "FERRARI BLACK TYPE",
    "designer": "FERRARI",
    "company": "GIVAUDAN",
    "pack": "15,000/Kg",
    "itemsArabic": "فراری بلیک",
    "slug": "ferrari-black-ferrari"
  },
  {
    "srNo": "136",
    "code": "00038",
    "items": "GHILAF-E-KAABA PACKING",
    "designer": "",
    "company": "GLOBAL HOUSE",
    "pack": "3,300/Pcs",
    "itemsArabic": "غلاف کعبہ پیکنگ",
    "slug": "ghilaf-e-kaaba-packing"
  },
  {
    "srNo": "137",
    "code": "20230",
    "items": "GAZAL TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "19,700/Kg",
    "itemsArabic": "غزل",
    "slug": "gazal-arabic"
  },
  {
    "srNo": "138",
    "code": "20074",
    "items": "GHILAF-E-KAΒΑ ΤΥΡΕ",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "29,800/Kg",
    "itemsArabic": "غلاف کعبہ",
    "slug": "ghilaf-e-ka-arabic"
  },
  {
    "srNo": "139",
    "code": "32209",
    "items": "GOLDEN DUST RED",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "13,000/Kg",
    "itemsArabic": "گولڈن دست ریڈ",
    "slug": "golden-dust-red-arabic"
  },
  {
    "srNo": "140",
    "code": "32180",
    "items": "GOLDEN DUST TURKEY",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "22,000/Kg",
    "itemsArabic": "گولڈن دست ترکی",
    "slug": "golden-dust-turkey-arabic"
  },
  {
    "srNo": "141",
    "code": "20490",
    "items": "GOLDEN DUST WHITE TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "13,000/Kg",
    "itemsArabic": "گولڈن دست وائٹ",
    "slug": "golden-dust-white-arabic"
  },
  {
    "srNo": "142",
    "code": "20083",
    "items": "GULAB SPECIAL TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "36,200/Kg",
    "itemsArabic": "گلاب اسپیشل",
    "slug": "gulab-special-arabic"
  },
  {
    "srNo": "143",
    "code": "20416",
    "items": "GANYMEDE TYPE",
    "designer": "Marc Antoine Barr",
    "company": "GLOBAL HOUSE",
    "pack": "68,500/Kg",
    "itemsArabic": "گینیمیڈ",
    "slug": "ganymede-marc-antoine-barr"
  },
  {
    "srNo": "144",
    "code": "IP367",
    "items": "GENTLEMAN SOCIETY TYPE",
    "designer": "GIVENCHY",
    "company": "GIVAUDAN",
    "pack": "38,000/Kg",
    "itemsArabic": "جینٹل میں سوسائٹی",
    "slug": "gentleman-society-givenchy"
  },
  {
    "srNo": "145",
    "code": "32186",
    "items": "GOOD GIRL TYPE",
    "designer": "CAROLINA HERRE",
    "company": "GLOBAL HOUSE",
    "pack": "33,000/Kg",
    "itemsArabic": "گڈ گرل",
    "slug": "good-girl-carolina-herre"
  },
  {
    "srNo": "146",
    "code": "IP305",
    "items": "GUCCI FLORA GIV",
    "designer": "GUCCI",
    "company": "GIVAUDAN",
    "pack": "21,600/Kg",
    "itemsArabic": "گچی فلورا",
    "slug": "gucci-flora-giv-gucci"
  },
  {
    "srNo": "147",
    "code": "20356",
    "items": "GUCCI FLORA TYPE",
    "designer": "GUCCI",
    "company": "GLOBAL HOUSE",
    "pack": "18,800/Kg",
    "itemsArabic": "فلورا گچی",
    "slug": "gucci-flora-gucci"
  },
  {
    "srNo": "148",
    "code": "32270",
    "items": "GUCCI GUILTY TYPE",
    "designer": "GUCCI",
    "company": "SELUZ",
    "pack": "24,000/Kg",
    "itemsArabic": "گچی گلتی",
    "slug": "gucci-guilty-gucci"
  },
  {
    "srNo": "149",
    "code": "IF028",
    "items": "GUCCI OUD INTENSE TYPE",
    "designer": "GUCCI",
    "company": "FIRMANICH",
    "pack": "35,400/Kg",
    "itemsArabic": "گچی عود انٹینس",
    "slug": "gucci-oud-intense-gucci"
  },
  {
    "srNo": "150",
    "code": "32139",
    "items": "GUCCI OUD TYPE",
    "designer": "GUCCI",
    "company": "SELUZ",
    "pack": "61,700/Kg",
    "itemsArabic": "گچی عود",
    "slug": "gucci-oud-gucci"
  },
  {
    "srNo": "151",
    "code": "20105",
    "items": "GUCCI RUSH WOMEN TYPE",
    "designer": "GUCCI",
    "company": "GLOBAL HOUSE",
    "pack": "15,000/Kg",
    "itemsArabic": "گچی رش",
    "slug": "gucci-rush-women-gucci"
  },
  {
    "srNo": "152",
    "code": "IF067",
    "items": "GUIDANCE TYPE",
    "designer": "AMOUAGE",
    "company": "FIRMANICH",
    "pack": "46,500/Kg",
    "itemsArabic": "گائیڈنس",
    "slug": "guidance-amouage"
  },
  {
    "srNo": "153",
    "code": "20123",
    "items": "HANZALA TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "16,000/Kg",
    "itemsArabic": "حنظلہ",
    "slug": "hanzala-arabic"
  },
  {
    "srNo": "154",
    "code": "25252",
    "items": "HARARE TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "13,500/Kg",
    "itemsArabic": "براری",
    "slug": "harare-arabic"
  },
  {
    "srNo": "155",
    "code": "PP013",
    "items": "HAWAS TYPE",
    "designer": "RASASI",
    "company": "PREMIUM",
    "pack": "25,000/Kg",
    "itemsArabic": "بوس تائپ",
    "slug": "hawas-rasasi"
  },
  {
    "srNo": "156",
    "code": "20469",
    "items": "HENA 360 TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "43,000/Kg",
    "itemsArabic": "360 نا",
    "slug": "hena-360-arabic"
  },
  {
    "srNo": "157",
    "code": "20529",
    "items": "HORIZON TYPE",
    "designer": "GISSA",
    "company": "GLOBAL HOUSE",
    "pack": "50,000/Kg",
    "itemsArabic": "بورائزن",
    "slug": "horizon-gissa"
  },
  {
    "srNo": "158",
    "code": "IP212",
    "items": "HUBB KHALEEJ SUPER TYPE",
    "designer": "ARABIC",
    "company": "GIVAUDAN",
    "pack": "40,000/Kg",
    "itemsArabic": "حب الخليج سير",
    "slug": "hubb-khaleej-super-arabic"
  },
  {
    "srNo": "159",
    "code": "20366",
    "items": "HUSN-E-YOUSUF TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "21,500/Kg",
    "itemsArabic": "حسن يوسف",
    "slug": "husn-e-yousuf-arabic"
  },
  {
    "srNo": "160",
    "code": "32344",
    "items": "HACIVAT TYPE",
    "designer": "NISHANE",
    "company": "SELUZ",
    "pack": "108,100/Kg",
    "itemsArabic": "بسيويث",
    "slug": "hacivat-nishane"
  },
  {
    "srNo": "161",
    "code": "IP070",
    "items": "HALFETI TYPE",
    "designer": "PENHALIGONS",
    "company": "GIVAUDAN",
    "pack": "30,700/Kg",
    "itemsArabic": "بيلفتي",
    "slug": "halfeti-penhaligons"
  },
  {
    "srNo": "162",
    "code": "IP242",
    "items": "HAVOC TYPE",
    "designer": "ARABIC",
    "company": "GIVAUDAN",
    "pack": "18,000/Kg",
    "itemsArabic": "بيوك الهام",
    "slug": "havoc-arabic"
  },
  {
    "srNo": "163",
    "code": "32114",
    "items": "HAVOC TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "16,600/Kg",
    "itemsArabic": "بیوک ٹائپ",
    "slug": "havoc-arabic-163"
  },
  {
    "srNo": "164",
    "code": "IF077",
    "items": "HERODS TYPE",
    "designer": "PARFUMS D MARI",
    "company": "FIRMANICH",
    "pack": "44,400/Kg",
    "itemsArabic": "بیروڈز",
    "slug": "herods-parfums-d-mari"
  },
  {
    "srNo": "165",
    "code": "20551",
    "items": "HIBISCUS MAHAJAD TYPE",
    "designer": "MAISON CRIVELL",
    "company": "GLOBAL HOUSE",
    "pack": "94,000/Kg",
    "itemsArabic": "ببسكس مهاجاد",
    "slug": "hibiscus-mahajad-maison-crivell"
  },
  {
    "srNo": "166",
    "code": "IF065",
    "items": "HUDSON VALLEY TYPE",
    "designer": "GISSA",
    "company": "FIRMANICH",
    "pack": "47,700/Kg",
    "itemsArabic": "بد سن ویلی",
    "slug": "hudson-valley-gissa"
  },
  {
    "srNo": "167",
    "code": "20280",
    "items": "HUGO BOSS MAN TYPE",
    "designer": "HUGO BOSS",
    "company": "GLOBAL HOUSE",
    "pack": "17,500/Kg",
    "itemsArabic": "بوگو بوس مین",
    "slug": "hugo-boss-man-hugo-boss"
  },
  {
    "srNo": "168",
    "code": "IF030-A",
    "items": "IMAGINATION SUPER",
    "designer": "LV",
    "company": "FIRMANICH",
    "pack": "26,100/Kg",
    "itemsArabic": "امیجینیشن سپر",
    "slug": "imagination-super-lv"
  },
  {
    "srNo": "169",
    "code": "IP222",
    "items": "IMAGINATION TYPE",
    "designer": "LV",
    "company": "GIVAUDAN",
    "pack": "70,600/Kg",
    "itemsArabic": "امیجینیشن",
    "slug": "imagination-lv"
  },
  {
    "srNo": "170",
    "code": "IF040",
    "items": "IMPERIAL VALLEY TYPE",
    "designer": "GISSA",
    "company": "FIRMANICH",
    "pack": "48,200/Kg",
    "itemsArabic": "امپریل ویلی",
    "slug": "imperial-valley-gissa"
  },
  {
    "srNo": "171",
    "code": "IP177",
    "items": "INTERLUDE BLACK IRIS TYPE",
    "designer": "AMOUAGE",
    "company": "GIVAUDAN",
    "pack": "27,800/Kg",
    "itemsArabic": "انٹرلوڈ بلیک",
    "slug": "interlude-black-iris-amouage"
  },
  {
    "srNo": "172",
    "code": "IP041",
    "items": "INVICTUS LEGEND TYPE",
    "designer": "P.RABANNE",
    "company": "GIVAUDAN",
    "pack": "18,600/Kg",
    "itemsArabic": "انوكتس لیجینڈ",
    "slug": "invictus-legend-prabanne"
  },
  {
    "srNo": "173",
    "code": "32025",
    "items": "INVICTUS MEN TYPE",
    "designer": "P.RABANNE",
    "company": "SELUZ",
    "pack": "21,500/Kg",
    "itemsArabic": "انوكتس مين",
    "slug": "invictus-men-prabanne"
  },
  {
    "srNo": "174",
    "code": "IP239",
    "items": "IRISH TWEED TYPE",
    "designer": "CREED",
    "company": "GIVAUDAN",
    "pack": "49,600/Kg",
    "itemsArabic": "آئئرش ٹونڈ",
    "slug": "irish-tweed-creed"
  },
  {
    "srNo": "175",
    "code": "IP166",
    "items": "IRRESISTIABLE HER TYPE",
    "designer": "GIVENCHY",
    "company": "GIVAUDAN",
    "pack": "14,800/Kg",
    "itemsArabic": "اررزٹیبل",
    "slug": "irresistiable-her-givenchy"
  },
  {
    "srNo": "176",
    "code": "32056",
    "items": "ISSEY MIYAKE TYPE",
    "designer": "ISSEY MIYAKE",
    "company": "SELUZ",
    "pack": "22,800/Kg",
    "itemsArabic": "اسی میاکی",
    "slug": "issey-miyake-issey-miyake"
  },
  {
    "srNo": "177",
    "code": "IP297",
    "items": "JOOP TYPE",
    "designer": "",
    "company": "GIVAUDAN",
    "pack": "29,700/Kg",
    "itemsArabic": "جوپ",
    "slug": "joop"
  },
  {
    "srNo": "178",
    "code": "20475",
    "items": "JACOMMO TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "20,000/Kg",
    "itemsArabic": "جيكومو",
    "slug": "jacommo-arabic"
  },
  {
    "srNo": "179",
    "code": "PP012",
    "items": "JANAN SPORTS HIGH",
    "designer": "J. TYPE",
    "company": "PREMIUM",
    "pack": "31,000/Kg",
    "itemsArabic": "جانان اسپورٹس بائی",
    "slug": "janan-sports-high-j"
  },
  {
    "srNo": "180",
    "code": "IP084",
    "items": "JANNAT UL FIRDOUS TYPE",
    "designer": "ARABIC",
    "company": "GIVAUDAN",
    "pack": "42,300/Kg",
    "itemsArabic": "",
    "slug": "jannat-ul-firdous-arabic"
  },
  {
    "srNo": "181",
    "code": "IP070",
    "items": "JASMINE TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "19,200/Kg",
    "itemsArabic": "جيسمن",
    "slug": "jasmine-arabic"
  },
  {
    "srNo": "182",
    "code": "20540",
    "items": "JIBRAN TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "28,000/Kg",
    "itemsArabic": "جبران",
    "slug": "jibran-arabic"
  },
  {
    "srNo": "183",
    "code": "IP241",
    "items": "JADORE TYPE",
    "designer": "C.DIOR",
    "company": "GIVAUDAN",
    "pack": "34,800/Kg",
    "itemsArabic": "جيدور",
    "slug": "jadore-cdior"
  },
  {
    "srNo": "184",
    "code": "20020",
    "items": "JADORE TYPE GL",
    "designer": "C.DIOR",
    "company": "GLOBAL HOUSE",
    "pack": "24,200/Kg",
    "itemsArabic": "جيدور جی ایل",
    "slug": "jadore-gl-cdior"
  },
  {
    "srNo": "185",
    "code": "IP244",
    "items": "JANAN GOLD TYPE",
    "designer": "J. TYPE",
    "company": "GLOBAL HOUSE",
    "pack": "33,800/Kg",
    "itemsArabic": "جانان گولڈ",
    "slug": "janan-gold-j"
  },
  {
    "srNo": "186",
    "code": "20536",
    "items": "JANAN OUD TYPE",
    "designer": "J. TYPE",
    "company": "GLOBAL HOUSE",
    "pack": "45,000/Kg",
    "itemsArabic": "جانان عود",
    "slug": "janan-oud-j"
  },
  {
    "srNo": "187",
    "code": "20533",
    "items": "JANAN PLATINUM TYPE",
    "designer": "J. TYPE",
    "company": "GLOBAL HOUSE",
    "pack": "65,000/Kg",
    "itemsArabic": "جانان پلیتینم",
    "slug": "janan-platinum-j"
  },
  {
    "srNo": "188",
    "code": "20476",
    "items": "JANAN SPORTS TYPE",
    "designer": "J. TYPE",
    "company": "GLOBAL HOUSE",
    "pack": "31,000/Kg",
    "itemsArabic": "جانان اسپورٹس",
    "slug": "janan-sports-j"
  },
  {
    "srNo": "189",
    "code": "20061",
    "items": "JANAN TYPE",
    "designer": "J. TYPE",
    "company": "GLOBAL HOUSE",
    "pack": "26,000/Kg",
    "itemsArabic": "جانان",
    "slug": "janan-j"
  },
  {
    "srNo": "190",
    "code": "20387",
    "items": "KHUS 12",
    "designer": "GLOBAL HOUSE",
    "company": "GLOBAL HOUSE",
    "pack": "28,800/Kg",
    "itemsArabic": "",
    "slug": "khus-12-global-house"
  },
  {
    "srNo": "191",
    "code": "IP319",
    "items": "KASHMEERI OUD TYPE",
    "designer": "LATTAFA",
    "company": "GIVAUDAN",
    "pack": "15,000/Kg",
    "itemsArabic": "کشمیری عود",
    "slug": "kashmeeri-oud-lattafa"
  },
  {
    "srNo": "192",
    "code": "20274",
    "items": "KASHMEERI OUD TYPE",
    "designer": "AL REHAB TYPE",
    "company": "GLOBAL HOUSE",
    "pack": "41,400/Kg",
    "itemsArabic": "کشمیری عود",
    "slug": "kashmeeri-oud-al-rehab"
  },
  {
    "srNo": "193",
    "code": "20578",
    "items": "KHAMRAH TΥΡΕ",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "45,000/Kg",
    "itemsArabic": "خمره",
    "slug": "khamrah-t-arabic"
  },
  {
    "srNo": "194",
    "code": "08033",
    "items": "KHUS QADEEMI",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "300,000/Kg",
    "itemsArabic": "خص قدیمی",
    "slug": "khus-qadeemi-arabic"
  },
  {
    "srNo": "195",
    "code": "20083",
    "items": "ΚΟ ΒΑ ΚΟ TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "16,600/Kg",
    "itemsArabic": "کو یا کو",
    "slug": "arabic"
  },
  {
    "srNo": "196",
    "code": "20104",
    "items": "KULSOOM SUPER TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "15,000/Kg",
    "itemsArabic": "کلشوم سپر",
    "slug": "kulsoom-super-arabic"
  },
  {
    "srNo": "197",
    "code": "32204",
    "items": "KULSOOM TYPE",
    "designer": "AL REHAB TYPE",
    "company": "SELUZ",
    "pack": "13,500/Kg",
    "itemsArabic": "کلشوم",
    "slug": "kulsoom-al-rehab"
  },
  {
    "srNo": "198",
    "code": "IP017",
    "items": "KALEMAT TYPE",
    "designer": "ARABIAN OUD",
    "company": "GIVAUDAN",
    "pack": "22,300/Kg",
    "itemsArabic": "كلمات",
    "slug": "kalemat-arabian-oud"
  },
  {
    "srNo": "199",
    "code": "20119",
    "items": "KHUMAR TYPE",
    "designer": "J. TYPE",
    "company": "GLOBAL HOUSE",
    "pack": "23,800/Kg",
    "itemsArabic": "خمار",
    "slug": "khumar-j"
  },
  {
    "srNo": "200",
    "code": "20426",
    "items": "KIRKE TYPE",
    "designer": "TIZIANA TERENZI",
    "company": "GLOBAL HOUSE",
    "pack": "38,000/Kg",
    "itemsArabic": "کرکی",
    "slug": "kirke-tiziana-terenzi"
  },
  {
    "srNo": "201",
    "code": "20107",
    "items": "LOVELY",
    "designer": "GLOBAL HOUSE",
    "company": "GLOBAL HOUSE",
    "pack": "16,000/Kg",
    "itemsArabic": "",
    "slug": "lovely-global-house"
  },
  {
    "srNo": "202",
    "code": "220400",
    "items": "LABBAIK TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "29,400/Kg",
    "itemsArabic": "لبیک",
    "slug": "labbaik-arabic"
  },
  {
    "srNo": "203",
    "code": "20461",
    "items": "LAVENDER TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "10,000/Kg",
    "itemsArabic": "لوینڈر",
    "slug": "lavender-arabic"
  },
  {
    "srNo": "204",
    "code": "20495",
    "items": "LONG TURKI TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "16,000/Kg",
    "itemsArabic": "لونگ ترکی",
    "slug": "long-turki-arabic"
  },
  {
    "srNo": "205",
    "code": "32172",
    "items": "LORD TYPE",
    "designer": "AL REHAB TYPE",
    "company": "SELUZ",
    "pack": "20,000/Kg",
    "itemsArabic": "لورد",
    "slug": "lord-al-rehab"
  },
  {
    "srNo": "206",
    "code": "IF068",
    "items": "LUNAR MUSK TYPE",
    "designer": "GISSA",
    "company": "FIRMANICH",
    "pack": "49,800/Kg",
    "itemsArabic": "لنار مسک",
    "slug": "lunar-musk-gissa"
  },
  {
    "srNo": "207",
    "code": "IP354",
    "items": "L HOMME IDEAL PLATINE TYPE",
    "designer": "MFK",
    "company": "GIVAUDAN",
    "pack": "30,700/Kg",
    "itemsArabic": "ایل سومی آئیڈیل",
    "slug": "l-homme-ideal-platine-mfk"
  },
  {
    "srNo": "208",
    "code": "32215",
    "items": "LACOSTE WHITE TYPE",
    "designer": "LACOSTE",
    "company": "GLOBAL HOUSE",
    "pack": "22,000/Kg",
    "itemsArabic": "ليكوستى وانث",
    "slug": "lacoste-white-lacoste"
  },
  {
    "srNo": "209",
    "code": "20465",
    "items": "LAMAR TYPE",
    "designer": "KAJAL",
    "company": "GLOBAL HOUSE",
    "pack": "75,100/Kg",
    "itemsArabic": "لمار",
    "slug": "lamar-kajal"
  },
  {
    "srNo": "210",
    "code": "32336",
    "items": "LAYTON TYPE",
    "designer": "PARFUMS D MARI",
    "company": "SELUZ",
    "pack": "42,300/Kg",
    "itemsArabic": "ليتون",
    "slug": "layton-parfums-d-mari"
  },
  {
    "srNo": "211",
    "code": "20514",
    "items": "LE MALE ELIXIR TYPE",
    "designer": "JPG",
    "company": "GLOBAL HOUSE",
    "pack": "33,100/Kg",
    "itemsArabic": "لی میل الیگزر",
    "slug": "le-male-elixir-jpg"
  },
  {
    "srNo": "212",
    "code": "20514",
    "items": "LE MALE ELIXIR TYPE",
    "designer": "JPG",
    "company": "GLOBAL HOUSE",
    "pack": "33,100/Kg",
    "itemsArabic": "لی میل الیگزر",
    "slug": "le-male-elixir-jpg-212"
  },
  {
    "srNo": "213",
    "code": "IP334",
    "items": "LE MALE MAN TYPE",
    "designer": "JPG",
    "company": "GIVAUDAN",
    "pack": "31,100/Kg",
    "itemsArabic": "لی میل مین",
    "slug": "le-male-man-jpg"
  },
  {
    "srNo": "214",
    "code": "20549",
    "items": "LEGEND BLUE 2024 TYPE",
    "designer": "MONT BLANC",
    "company": "GLOBAL HOUSE",
    "pack": "31,000/Kg",
    "itemsArabic": "لیجینڈ بلو",
    "slug": "legend-blue-2024-mont-blanc"
  },
  {
    "srNo": "215",
    "code": "32052",
    "items": "LEGEND MAN TYPE",
    "designer": "MONT BLANC",
    "company": "SELUZ",
    "pack": "27,000/Kg",
    "itemsArabic": "ليجينڈ مين",
    "slug": "legend-man-mont-blanc"
  },
  {
    "srNo": "216",
    "code": "IP129",
    "items": "LIBRE INTENSE TYPE",
    "designer": "YSL",
    "company": "GIVAUDAN",
    "pack": "23,300/Kg",
    "itemsArabic": "لیبری انٹینس",
    "slug": "libre-intense-ysl"
  },
  {
    "srNo": "217",
    "code": "IP141",
    "items": "LORD TYPE IL",
    "designer": "AL REHAB TYPE",
    "company": "GIVAUDAN",
    "pack": "21,300/Kg",
    "itemsArabic": "لورد",
    "slug": "lord-il-al-rehab"
  },
  {
    "srNo": "218",
    "code": "20512",
    "items": "MADAWI TYPE",
    "designer": "ARABIAN OUD",
    "company": "GLOBAL HOUSE",
    "pack": "51,500/Kg",
    "itemsArabic": "مداوى",
    "slug": "madawi-arabian-oud"
  },
  {
    "srNo": "219",
    "code": "20016",
    "items": "MAJMUA 96 TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "17,500/Kg",
    "itemsArabic": "مجموعہ",
    "slug": "majmua-96-arabic"
  },
  {
    "srNo": "220",
    "code": "20097",
    "items": "MAN IN GREEN",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "21,000/Kg",
    "itemsArabic": "مین ین گرین",
    "slug": "man-in-green-arabic"
  },
  {
    "srNo": "221",
    "code": "20544",
    "items": "MARJ TYPE",
    "designer": "AHMED AL MAGH",
    "company": "GLOBAL HOUSE",
    "pack": "50,000/Kg",
    "itemsArabic": "مرج",
    "slug": "marj-ahmed-al-magh"
  },
  {
    "srNo": "222",
    "code": "20288",
    "items": "MASHOOQA TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "16,800/Kg",
    "itemsArabic": "معشوقہ",
    "slug": "mashooqa-arabic"
  },
  {
    "srNo": "223",
    "code": "32044",
    "items": "MUKHALLAT BADAR TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "43,600/Kg",
    "itemsArabic": "مخلط البدر",
    "slug": "mukhallat-badar-arabic"
  },
  {
    "srNo": "224",
    "code": "32159",
    "items": "MUKHALLAT EMARAT TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "30,000/Kg",
    "itemsArabic": "مخلط امارات",
    "slug": "mukhallat-emarat-arabic"
  },
  {
    "srNo": "225",
    "code": "32078",
    "items": "MUKHALLAT HIND TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "22,600/Kg",
    "itemsArabic": "مخلط بند",
    "slug": "mukhallat-hind-arabic"
  },
  {
    "srNo": "226",
    "code": "20007",
    "items": "MUKHALLAT MADEENA TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "110,000/Kg",
    "itemsArabic": "مخلط مدینہ",
    "slug": "mukhallat-madeena-arabic"
  },
  {
    "srNo": "227",
    "code": "20442",
    "items": "MUKHALLAT OUD DUBAI ΤΥΡΕ",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "110,000/Kg",
    "itemsArabic": "مخلط عود دبئی",
    "slug": "mukhallat-oud-dubai-arabic"
  },
  {
    "srNo": "228",
    "code": "20349",
    "items": "MUKHALLAT OUD RASSASI TYPE",
    "designer": "RASASI",
    "company": "GLOBAL HOUSE",
    "pack": "31,000/Kg",
    "itemsArabic": "مخلط عود رصاصي",
    "slug": "mukhallat-oud-rassasi-rasasi"
  },
  {
    "srNo": "229",
    "code": "IP213",
    "items": "MUSHK FATΙΜΑ ΤΥΡΕ",
    "designer": "ARABIC",
    "company": "GIVAUDAN",
    "pack": "63,500/Kg",
    "itemsArabic": "مشک الفاطمی",
    "slug": "mushk-fat-arabic"
  },
  {
    "srNo": "230",
    "code": "IP022",
    "items": "MUSHK KL TYPE",
    "designer": "ARABIC",
    "company": "GIVAUDAN",
    "pack": "37,400/Kg",
    "itemsArabic": "مشک کے ایل",
    "slug": "mushk-kl-arabic"
  },
  {
    "srNo": "231",
    "code": "20519",
    "items": "MUSHK MATLOOB TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "35,000/Kg",
    "itemsArabic": "مشک مطلوب",
    "slug": "mushk-matloob-arabic"
  },
  {
    "srNo": "232",
    "code": "20242",
    "items": "MUSHK ROSE TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "20,242/Kg",
    "itemsArabic": "مشک روز",
    "slug": "mushk-rose-arabic"
  },
  {
    "srNo": "233",
    "code": "IP289",
    "items": "MUSK AL HIND GIV",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "48,400/Kg",
    "itemsArabic": "مسک الهند الهام",
    "slug": "musk-al-hind-giv-arabic"
  },
  {
    "srNo": "234",
    "code": "32208",
    "items": "MUSK AL HIND TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "17,900/Kg",
    "itemsArabic": "مسک الهند",
    "slug": "musk-al-hind-arabic"
  },
  {
    "srNo": "235",
    "code": "20017",
    "items": "MUSK AL MADEENA TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "70,000/Kg",
    "itemsArabic": "مسک المدینہ",
    "slug": "musk-al-madeena-arabic"
  },
  {
    "srNo": "236",
    "code": "IP150",
    "items": "MUSK AL MISRI TYPE",
    "designer": "ARABIC",
    "company": "GIVAUDAN",
    "pack": "23,300/Kg",
    "itemsArabic": "مسک المصری",
    "slug": "musk-al-misri-arabic"
  },
  {
    "srNo": "237",
    "code": "20270",
    "items": "MUSK AL OUD TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "28,800/Kg",
    "itemsArabic": "مسک العود",
    "slug": "musk-al-oud-arabic"
  },
  {
    "srNo": "238",
    "code": "32205",
    "items": "MUSK AL REHAN TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "35,500/Kg",
    "itemsArabic": "مسک الريحان",
    "slug": "musk-al-rehan-arabic"
  },
  {
    "srNo": "239",
    "code": "32018",
    "items": "MAN IN BLACK TYPE",
    "designer": "BVLGARI",
    "company": "SELUZ",
    "pack": "35,500/Kg",
    "itemsArabic": "مین ان بلیک",
    "slug": "man-in-black-bvlgari"
  },
  {
    "srNo": "240",
    "code": "20316",
    "items": "MARJAN TYPE",
    "designer": "J. TYPE",
    "company": "GLOBAL HOUSE",
    "pack": "25,700/Kg",
    "itemsArabic": "مرجان",
    "slug": "marjan-j"
  },
  {
    "srNo": "241",
    "code": "20009",
    "items": "MAXI TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "14,300/Kg",
    "itemsArabic": "میکسی",
    "slug": "maxi-arabic"
  },
  {
    "srNo": "242",
    "code": "20564",
    "items": "MAYAR TYPE",
    "designer": "LATTAFA",
    "company": "GLOBAL HOUSE",
    "pack": "35,900/Kg",
    "itemsArabic": "معیار",
    "slug": "mayar-lattafa"
  },
  {
    "srNo": "243",
    "code": "20466",
    "items": "MEGAMARE TYPE",
    "designer": "ORTO PARISI",
    "company": "GLOBAL HOUSE",
    "pack": "110,800/Kg",
    "itemsArabic": "میگا مئیر",
    "slug": "megamare-orto-parisi"
  },
  {
    "srNo": "244",
    "code": "IP210",
    "items": "MISS DIOR TYPE",
    "designer": "C.DIOR",
    "company": "GIVAUDAN",
    "pack": "14,800/Kg",
    "itemsArabic": "ميس ڈیور",
    "slug": "miss-dior-cdior"
  },
  {
    "srNo": "245",
    "code": "32175",
    "items": "MOLECULES 02 GREEN TYPE",
    "designer": "ESCENTRIC MOLE",
    "company": "SELUZ",
    "pack": "43,200/Kg",
    "itemsArabic": "مولیکول گرین",
    "slug": "molecules-02-green-escentric-mole"
  },
  {
    "srNo": "246",
    "code": "32135",
    "items": "MOLECULES 04 YELLOW TYPE",
    "designer": "ESCENTRIC MOLE",
    "company": "SELUZ",
    "pack": "41,000/Kg",
    "itemsArabic": "مولیکیول 4",
    "slug": "molecules-04-yellow-escentric-mole"
  },
  {
    "srNo": "247",
    "code": "IP113",
    "items": "MOLECULES 5 TYPE",
    "designer": "ESCENTRIC MOLE",
    "company": "GIVAUDAN",
    "pack": "80,800/Kg",
    "itemsArabic": "مولیکیول 5",
    "slug": "molecules-5-escentric-mole"
  },
  {
    "srNo": "248",
    "code": "20820",
    "items": "MONTABACCO TYPE",
    "designer": "ORMONDE JAYNE",
    "company": "GLOBAL HOUSE",
    "pack": "65,500/Kg",
    "itemsArabic": "مونتبيكو",
    "slug": "montabacco-ormonde-jayne"
  },
  {
    "srNo": "249",
    "code": "20239",
    "items": "MORINA TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "15,600/Kg",
    "itemsArabic": "مورينا",
    "slug": "morina-arabic"
  },
  {
    "srNo": "250",
    "code": "20446",
    "items": "MUSHK SHAHEER TYPE",
    "designer": "J. TYPE",
    "company": "GLOBAL HOUSE",
    "pack": "20,000/Kg",
    "itemsArabic": "مسک شهیر",
    "slug": "mushk-shaheer-j"
  },
  {
    "srNo": "251",
    "code": "IP152",
    "items": "MY WAY TYPE",
    "designer": "ARMANI",
    "company": "GIVAUDAN",
    "pack": "19,300/Kg",
    "itemsArabic": "مانی وی",
    "slug": "my-way-armani"
  },
  {
    "srNo": "252",
    "code": "IF043",
    "items": "MYSELF TYPE",
    "designer": "YSL",
    "company": "FIRMANICH",
    "pack": "49,900/Kg",
    "itemsArabic": "مائے سیلف",
    "slug": "myself-ysl"
  },
  {
    "srNo": "253",
    "code": "20576",
    "items": "NAWAB OF OUD TYPE",
    "designer": "ORMONDE JAYNE",
    "company": "GLOBAL HOUSE",
    "pack": "99,000/Kg",
    "itemsArabic": "نواب آف عود",
    "slug": "nawab-of-oud-ormonde-jayne"
  },
  {
    "srNo": "254",
    "code": "00111",
    "items": "OPEN TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "32,800/Kg",
    "itemsArabic": "اوپن",
    "slug": "open-arabic"
  },
  {
    "srNo": "255",
    "code": "20023",
    "items": "OUD AL HABIB TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "110,000/Kg",
    "itemsArabic": "عود الحبيب",
    "slug": "oud-al-habib-arabic"
  },
  {
    "srNo": "256",
    "code": "IP320",
    "items": "OUD AL LAIL TYPE",
    "designer": "ARABIAN OUD",
    "company": "GIVAUDAN",
    "pack": "21,800/Kg",
    "itemsArabic": "عود اليل",
    "slug": "oud-al-lail-arabian-oud"
  },
  {
    "srNo": "257",
    "code": "20525",
    "items": "OUD AL SHAΙΚΗ ΤΥΡΕ",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "163,000/Kg",
    "itemsArabic": "عود الشيخ",
    "slug": "oud-al-sha-arabic"
  },
  {
    "srNo": "258",
    "code": "20557",
    "items": "OUD INDIA TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "28,000/Kg",
    "itemsArabic": "عود انڈیا",
    "slug": "oud-india-arabic"
  },
  {
    "srNo": "259",
    "code": "20272",
    "items": "OUD MISALI",
    "designer": "RASASI",
    "company": "GLOBAL HOUSE",
    "pack": "47,200/Kg",
    "itemsArabic": "عود مشالی",
    "slug": "oud-misali-rasasi"
  },
  {
    "srNo": "260",
    "code": "20376",
    "items": "OUD SHAMS BROWN TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "24,000/Kg",
    "itemsArabic": "عود الشمس",
    "slug": "oud-shams-brown-arabic"
  },
  {
    "srNo": "261",
    "code": "20445",
    "items": "OUDH JUNIAD TYPE",
    "designer": "J. TYPE",
    "company": "GLOBAL HOUSE",
    "pack": "34,000/Kg",
    "itemsArabic": "عود جنيد",
    "slug": "oudh-juniad-j"
  },
  {
    "srNo": "262",
    "code": "20539",
    "items": "OFFICE FOR MEN PREMIUIM TYPE",
    "designer": "JERAMY",
    "company": "GLOBAL HOUSE",
    "pack": "45,000/Kg",
    "itemsArabic": "آفس مین",
    "slug": "office-for-men-premiuim-jeramy"
  },
  {
    "srNo": "263",
    "code": "IF075",
    "items": "OMBRE LEATHER TYPE",
    "designer": "TOM FORD",
    "company": "FIRMANICH",
    "pack": "53,800/Kg",
    "itemsArabic": "اومبر لیڈر",
    "slug": "ombre-leather-tom-ford"
  },
  {
    "srNo": "264",
    "code": "32338",
    "items": "OMBRE NOMAD TYPE",
    "designer": "LV",
    "company": "SELUZ",
    "pack": "65,000/Kg",
    "itemsArabic": "اوبر نوماد",
    "slug": "ombre-nomad-lv"
  },
  {
    "srNo": "265",
    "code": "IP347",
    "items": "ON THE BEACH TYPE",
    "designer": "LV",
    "company": "GIVAUDAN",
    "pack": "42,900/Kg",
    "itemsArabic": "آن دا بیچ",
    "slug": "on-the-beach-lv"
  },
  {
    "srNo": "266",
    "code": "IF031",
    "items": "ONE MAN SHOW TYPE",
    "designer": "ARABIC",
    "company": "FIRMANICH",
    "pack": "21,400/Kg",
    "itemsArabic": "ون مین شو",
    "slug": "one-man-show-arabic"
  },
  {
    "srNo": "267",
    "code": "32213",
    "items": "ONE MILLION TYPE",
    "designer": "P.RABANNE",
    "company": "SELUZ",
    "pack": "18,800/Kg",
    "itemsArabic": "ون ملين",
    "slug": "one-million-prabanne"
  },
  {
    "srNo": "268",
    "code": "20227",
    "items": "OPEN TYPE",
    "designer": "AL REHAB TYPE",
    "company": "GLOBAL HOUSE",
    "pack": "31,500/Kg",
    "itemsArabic": "اوپن",
    "slug": "open-al-rehab"
  },
  {
    "srNo": "269",
    "code": "IF014",
    "items": "ORCHID LEATHER TYPE",
    "designer": "VAN CLEEF",
    "company": "FIRMANICH",
    "pack": "40,300/Kg",
    "itemsArabic": "اورچڈ لیڈر",
    "slug": "orchid-leather-van-cleef"
  },
  {
    "srNo": "270",
    "code": "IF015-A",
    "items": "OUD FOR GREATNESS SUPER",
    "designer": "INITIO",
    "company": "FIRMANICH",
    "pack": "24,000/Kg",
    "itemsArabic": "عود گریتنس",
    "slug": "oud-for-greatness-super-initio"
  },
  {
    "srNo": "271",
    "code": "32271",
    "items": "OUD FOR GREATNESS TYPE",
    "designer": "INITIO",
    "company": "SELUZ",
    "pack": "87,500/Kg",
    "itemsArabic": "عود گریتنس",
    "slug": "oud-for-greatness-initio"
  },
  {
    "srNo": "272",
    "code": "IF076",
    "items": "OUD ISPAHAN TYPE",
    "designer": "C.DIOR",
    "company": "FIRMANICH",
    "pack": "50,100/Kg",
    "itemsArabic": "عود اصفهان",
    "slug": "oud-ispahan-cdior"
  },
  {
    "srNo": "273",
    "code": "20532",
    "items": "OUD MARACUJA TYPE",
    "designer": "MAISON CRIVELL",
    "company": "GLOBAL HOUSE",
    "pack": "128,000/Kg",
    "itemsArabic": "عود ماراكوجا",
    "slug": "oud-maracuja-maison-crivell"
  },
  {
    "srNo": "274",
    "code": "IP280",
    "items": "OUD MOOD TYPE",
    "designer": "LATTAFA",
    "company": "GIVAUDAN",
    "pack": "27,700/Kg",
    "itemsArabic": "عود مود",
    "slug": "oud-mood-lattafa"
  },
  {
    "srNo": "275",
    "code": "20111",
    "items": "OUD WOOD TYPE",
    "designer": "TOM FORD",
    "company": "GLOBAL HOUSE",
    "pack": "19,900/Kg",
    "itemsArabic": "عود ود",
    "slug": "oud-wood-tom-ford"
  },
  {
    "srNo": "276",
    "code": "20485",
    "items": "OVERTURE TYPE",
    "designer": "XERJOFF",
    "company": "GLOBAL HOUSE",
    "pack": "43,000/Kg",
    "itemsArabic": "اورچر",
    "slug": "overture-xerjoff"
  },
  {
    "srNo": "277",
    "code": "IP277",
    "items": "PURE OUD TYPE",
    "designer": "ARABIC",
    "company": "GIVAUDAN",
    "pack": "24,900/Kg",
    "itemsArabic": "پیور عود",
    "slug": "pure-oud-arabic"
  },
  {
    "srNo": "278",
    "code": "IP349",
    "items": "PACIFIC CHILL SUPER TYPE",
    "designer": "LV",
    "company": "GIVAUDAN",
    "pack": "60,400/Kg",
    "itemsArabic": "پیسیفیک چل سپر",
    "slug": "pacific-chill-super-lv"
  },
  {
    "srNo": "279",
    "code": "IF056",
    "items": "PARADOXE TYPE",
    "designer": "PRADA",
    "company": "FIRMANICH",
    "pack": "27,500/Kg",
    "itemsArabic": "پیراڈوکس",
    "slug": "paradoxe-prada"
  },
  {
    "srNo": "280",
    "code": "IP339",
    "items": "PARTY TYPE",
    "designer": "GLOBAL HOUSE",
    "company": "GIVAUDAN",
    "pack": "99,000/Kg",
    "itemsArabic": "پارٹی ٹائپ",
    "slug": "party-global-house"
  },
  {
    "srNo": "281",
    "code": "32082",
    "items": "PEGASUS TYPE",
    "designer": "PARFUMS D MARI",
    "company": "SELUZ",
    "pack": "30,000/Kg",
    "itemsArabic": "پگاسس",
    "slug": "pegasus-parfums-d-mari"
  },
  {
    "srNo": "282",
    "code": "IP198",
    "items": "POEME TYPE",
    "designer": "LANCOME",
    "company": "GIVAUDAN",
    "pack": "15,300/Kg",
    "itemsArabic": "پونم",
    "slug": "poeme-lancome"
  },
  {
    "srNo": "283",
    "code": "IF035-A",
    "items": "POISON TYPE",
    "designer": "C.DIOR",
    "company": "FIRMANICH",
    "pack": "27,100/Kg",
    "itemsArabic": "پوئزن",
    "slug": "poison-cdior"
  },
  {
    "srNo": "284",
    "code": "20553",
    "items": "PSYCHEDELIC LOVE",
    "designer": "INITIO",
    "company": "GLOBAL HOUSE",
    "pack": "51,200/Kg",
    "itemsArabic": "سائیکیڈلک لو",
    "slug": "psychedelic-love-initio"
  },
  {
    "srNo": "285",
    "code": "32108",
    "items": "PURE XS TYPE",
    "designer": "P.RABANNE",
    "company": "SELUZ",
    "pack": "21,000/Kg",
    "itemsArabic": "پیور ایکسس",
    "slug": "pure-xs-prabanne"
  },
  {
    "srNo": "286",
    "code": "IP018",
    "items": "PURPLE OUD TYPE",
    "designer": "C.DIOR",
    "company": "GIVAUDAN",
    "pack": "29,800/Kg",
    "itemsArabic": "پرپل عود",
    "slug": "purple-oud-cdior"
  },
  {
    "srNo": "287",
    "code": "20415",
    "items": "QIBLATUL WAFA",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "34,000/Kg",
    "itemsArabic": "قبلته الوفا",
    "slug": "qiblatul-wafa-arabic"
  },
  {
    "srNo": "288",
    "code": "20237",
    "items": "RASHA",
    "designer": "",
    "company": "GLOBAL HOUSE",
    "pack": "16,000/Kg",
    "itemsArabic": "",
    "slug": "rasha"
  },
  {
    "srNo": "289",
    "code": "20496",
    "items": "RAEED TYPE",
    "designer": "LATTAFA",
    "company": "GLOBAL HOUSE",
    "pack": "50,000/Kg",
    "itemsArabic": "رائد",
    "slug": "raeed-lattafa"
  },
  {
    "srNo": "290",
    "code": "PP010",
    "items": "RAIN DROPS TYPE",
    "designer": "ARABIC",
    "company": "PREMIUM",
    "pack": "60,000/Kg",
    "itemsArabic": "عطر گل",
    "slug": "rain-drops-arabic"
  },
  {
    "srNo": "291",
    "code": "32072",
    "items": "RASHEEQA YELLOW TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "14,300/Kg",
    "itemsArabic": "رشيقه يلو",
    "slug": "rasheeqa-yellow-arabic"
  },
  {
    "srNo": "292",
    "code": "20571",
    "items": "REEF 33 TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "50,000/Kg",
    "itemsArabic": "ريف 33",
    "slug": "reef-33-arabic"
  },
  {
    "srNo": "293",
    "code": "32134",
    "items": "RESALA TYPE",
    "designer": "ARABIAN OUD",
    "company": "SELUZ",
    "pack": "35,500/Kg",
    "itemsArabic": "رسالہ",
    "slug": "resala-arabian-oud"
  },
  {
    "srNo": "294",
    "code": "20367",
    "items": "ROMANCE RASSATI TYPE",
    "designer": "RASASI",
    "company": "GLOBAL HOUSE",
    "pack": "12,500/Kg",
    "itemsArabic": "روومانس رصاصی",
    "slug": "romance-rassati-rasasi"
  },
  {
    "srNo": "295",
    "code": "32092",
    "items": "ROMENTIC COFFEE TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "101,500/Kg",
    "itemsArabic": "رومانٹک کافی",
    "slug": "romentic-coffee-arabic"
  },
  {
    "srNo": "296",
    "code": "32123",
    "items": "ROYAL MIRAGW TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "22,200/Kg",
    "itemsArabic": "رائل ميراج",
    "slug": "royal-miragw-arabic"
  },
  {
    "srNo": "297",
    "code": "20393",
    "items": "RUBAB EXP",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "95,000/Kg",
    "itemsArabic": "رباب ایکس",
    "slug": "rubab-exp-arabic"
  },
  {
    "srNo": "298",
    "code": "20022",
    "items": "RUBAB TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "24,000/Kg",
    "itemsArabic": "رباب",
    "slug": "rubab-arabic"
  },
  {
    "srNo": "299",
    "code": "IP317",
    "items": "RED TOBACCO SUPER TYPE",
    "designer": "MANCERA",
    "company": "GIVAUDAN",
    "pack": "13,900/Kg",
    "itemsArabic": "",
    "slug": "red-tobacco-super-mancera"
  },
  {
    "srNo": "300",
    "code": "32194",
    "items": "RED TOBACCO TYPE",
    "designer": "TOM FORD",
    "company": "SELUZ",
    "pack": "40,000/Kg",
    "itemsArabic": "ریڈ ٹوبیکو",
    "slug": "red-tobacco-tom-ford"
  },
  {
    "srNo": "301",
    "code": "32119",
    "items": "RESPECT BY DAVID BEKHUM",
    "designer": "DAVID BECKHAM",
    "company": "SELUZ",
    "pack": "18,800/Kg",
    "itemsArabic": "رسپیکٹ ڈیوڈ بیکهم",
    "slug": "respect-by-david-bekhum-david-beckham"
  },
  {
    "srNo": "302",
    "code": "32029",
    "items": "ROYAL OUD TYPE",
    "designer": "CREED",
    "company": "SELUZ",
    "pack": "67,200/Kg",
    "itemsArabic": "رائل عود",
    "slug": "royal-oud-creed"
  },
  {
    "srNo": "303",
    "code": "32223",
    "items": "ROYAL WATER TYPE",
    "designer": "CREED",
    "company": "SELUZ",
    "pack": "15,000/Kg",
    "itemsArabic": "رائل واثر",
    "slug": "royal-water-creed"
  },
  {
    "srNo": "304",
    "code": "32223",
    "items": "ROYAL WATER TYPE",
    "designer": "CREED",
    "company": "SELUZ",
    "pack": "15,000/Kg",
    "itemsArabic": "رائل واثر",
    "slug": "royal-water-creed-304"
  },
  {
    "srNo": "305",
    "code": "IP265",
    "items": "SABAYA IL TYPE",
    "designer": "ARABIC",
    "company": "GIVAUDAN",
    "pack": "20,200/Kg",
    "itemsArabic": "صبايا",
    "slug": "sabaya-il-arabic"
  },
  {
    "srNo": "306",
    "code": "32075",
    "items": "SABAYA TYPE",
    "designer": "AL REHAB TYPE",
    "company": "SELUZ",
    "pack": "20,700/Kg",
    "itemsArabic": "صبايا",
    "slug": "sabaya-al-rehab"
  },
  {
    "srNo": "307",
    "code": "20524",
    "items": "SALTAN-E-OUD TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "50,000/Kg",
    "itemsArabic": "سلطنت عود",
    "slug": "saltan-e-oud-arabic"
  },
  {
    "srNo": "308",
    "code": "20279",
    "items": "SANDAL FAIZA TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "24,000/Kg",
    "itemsArabic": "صنل فائزه",
    "slug": "sandal-faiza-arabic"
  },
  {
    "srNo": "309",
    "code": "20472",
    "items": "SEHRATUL ARAB TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "40,000/Kg",
    "itemsArabic": "صحرة العرب",
    "slug": "sehratul-arab-arabic"
  },
  {
    "srNo": "310",
    "code": "32111",
    "items": "SHADA CREAM TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "23,000/Kg",
    "itemsArabic": "شاده کریم",
    "slug": "shada-cream-arabic"
  },
  {
    "srNo": "311",
    "code": "20047",
    "items": "SHADA TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "13,500/Kg",
    "itemsArabic": "شاده",
    "slug": "shada-arabic"
  },
  {
    "srNo": "312",
    "code": "32189",
    "items": "SHAGAF OUD TYPE",
    "designer": "SWISS ARABIAN",
    "company": "SELUZ",
    "pack": "40,000/Kg",
    "itemsArabic": "شغف عود",
    "slug": "shagaf-oud-swiss-arabian"
  },
  {
    "srNo": "313",
    "code": "20253",
    "items": "SHAIKH AL SHUYUKH",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "15,000/Kg",
    "itemsArabic": "شيخ الشيوخ",
    "slug": "shaikh-al-shuyukh-arabic"
  },
  {
    "srNo": "314",
    "code": "20448",
    "items": "SHAMSA TURKEY TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "19,500/Kg",
    "itemsArabic": "شمسہ ترکی",
    "slug": "shamsa-turkey-arabic"
  },
  {
    "srNo": "315",
    "code": "20372",
    "items": "SHUHRAH TYPE",
    "designer": "RASASI",
    "company": "GLOBAL HOUSE",
    "pack": "35,000/Kg",
    "itemsArabic": "شهره",
    "slug": "shuhrah-rasasi"
  },
  {
    "srNo": "316",
    "code": "32094",
    "items": "SHUYUKH TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "30,000/Kg",
    "itemsArabic": "شيوخ",
    "slug": "shuyukh-arabic"
  },
  {
    "srNo": "317",
    "code": "IP099",
    "items": "SILK MUSK TYPE",
    "designer": "AJMAL",
    "company": "GIVAUDAN",
    "pack": "146,400/Kg",
    "itemsArabic": "سلک مسک",
    "slug": "silk-musk-ajmal"
  },
  {
    "srNo": "318",
    "code": "IP246",
    "items": "SILKY AJMAL TYPE",
    "designer": "AJMAL",
    "company": "GIVAUDAN",
    "pack": "56,400/Kg",
    "itemsArabic": "سیلکی اجمال",
    "slug": "silky-ajmal-ajmal"
  },
  {
    "srNo": "319",
    "code": "32003",
    "items": "SILKY WHITE MUSK SUPER TYPE",
    "designer": "ARABIC",
    "company": "GLOBAL HOUSE",
    "pack": "20,200/Kg",
    "itemsArabic": "سیلکی وائث مسک",
    "slug": "silky-white-musk-super-arabic"
  },
  {
    "srNo": "320",
    "code": "32094",
    "items": "SO OUD TYPE",
    "designer": "ARABIC",
    "company": "SELUZ",
    "pack": "20,600/Kg",
    "itemsArabic": "سو عود",
    "slug": "so-oud-arabic"
  },
  {
    "srNo": "321",
    "code": "IP322",
    "items": "SOFT TYPE",
    "designer": "AL REHAB TYPE",
    "company": "GIVAUDAN",
    "pack": "19,200/Kg",
    "itemsArabic": "سوفت",
    "slug": "soft-al-rehab"
  },
  {
    "srNo": "322",
    "code": "IF016",
    "items": "SULTAN IF TYPE",
    "designer": "AL REHAB TYPE",
    "company": "FIRMANICH",
    "pack": "21,500/Kg",
    "itemsArabic": "سلطان",
    "slug": "sultan-if-al-rehab"
  },
  {
    "srNo": "323",
    "code": "IP101",
    "items": "SUPER SULTAN TYPE",
    "designer": "AL REHAB TYPE",
    "company": "GIVAUDAN",
    "pack": "57,500/Kg",
    "itemsArabic": "سپر سلطان",
    "slug": "super-sultan-al-rehab"
  },
  {
    "srNo": "324",
    "code": "32335",
    "items": "SANTAL 33 TYPE",
    "designer": "LE LABO",
    "company": "SELUZ",
    "pack": "47,200/Kg",
    "itemsArabic": "صينثل 33",
    "slug": "santal-33-le-labo"
  },
  {
    "srNo": "325",
    "code": "IP315",
    "items": "SAUVAGE ELIXIR SUPER TYPE",
    "designer": "C.DIOR",
    "company": "GIVAUDAN",
    "pack": "19,200/Kg",
    "itemsArabic": "سواج الیگزر سپر",
    "slug": "sauvage-elixir-super-cdior"
  }
];
export { data as products };
