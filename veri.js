// [ad, Türkçe anlam, 1. seviye etki, 7. seviye etki, nerede, öneri]
const ILAC = [
["Healing Gourd","Şifa Kabağı","%40 can","%50 can, canın %20 altındaysa %15 daha","Baştan beri sende","Oyun boyunca güvenilir temel."],
["Focus Pill","Odak Hapı","15 saniye Sha-Chi harcaması %30 az, %30 can","20 saniye %40 az, %50 can","Weeping Creek Valley: Peng Meng sonrası, yerleşimin kuzeyindeki uçurum sandığı","Çok ağır saldırı yapıyorsan."],
["Vessel Restorative","Damar Onarıcı","%70 can, 5 saniye %50 hızlı Sha-Chi","Tüm can, 10 saniye %200 hızlı Sha-Chi","Weeping Creek Valley: Sha-Chi Tower fırın bölümü, Deep in the Valley sonrası","Az kullanımlık ama en güçlü boss ilaçlarından."],
["Simmering Brew","Kaynayan İksir","15 saniye Sha-Chi üretir, %30 can","25 saniye, Sha-Chi %100 hızlı dolar, %50 can","Crimson Forest: Hua Qianxiao sonrası çöken köprü","Sha-Chi yakan setler için."],
["Kuye Dew","Kuye Çiyi","15 saniye %20 az hasar, %40 can","25 saniye %40 az hasar, %60 can","Crimson Forest: Outlaw Trap yakınındaki yeraltı, Tunnel Crank ile","Sert vuran boss'lar."],
["Miracle Remedy","Mucize İlaç","%30 can, canın %35 altındaysa %30 daha","%50 can, %35 altında %50 daha","Crimson Forest: Sha-Chi Tower 6. kat, nehir donduktan sonra","Son ana sakla."],
["Spirit-Returning Broth","Ruh Döndüren Çorba","30 saniye %10 gard kırma, %20 can","40 saniye %15, %40 can","Village of Lu: Well of the Three Puppets güneybatısındaki ev, bodrum","Gard kırma setleri."],
["Forbidden Concoction","Yasak Karışım","15 saniye %10 Hayalet Silah hasarı, %20 can","%20 hasar, %40 can","Village of Lu: Black Serpent House yakınındaki ev, üst kat","War Wagon gibi tek büyük vuruşlar."],
["Everflow","Bitmeyen Akış","%20 can, bitince düşman öldürmek 1 kullanım verir","%30 can, dolum sonrası 5 saniye ağır kombo hasarı +%25","Pangzhen: Xie Qiudong'u yen","Çandan çana uzun yollarda."],
["Green Serpent Brew","Yeşil Yılan İksiri","Durum etkilerini siler, 15 saniye %75 direnç, %20 can","25 saniye %80 direnç, %40 can","Pangzhen: Green Serpent House, Xie Xiaorong","Zehir, yanma ve donma veren düşmanlar."],
["Merciful Dew","Merhamet Çiyi","10 saniyede %60 can","%80 can, 10 saniye %150 hızlı Sha-Chi","Pangzhen: A Mother's Heart görevi, Flaming Mane gerekir","En çok kullanımlı ilaçlardan (6)."],
["Phantom Remedy","Hayalet Merhemi","6 saniyede yaklaşık %60 can ve Sha-Chi","Yaklaşık %80 can ve %80 Sha-Chi","Mandate Encampment: Battlefield Ruins, tahtaların altı, Bashpole gerekir","Vurulunca yarıda kesilir, boşlukta iç."],
["Lament Draught","Ağıt Şurubu","30 saniye %10 hasar, %20 can","40 saniye %20 hasar, %40 can","Mandate Encampment: Yubi sonrası Training Grounds Depths, 2. kat","Boss öncesi hasar ilacı."],
["Longevity Tonic","Uzun Ömür Toniği","Tüm can","Tüm can, can doluyken 20 saniye %20 hasar","Meigu Lake: Kin Against Kin hikâyesinin ödülü","Acil durum ilacı."],
["Phantom Brew","Hayalet İksiri","%50 can, 1 saniye dokunulmazlık","%70 can, 3 saniye dokunulmazlık","Meigu Lake: Four Guardians' Mirror'ın arkası, dört Acolyte Mask gerekir","Büyük saldırı gelirken iç, hem kaç hem iyileş."],
["Sha-Chi Blood Catalyst","Sha-Chi Kan Katalizörü","15 saniye %20 ağır kombo hasarı, %20 can, seni yakar","25 saniye %40 hasar, %30 can, seni yakar","Meigu Lake: Quick Hand's Request ödülü","Risk sevenlere."],
["Ritual Wine","Ayin Şarabı","15 saniye yanma, felç, donma, kanama birikimi %50 hızlı, %20 can","25 saniye %70 hızlı, %40 can","Mirage Estate: Opera House sonrası gizli yol, tapınak mağarası","Jagged Steel, Whiteshadow, Blazing Edge."]
];
// [ad, kategori, etki, geliştirilmiş, yer]
const AKSESUAR = [
["Auspicious Lion Fireball","s","Ateş hasarı +%20","+%30","Pangzhen, The Sealed Lion"],
["Baishan Writ","s","Düşmanın Sha-Chi kaybı +%5","+%10","Mountain of Imprisonment, The Lady's Path"],
["Battle Wraps","s","Hasar +%5","+%10","Weeping Creek Valley, Red Thread Barrier"],
["Broken Vessel","s","Ağır saldırı kombosu hasarı +%15","+%25","Mandate Encampment, Training Grounds"],
["Cavalrybane","s","Atlı düşmana hasar +%25","+%40","Crimson Forest, Trail of Cages (sandık)"],
["Counterstrike Bracers","s","Parry sonrası 2 saniye hasar +%20","3 saniye +%30","Birinci Lóng Pillar sınavı"],
["Crimson Resolve","s","1 saniye içinde 3 isabet: 2 saniye hasar +%15","+%35'e kadar","Young Master Lan ya da Pangzhen, Pavilion of Knowledge Crossroads"],
["Dance Fan","s","Mesafeye göre hasar, en çok +%40","+%60","Pangzhen, Myst's Tavern"],
["Deathlock","s","Gardı kırık düşmanda infaz eşiği +%5, infaz hasar biriktirir","3 yığına kadar %10","Meigu Lake, Meigu Village East Dock"],
["Desperate Stand","s","Can azaldıkça hasar, en çok +%25","+%40","Mountain of Imprisonment, The Lady's Shrine (sandık)"],
["Feather Fan Plume","s","Buz, ateş, yıldırım hasarı +%20","+%30","Mirage Estate, Below the Fire Tower"],
["Fine Thread","s","Çağrılanların hasarı ve Sha-Chi eritmesi +%50","+%100","Village of Lu, Black Serpent House"],
["Guardian Idol","s","Yıkım türü Hayalet Silahlar 1 fazla kıvılcım harcar, hasar +%75","+%120'ye kadar","Mandate Encampment, Training Grounds Depths"],
["Hunter's Insight","s","Saldıran düşmana hasar ve Sha-Chi eritme +%7","+%15","Weeping Creek Valley, The Lady's Rift"],
["Quick Hand Might","s","İki el silah hasarı +%10","+%18","Quick Hand Zhang, 30.000 Remnant Dust"],
["Quick Hand Pair","s","Çift silah hasarı +%10","+%18","Quick Hand Zhang, 30.000 Remnant Dust"],
["Quick Hand Pendant","s","Tek el silah hasarı +%10","+%18","Crimson Forest, Thieves' Camp"],
["Remnant Spark Cube","s","Hayalet Silah hasarı +%12","+%25'e kadar","Pangzhen, Myst's Tavern"],
["Seal of Dugu","s","Ağır kombo Sha-Chi eritmesi +%8","+%15","Crimson Forest, Thieves' Camp"],
["Sharpshooter's Eye","s","Uzaktaki düşmana hasar +%15","+%25","Meigu Lake, One-Eyed Isle Dock"],
["Shieldbreaker Talisman","s","Kalkan dayanıklılığına hasar +%50, dikenli kalkandan %30 az hasar","+%100 ve %60","Crimson Forest, Abandoned Main Road (sandık)"],
["Snow and Blood","s","Yakında kanayan düşman varken hasar +%10, kanama hasarı +%20","+%20 ve +%30","Pangzhen, Old Man Gen's House"],
["Talisman of Despair","s","4 saniyede biriken sonraki saldırı hasarı, en çok +%25","+%35","Mountain of Imprisonment, Iron Butcher's Camp"],
["Thundermoon Lantern","s","Yıldırım çarpması çevreye de vurur","Yıldırım direncini yok sayar","Mirage Estate, Zhang's Hideout"],
["Token of Pursuit","s","Gardı kırık düşmana hasar +%7","+%15","Weeping Creek Valley, Ruthless Archer Camp (sandık)"],
["Twin Fish Pendant","s","Sha-Chi azaldıkça hasar, en çok +%20","+%30","Mandate Encampment, Tower Rear Exit"],
["Ultimate Talisman","s","Power Surge gardı kırık düşmana +%20","+%30","Pangzhen, Marketplace"],
["Venom Pouch","s","Ana silah %15 olasılıkla zehirler","%30","Meigu Lake, Lake Banyan Dock"],
["A Puppet's Wooden Heart","d","Çağırma süresi +%25","+%50","Village of Lu, Temple of Blue Fireflies"],
["Acolyte Icicle","d","Üşütme etkisi ve süresi +%30","+%50","Meigu Lake"],
["Acolyte Whisk","d","Element etkileri dolunca 1 kıvılcım verir","Daha hızlı dolar","Meigu Lake"],
["Agarwood Prayer Beads","d","Gard kırılmasından %15 hızlı toparlanma","%30","Village of Lu, Survivors' Courtyard"],
["Blessed Jade Pendant","d","İlaç içince rastgele etki","Yeni olasılıklar eklenir","Pangzhen, Ancestral Shrine Square"],
["Brass Chest Guard","d","Guard Stance tutarken Sha-Chi kaybı -%30","-%90'a kadar","Crimson Forest, Lakeside Arch Bridge (sandık)"],
["Chaos Ring","d","Kaos alevi Sha-Chi yakar, kaybın %50'sini sana verir","%100'e kadar","Crimson Forest, Threadbound Great Tree (sandık)"],
["Crude Radiant Heart","d","Ağır saldırı, dövüş türü Hayalet Silahlar için geçici kıvılcım üretir","Hasar +%7'ye kadar","Mountain of Imprisonment, The Lady's Shrine"],
["Executioner's Headscarf","d","İnfaz, silah değiştirme beklemesini 1 saniye kısaltır","2 saniye","Mirage Estate, Training Grounds (sandık)"],
["Formless Divine Mirror","d","Ağır saldırı, menzilli Hayalet Silahlar için geçici kıvılcım üretir","Hasar +%10'a kadar","Pangzhen, Back Hill Pavilion (sandık)"],
["Lingran's Pendant","d","Ağır kombonun Sha-Chi maliyeti -%15","-%30","Weeping Creek Valley, The Beginning (sandık)"],
["Nameless Thumb Ring","d","Sha-Chi Essence birikimi +%5","+%15'e kadar","Mandate Encampment, Training Grounds (sandık)"],
["Nuo Mask","d","Çağırma 1 kıvılcım ucuz, çağrılanlar öfkelenir","Öfke güçlenir","Mirage Estate, Nuo Mask Altar"],
["Reflex Device","d","Parry ve kusursuz kaçınma penceresi +%15","+%25'e kadar","Weeping Creek Valley, Valley Sha-Chi Tower Base"],
["Remnant Spark Cage","d","Hayalet Silah devam hamlesi %33 olasılıkla kıvılcım iade eder","%100'e kadar","Village of Lu, Smuggler's Treasure Cellar (sandık)"],
["Resonance Talisman","d","Sha-Chi +%15","+%25","Crimson Forest, Bai Chilian"],
["Rouge Box","d","Sha-Chi dolumu %50 erken başlar","%90","Meigu Lake, Village of Lu Shallows Dock"],
["Sha-Chi Headscarf","d","Sha-Chi dolumu +%15","+%30","Pangzhen, Huang Manor Crossroads"],
["Shenji's Ring","d","Blok Sha-Chi maliyeti -%20","-%30","Weeping Creek Valley, Outpost"],
["Silent Wrap","d","Adım ve suikast sesi -%50","-%90","Crimson Forest, Honor Among Thieves ödülü"],
["Treasure Basin","d","Remnant Dust +%10","+%20","Meigu Lake, White Serpent House Dock (sandık) ya da ön sipariş"],
["Wraith Mask","d","Ghoststep 3 hayalet maske yaratır","Maske hasarı +%100","Mirage Estate, Mourning Hall"],
["Ancient Armor Fragment","v","Can yükseldikçe hasar azaltma, tam canda %20","%40'a kadar","Weeping Creek Valley, Crimson Manor"],
["Arrowward","v","Menzilli hasar -%20","-%30","Village of Lu, Hidden Passage to Pangzhen"],
["Battleforged","v","10 saniye hasar almazsan sonraki darbe işlemez","6 saniye","Meigu Lake, Pangzhen Sha-Chi Tower üst kat (sandık)"],
["Boulderguard","v","Gardın sağlamken hasar -%15","-%20","Weeping Creek Valley, Axemaster's Holding Cell"],
["Calming Gourd","v","İlaç gard kırılmasını toparlar, 3 saniye Sha-Chi harcatmaz","4 saniye","Crimson Forest, Thieves' Camp"],
["Congeal Talisman","v","Sana kanama olasılığı ve birikimi -%50","-%80","Pangzhen, Narrow Alley Residence (sandık)"],
["Flameward","v","Ateş hasarı ve yanma -%50","-%80","Pangzhen, South Gate Bridge"],
["Frostward","v","Üşütme ve donma süresi -%50","-%80","Crimson Forest, Sha-Chi Tower Gate (sandık)"],
["Jewel's Knot","v","Can +%15","+%25","Village of Lu, Crossroads (sandık)"],
["Livingwood Talisman","v","Kanama ve can çalma Puppet ile Golden Body'de %50 işler","%70","Village of Lu, Statue Grounds Entrance (sandık)"],
["Manor Medicine Pot","v","%8 olasılıkla ilaç harcanmaz","%15","Pangzhen, Huang Manor Crossroads"],
["Medicine Case","v","İlaç iyileştirmesi +%20","+%30 ve Super Armor","Weeping Creek Valley, Outpost"],
["Miraculous Scabbard","v","Silah değişiminde 2 saniye Super Armor ve hasar azaltma","3 saniye, %40","İkinci Lóng Pillar sınavı"],
["Mother's Talisman","v","Gardın kırılınca %10 can","%20","Village of Lu, Well of the Three Puppets"],
["Preservation Jar","v","Zehir hasarı -%50","-%80","Crimson Forest, Thieves' Camp"],
["Thunderward","v","Yıldırım hasarı ve felç -%50","-%80","Pangzhen, Green Serpent House (sandık)"]
];
// [ad, ödül, isteğe bağlı mı, not, silah kimliği]
const BOSS = [
["Weeping Creek Valley",[["Jagged Steel, the Frenzied Brute","Jagged Steel",0,"Parry ve kusursuz kaçınma dersi.","jagged-steel"],["Peng Meng, the Axemaster","Dread Axe",0,"Balta zincirli yolları açar.","dread-axe"],["Aberrant Three-Faced Puppet","Three-Headed Doll",1,"İlk gelişte çok dayanıklı, güçlenip dön."],["Hua, Deadly Betrothed","Scarlet Wraithblade",1,"İlk Sha-Chi Tower'ın dibinde.","scarlet-wraithblade"],["The Hunt","Hunter's Chain Sickle",0,"Great Waterfall'da iki aşama.","hunters-chain-sickle"],["Gold-Masked One (1/5)","Counterstrike Bracers",1,"Long Pillar Overlook köprüsünün karşısı. Ödüller kazandığın sıraya göre gelir, hangi sütundan başladığın fark etmez."]]],
["Crimson Forest",[["Hua Qianxiao, the Sword Fanatic","The Fanatic's Broken Blade",0,"","fanatics-broken-blade"],["Jing Ye, the Outlaw","Outlaw Warblade",0,"İlk yarıda at üstünde.","outlaw-warblade"],["Stone Hand Iron Fever","Iron Gauntlets",0,"","iron-gauntlets"],["Gold-Masked One (2/5)","Miraculous Scabbard",1,"Mezarlığın kuzeyindeki şelale."],["Bai Chilian, Lady of the Twin Serpents","White Serpent & Crimson Viper",0,"İki aşama. Ondan önce hırsız kampı görevlerini bitir.","white-serpent-crimson-viper"],["Yucong, No. 34 Twisted Puppet","Freezing Chaos",1,"Sonradan dönünce açılır, Blazing Edge gerekir.","freezing-chaos"]]],
["Village of Lu",[["Zhuo Bi, the Gatekeeper","Bastion",0,"","bastion"],["Master Bi Yuan","Tianxuan Bronze Sword",0,"Kuyudaki birinci mührü açar.","tianxuan-bronze-sword"],["Master Bi Hai","Kuye Temple Prayer Beads",0,"İkinci mührü açar.","kuye-prayer-beads"],["Dusk, the Puppeteer","Puppeteer's Bell, Illusory Pipa Head",1,"Altı Memory Flower gerekir.","puppeteers-bell"],["Yuzan, No. 3 Musician Puppet","Heartrend Pipa",0,"Kuyunun içinde.","heartrend-pipa"],["Mu Xiaokui","Wild Oriole Sword, Fiend Saws",0,"5 kurdele ile gizli üçüncü aşama. Ödüller kaçırılabilir.","fiend-saws"],["Acolyte Yanru","Yanru's Blazing Mask",1,"Terasların altındaki korkuluk."]]],
["Pangzhen",[["Blaze, Shadow Warden Captain","Fire Meteor",0,"İki aşama.","fire-meteor"],["Cavalrybane, Elite Shadow Warden","Armybreaker",0,"","armybreaker"],["Wu Xuan, the Fallen General","Wolfjaw",0,"","wolfjaw"],["Gu Wanyue, the Wailing Wraith","Fanatic's Fragment: Fixation",0,"Tavlama parçası."],["Xie Qiudong, the Divine Healer","Everflow",0,"Kuyunun dibinde."],["Chang Hong, the Thunder Spear","Thunder Spear",0,"İkinci aşamada atlı.","thunder-spear"],["You Loong, Leader of the Blackwater Crew","You Loong's Deluge",1,"Flame'den önce yen.","you-loongs-deluge"],["Flame, Lion Dance Grandmaster","Flaming Mane",0,"Lei Dang onarana kadar çalışmaz.","flaming-mane"],["Acolyte Lei Ting","Leiting's Thunder Mask",1,"Old Man Gen's House altındaki korkuluk."],["Soulclaimer, Elite Shadow Warden","Parting Hooks",0,"","parting-hooks"],["Zhu Yuan, the Searing Blade","Scorching Flames",1,"Gerçek son yolunda da önemli.","blazing-edge"]]],
["Mandate Encampment",[["Corpse-Eating Xue","Görev",1,"Xue hikâyesini başlatır."],["Wan Jun, the Coppermaul","Bashpole",1,"","bashpole"],["Red, the Mysterious Swordswoman","Görev",1,"Çatı dövüşü."],["Chief Disciple of the Seven-Stars","Swordsman's Summon",1,"Altı çırakla iki aşama.","swordsmans-summon"],["Wu Lengshuang, the Soft Sword","Soft Snake Sword",1,"","soft-snake-sword"],["Yubi, No. 21 Swordfighter Puppet","Baishan Stormswords, Broken Vessel",1,"Bölgenin sonunda. Önce Secrets of the Baishan Sect görevini Bi Taotao adımına getir, yoksa Broken Vessel kaçar.","baishan-stormswords"]]],
["Meigu Lake",[["Grief-Stricken Jin","Embroidered Shoes",1,"Scarlet Wraithblade tavlaması."],["One-Eyed Archer","One-Eyed Bow",1,"","one-eyed-bow"],["You Loong, the Frenzied","Loong Trident, High-Power Pump",1,"","loong-trident"],["Yan Qiansui, the Zither Maiden","Fanatic's Fragment: Attachment, Pipa Strings",1,"Altı Yan'er Memory Flower gerekir."],["Heartpiercer, Elite Shadow Warden","Sundering Dual Axes",0,"","sundering-dual-axes"],["Acolyte Guhe","Guhe's Venom Mask",1,"Meigu Village East Dock adasının doğusu."],["Gold-Masked One (3/5)","Quenched Flaming Grip",1,"Midlake Long Pillar Dock."],["Gold-Masked One (4/5)","Chaos Iron Fragment I",1,"Gizli diyarda. Sanguine Twin tavlaması için."],["Blizzard Blademaster","Whiteshadow",1,"Dört maske gerekir.","whiteshadow"]]],
["Mountain of Imprisonment",[["Iron Butcher, the Frenzied Brute","Iron Butcher Mask",1,"Jagged Steel tavlaması."],["Bi Feng, Giant Saber Commander","Juggernaut",1,"Gerçek son yolunda da önemli.","juggernaut"],["Kui Yanyan, the Deranged","Missing Lift Crank",1,"Shrine Outer Gate."],["Jade-Face","Seamless Death",1,"","seamless-death"],["Huangxing, the Kunlun Renegade","Flying Guillotine",1,"İki aşama. Sonrasında Inanis'e uğra.","flying-guillotine"]]],
["Crimson Manor",[["The Puppet Scavenger ve Acolyte Hansui","Alloyed Scythe Blade, Hansui's Frost Mask",1,"İkisi birden saldırır."]]]
];
const BOSSGEC = [
["Mirage Estate",[["Yuding, No. 12 Crescent Blade Puppet","Crescent Blade",0,"","crescent-blade"],["Qiu Feng, the Crimson Boneblade","Wraith Mask",0,""],["Lei Dang, the Order's Envoy","Tiger Cannon",0,"İki aşama.","tiger-cannon"],["Mo Yuan, Leader of the Bastion of Mo","Bastion of Mó Mask",1,"Beşinci Lóng Pillar sınavı. Bloodline Awakening burada tamamlanır, maske Infernal Rouge malzemesidir.","infernal-rouge"]]],
["Mount Soulrend",[["The Crusher and the Saw","Bonesaw",0,"İki aşama.","bonesaw"],["Leng Tu, Herald of the Veil","Herald's Lingering Threads",0,"Göreceğin son, bu dövüş başladığı anda kesinleşir."],["Meng Hua","The Lady's Fan, The Lady's Crown",0,"","ladys-fan"],["Zuo Shang","Aureate, Radiant Heart",1,"Yalnızca gerçek son yolunda.","aureate"]]]
];
const KISI = [
["Soul","Oynadığın karakter. Order'ın suikastçısı, Zuo Shang ile birlikte Sovereign Mu'nun evlatlığı olarak büyüdü. Efendisini öldürmekle suçlanıyor."],
["Zuo Shang","Soul'un kan kardeşi, çocukluğun sakin olanı. Şimdi Order'ın yeni Shadow Sovereign'ı ve yeminli düşman."],
["Mu Tianmiao","Order'ın öldürülen Shadow Sovereign'ı. İki çocuğu yetiştiren adam, Sanguine'i Soul için o seçti."],
["Mu Xiaokui","Mu Tianmiao'nun tek kızı, Soul'un çocukluk arkadaşı. Dövüşürlerse kendilerini tutmayacaklarına söz verdiler."],
["Inanis","Realm of Mirage'da yol gösteren ruh. Yıllar önce kızını kaybetti ve onu bırakmayı reddetti."],
["Flesh Sculptor","Ölmek üzere olan Soul'a yeni bir kalp öneren kapüşonlu kişi."],
["Lei Dang","Order elçisi. Kolunu kaybedince Soul onu kurtardı, o kolun yerinde artık Tiger Cannon var."],
["Chang Hong","Order'ın mızrak ustası, Soul'un eski silah arkadaşı."],
["Yu'er","Babasını kurtarmak için Flesh Lily arayan kız."],
["Leng Tu","The Veil'in habercisi, ruh aktarımının ustası."]
];
const GRUP = [
["The Order","Dövüş dünyasını yöneten örgüt. Kendi adamlarını bile avlar, şimdi avı sensin."],
["The Veil","Lady of the Veil'e bağlı gizli grup. Leng Tu onun habercisi."],
["Thread-Binding Sect","Soul Displacement ile bilinci kuklalara aktaran tarikat."],
["Shenji School","He Guang'ın okulu. Köylüleri uykuya dalıp kuklaya benziyor."],
["Bastion of Mó","Altın maskelerin geldiği yer. Soul'un geçmişiyle bağı oyunun büyük sırlarından."]
];
const OLAY = [
["Prolog: iki kardeş","Soul ve Zuo Shang çocukken Soulrend Cliff'teki katliamı duyar. Yıllar sonra karşı karşıya gelirler, ikisi de ölümcül yaralanır. Flesh Sculptor Soul'a Tainted Heart'ı takar. Artık 66 günü vardır."],
["Weeping Creek Valley ve Crimson Forest","Order'ın avına dönüşen Soul, izleri akıntıya karşı sürer. Yu'er ile karşılaşır, ormanda eski ustalarla ve Bai Chilian ile dövüşür."],
["Village of Lu ve Pangzhen","Köyde insanların kuklalara aktarıldığını görür. Mu Xiaokui ile verdikleri söz gelir çatar. Pangzhen'de Zuo Shang'ın kalbi yapan haberciyle anlaştığını öğrenir."],
["Mandate Encampment, Meigu Lake ve Mountain of Imprisonment","Baishan tarikatının sırları açılır, Inanis Soul Displacement'ın bedelini anlatır. Village of Lu'daki deneyler, Lady of the Veil için bir beden yapma çabasıdır."],
["Mirage Estate","Discordant Shard ile çalışan Radiant Heart'ın peşindeki planlar ortaya çıkar. Lei Dang ihanet eder, ama Soul'a sıkılan kurşunun önüne de o geçer."],
["Mount Soulrend","Soul zirvede önce Leng Tu ile, sonra Meng Hua ile dövüşür. Son yüzleşme, yaptığın yan görevlere bağlı olarak Zuo Shang iledir."]
];
const SON = [
["Annihilation","Secrets at the Heart of the Lake bitmemişse.","Hikâye Meng Hua dövüşüyle biter, Zuo Shang ile karşılaşmazsın. Kaos durmaz ve Phantom World, Blight dalgasına yutulur."],
["Lóng's Roar","Göl görevi bitti, Inanis ile konuşuldu, beş Lóng Pillar sınavından en az biri eksik.","Zuo Shang dönüşmeden dövüş kapanır, Radiant Heart bulunamaz."],
["Final Battle (gerçek son)","Göl görevi bitti, Inanis ile konuşuldu, beş Lóng Pillar sınavının hepsi kazanıldı.","Zuo Shang iki aşamada, ikincisinde True Lóng olarak yenilir. Radiant Heart bulunur, dünya kurtulur."],
["Undying Grudge","66 Days modunda 66 kez öl.","Soul günlerini tüketir, Zuo Shang mezarının başına gelir."]
];
const SET = [
["Erken oyun: kanat ve bitir","İlk iki bölge",["scarlet-wraithblade","jagged-steel"],["dread-axe","hunters-chain-sickle"],"Token of Pursuit, Reflex Device","Zambaklarla gardı kır, Jagged Steel'e geç, Blood Blade ve Rampage ile bitir."],
["Sadece blok","Parry istemeyenler",["tianxuan-bronze-sword","outlaw-warblade"],["bastion","inanis-radiant-fan"],"Shenji's Ring, Brass Chest Guard","Her şeyi blokla, neredeyse hiç Sha-Chi harcama, kılıç dalgasıyla karşılık ver."],
["Hücum döngüsü","Hareketli oyuncular",["armybreaker","wild-oriole-sword"],["bashpole","hunters-chain-sickle"],"Miraculous Scabbard, Dance Fan","Oriole ile işaretle, Armybreaker'a geçip hücum et, Sha-Chi bitince yine değiştir."],
["Vur ve iyileş","Uzun dövüşler",["outlaw-warblade","wooden-sanguine"],["wolfjaw","inanis-radiant-fan"],"Ancient Armor Fragment, Mother's Talisman","Hasarı göze al, hafif saldırılarla geri kazan. Puppet'lara karşı silah değiştir."],
["Ordu kur","Yalnız kalmak istemeyenler",["shadowless-edge","jagged-steel"],["puppeteers-bell","swordsmans-summon"],"Nuo Mask, Fine Thread, A Puppet's Wooden Heart","Gölgeni çağır, kuklaları çağır, düşmanın dikkati dağılınca arkadan gir."],
["Dondur ve patlat","Element sevenler",["whiteshadow","blazing-edge"],["you-loongs-deluge","tiger-cannon"],"Feather Fan Plume, Acolyte Icicle","Islat, Frosthowl ile dondur, Sunderflame ya da topla parçala."]
];
const SOZLUK = [
["Sha-Chi","Hem saldırı hem savunma enerjin. Düşmanda da var, biterse gardı kırılır."],["Sha-Chi Essence","Power Surge için dolan ayrı güç. Parry ve ağır saldırıyla birikir."],["Power Surge","[L2] ile silahın büyük hamlesi. 1 Essence."],["Zero State","3 Essence harcayarak girilen özel hal. Tuşunu oyun içi istem gösterir."],["Phantom Edge","Hayalet Silah. [R2] ile kullanılan ikincil silahlar."],["Remnant Spark","Hayalet Silahların harcadığı kıvılcım."],["Remnant Dust","Para ve deneyim. Düşmanlar yeniden doğmadığı için sınırlı."],["Guard Break","Gard kırma. Sha-Chi'si biten düşman bloklayamaz, [O] ile infaz edilebilir."],["Ghoststep","Doğru parry ya da kaçınmada düşmanın arkasına geçiş."],["Soul Tempering","Ruh tavlama. Silaha kalıcı yeni bir özellik ekler."],["Bell","Çan. Can ve ilaç doldurur, diriliş noktandır."],["Tale","Yan hikâye. Mor simgeliler birbirine bağlıdır ve kaçabilir."],["Puppet / Golden Body / Phantom Body","Kanama ve can çalmanın işlemediği düşman türleri."],["Reforge Talisman","Silahı 1. seviyeye indirir, malzemenin tamamını iade eder. Ana silah ve Hayalet Silah için ayrı çeşidi vardır."]
];
// karakter ve boss adı -> gorsel/kisi dosyası
const YUZ = {"Soul": "soul", "Zuo Shang": "zuo-shang", "Mu Tianmiao": "mu-tianmiao", "Mu Xiaokui": "mu-xiaokui", "Flesh Sculptor": "the-flesh-sculptor", "Lei Dang": "lei-dang", "Chang Hong": "chang-hong", "Yu'er": "yuer", "Leng Tu": "leng-tu", "Jagged Steel, the Frenzied Brute": "jagged-steel", "Peng Meng, the Axemaster": "peng-meng", "Hua, Deadly Betrothed": "hua", "The Hunt": "the-hunt", "Hua Qianxiao, the Sword Fanatic": "hua-qianxiao", "Jing Ye, the Outlaw": "jing-ye", "Stone Hand Iron Fever": "iron-fever", "Bai Chilian, Lady of the Twin Serpents": "bai-chilian", "Zhuo Bi, the Gatekeeper": "zhuo-bi", "Master Bi Yuan": "master-bi-yuan", "Master Bi Hai": "master-bi-hai", "Dusk, the Puppeteer": "dusk", "Blaze, Shadow Warden Captain": "blaze", "Wu Xuan, the Fallen General": "wu-xuan", "Gu Wanyue, the Wailing Wraith": "gu-wanyue", "Chang Hong, the Thunder Spear": "chang-hong", "Flame, Lion Dance Grandmaster": "flame", "Wan Jun, the Coppermaul": "wan-jun", "Red, the Mysterious Swordswoman": "red", "Chief Disciple of the Seven-Stars": "seven-star-chief-disciple", "Wu Lengshuang, the Soft Sword": "wu-lengshuang", "Grief-Stricken Jin": "jin", "One-Eyed Archer": "one-eyed-archer", "Yan Qiansui, the Zither Maiden": "yan-qiansui", "Blizzard Blademaster": "blizzard-blademaster", "Iron Butcher, the Frenzied Brute": "iron-butcher", "Bi Feng, Giant Saber Commander": "bi-feng", "Kui Yanyan, the Deranged": "kui-yanyan", "Huangxing, the Kunlun Renegade": "huangxing", "The Puppet Scavenger ve Acolyte Hansui": "the-puppet-scavenger", "Lei Dang, the Order's Envoy": "lei-dang", "Mo Yuan, Leader of the Bastion of Mo": "mo-yuan", "The Crusher and the Saw": "the-crusher", "Leng Tu, Herald of the Veil": "leng-tu", "Meng Hua": "meng-hua"};
// gorsel/<ad>.webp tablolarındaki sıra, satır başına 10 görsel
const TABLO = {"aks":["a-puppets-wooden-heart","acolyte-icicle","acolyte-whisk","agarwood-prayer-beads","ancient-armor-fragment","arrowward","auspicious-lion-fireball","baishan-writ","battle-wraps","battleforged","blessed-jade-pendant","boulderguard","brass-chest-guard","broken-vessel","calming-gourd","cavalrybane","chaos-ring","congeal-talisman","counterstrike-bracers","crimson-resolve","crude-radiant-heart","dance-fan","deathlock","desperate-stand","executioners-headscarf","feather-fan-plume","fine-thread","flameward","formless-divine-mirror","frostward","guardian-idol","hunters-insight","jewels-knot","lingrans-pendant","livingwood-talisman","manor-medicine-pot","medicine-case","miraculous-scabbard","mothers-talisman","nameless-thumb-ring","nuo-mask","preservation-jar","quick-hand-might","quick-hand-pair","quick-hand-pendant","reflex-device","remnant-spark-cage","remnant-spark-cube","resonance-talisman","rouge-box","seal-of-dugu","sha-chi-headscarf","sharpshooters-eye","shenjis-ring","shieldbreaker-talisman","silent-wrap","snow-and-blood","talisman-of-despair","thundermoon-lantern","thunderward","token-of-pursuit","treasure-basin","twin-fish-pendant","ultimate-talisman","venom-pouch","wraith-mask"],"malzeme":["alloyed-scythe-blade","alloyed-steel","baishan-headband","bastion-of-mo-mask","blazing-lion-head","blood-oath-dagger","border-banner","border-poems","boys-worn-outfit","broken-long-body","bronze-essence","chaos-twin-daggers","craftsmans-tool-kit","dancers-ribbon","embroidered-shoes","enhanced-chainsaw","everlasting-flame","eye-of-insight","fanatics-obsession","flaming-grip","golden-ammunition","heel-reinforcement-part","heralds-lingering-threads","heros-courage","high-power-pump","honed-blacksteel","iron-butcher-mask","jade-mask","kuye-temple-sutra","maintenance-oil","old-wooden-comb","pigeon-feed","plain-sword-tassel","primordial-chaos-vessel","quick-hands-manual","reinforced-bowstring","restored-ritual-cauldron","rules-of-the-blackwater-crew","serpents-memory","six-paths-warrant","song-of-parting","statue-of-the-loyal-hero","supreme-order-token","the-ladys-crown","thunder-core","violet-blossom","worldbreaker-fist"],"kisi":["bai-chilian","bi-feng","blaze","blizzard-blademaster","chang-hong","dusk","flame","gu-wanyue","hua-qianxiao","hua","huangxing","iron-butcher","iron-fever","jagged-steel","jin","jing-ye","kui-yanyan","lei-dang","leng-tu","master-bi-hai","master-bi-yuan","meng-hua","mo-yuan","mu-tianmiao","mu-xiaokui","one-eyed-archer","peng-meng","red","seven-star-chief-disciple","soul","the-crusher","the-flesh-sculptor","the-hunt","the-puppet-scavenger","wan-jun","wu-lengshuang","wu-xuan","yan-qiansui","yuer","zhuo-bi","zuo-shang"]};
// boss portreleri: gorsel/boss/<ad>.webp
const BOSSRES = {"Jagged Steel, the Frenzied Brute": "mobman-elite-sword", "Peng Meng, the Axemaster": "pengmeng-axe", "Aberrant Three-Faced Puppet": "yucong-firsttime", "Hua, Deadly Betrothed": "ahua-guitoudao", "The Hunt": "hookman-p2", "Gold-Masked One (1/5)": "motian-longzhu-01", "Hua Qianxiao, the Sword Fanatic": "huaqianxiao", "Jing Ye, the Outlaw": "jingye", "Stone Hand Iron Fever": "luanshi", "Gold-Masked One (2/5)": "motian-longzhu-01", "Bai Chilian, Lady of the Twin Serpents": "chilian", "Yucong, No. 34 Twisted Puppet": "yucong-p1", "Zhuo Bi, the Gatekeeper": "zhuobi", "Master Bi Yuan": "biyuan", "Master Bi Hai": "canqu-bihai", "Dusk, the Puppeteer": "danghui", "Yuzan, No. 3 Musician Puppet": "femalevessel-yuzan", "Mu Xiaokui": "muxiaokui", "Acolyte Yanru": "qishu-huo", "Blaze, Shadow Warden Captain": "guichai-red", "Cavalrybane, Elite Shadow Warden": "guichai-yellow-modao", "Wu Xuan, the Fallen General": "wuxuan", "Gu Wanyue, the Wailing Wraith": "guwanyue", "Xie Qiudong, the Divine Healer": "maddoctor-elite", "Chang Hong, the Thunder Spear": "changhong-spear", "You Loong, Leader of the Blackwater Crew": "youlong-secondbrother", "Acolyte Lei Ting": "qishu-lei", "Soulclaimer, Elite Shadow Warden": "guichai-yellow-shuanggou", "Zhu Yuan, the Searing Blade": "huodaoduizhang", "Corpse-Eating Xue": "xiaoxue", "Wan Jun, the Coppermaul": "wanjun-jingua", "Red, the Mysterious Swordswoman": "emei-sword-top", "Chief Disciple of the Seven-Stars": "huashan-blue", "Wu Lengshuang, the Soft Sword": "wulengshuang", "Yubi, No. 21 Swordfighter Puppet": "yubi", "Grief-Stricken Jin": "huashan-redtroop-bigbro", "One-Eyed Archer": "duyanboss", "You Loong, the Frenzied": "youlong-harpoon", "Yan Qiansui, the Zither Maiden": "yanqiansui", "Heartpiercer, Elite Shadow Warden": "guichai-cyan-shuangyue", "Acolyte Guhe": "qishu-du", "Gold-Masked One (3/5)": "motian-longzhu-01", "Gold-Masked One (4/5)": "motian-longzhu-01", "Blizzard Blademaster": "fengxuedaoke", "Iron Butcher, the Frenzied Brute": "mobman-elite", "Bi Feng, Giant Saber Commander": "greatblademan", "Kui Yanyan, the Deranged": "yanyan-club", "Jade-Face": "jademaskman", "Huangxing, the Kunlun Renegade": "mboss", "Yuding, No. 12 Crescent Blade Puppet": "femalevessel-yuding", "Qiu Feng, the Crimson Boneblade": "yingmei-redshadowboneblade", "Mo Yuan, Leader of the Bastion of Mo": "motian", "The Crusher and the Saw": "powerman", "Leng Tu, Herald of the Veil": "lengtu", "Meng Hua": "menghua", "Zuo Shang": "zuoshang-p2", "Flame, Lion Dance Grandmaster": "liondancer", "The Puppet Scavenger ve Acolyte Hansui": "scavenger", "Lei Dang, the Order's Envoy": "leidang"};
