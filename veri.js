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

// Boss taktikleri. s: saldırılar [tür, ad, ne yapmalı, parlamadan vuruşa saniye]; tür: m mavi, k kırmızı, s kara, n parlamasız. "~" ile başlayan satır tek rehbere dayanır.
// z zayıf, d dirençli, b bağışık, en element notu, v ne zaman vurulur, a aşamalar, sil önerilen silahlar [kimlik, neden, sonradan mı], ak aksesuar ve ilaç, u uyarı, k kaynak sayfaları
const MASKE = {
  o: "Normal vuruşların ona işlemez. Maviyi parry'le, kırmızıdan kusursuz kaç, Sha-Chi çubuğu boşalınca iki üç kez vurup geri çekil.", b: ["Kaos"],
  s: [["m","Mavi saldırılar","Parry'le. Açık yaratmanın iki yolundan biri bu."],["k","Tutma","Bloklanmaz ve büyük can götürür. Hareketini öğren, kaç."],["k","Kombo ortasında yana açılma","~Geri çekil, ardından kırmızı gelir."],["n","Uzaktan kılıç dalgaları","~Blokla. Yaklaşınca gelen mavi hücumu parry'le."]],
  v: ["Sha-Chi çubuğu boşalıp sersemlediğinde. Öncesinde vurmak boşa gider."],
  sil: [["dread-axe","Gardını kırmaya yarar"],["sanguine-twin","Parry'den sonraki kısa açığa sığar"]], ak: [["Reflex Device","Parry ve kaçınma penceresini genişletir"]],
  k: { m: "the-gold-masked-one", k: "mo-yuan", g: "long-pillars-gold-masked-one-guide-phantom-blade-zero", p: 1, w: 1, r: 1 }
};
const TAKTIK = {
"Jagged Steel, the Frenzied Brute": {
  o: "Dövüş dersi gibi tasarlanmış. Ekrandaki parry ve kaçınma yönergelerini uygula, sürekli bloklamaya güvenme.", z: ["Zehir","Yıldırım"],
  s: [["m","Üç vuruşluk pala kombosu","Son vuruşu mavi parlar, onu parry'le.",.41],["k","Beş vuruşluk kombo","Son vuruştan kaç.",.73],["k","Çılgın kesikler","Canı yarıya inince ekler. Altı vuruşun hepsinden uzak dur.",.46],["n","Kanatan vuruşlar","Bloklarsan kanama birikir, parry birikmesini engeller."]],
  v: ["Geniş savuruşlarının hemen ardından.","Sersemlediği an infaz et."], a: ["Canı %50'nin altına inince saldırılarına yenisi eklenir."],
  sil: [["sanguine-twin","Savuruş aralarına hızlı vuruş sığdırır"],["flying-dagger","Zehir zayıflığını kullanır"],["thunder-spear","Yıldırım zayıflığını kullanır"]],
  k: { m: "jagged-steel-the-frenzied-brute", k: "chikuang-baotu-cangang", g: "jagged-steel-boss-phantom-blade-zero", r: 1 } },
"Peng Meng, the Axemaster": {
  o: "Kara parlamalı saldırılar ilk kez burada çıkar. Bloklarsan ya da parry'lersen Sha-Chi'n bir anda boşalır, onlardan hep kaç.", z: ["Zehir","Kanama"], d: ["Ateş","Buz","Yıldırım","Su"],
  s: [["s","Kara parlama","Üstüne düz hücum eder ya da sırtını dönüp yere vurur. Kaç."],["k","Tutma","En tehlikeli saldırısı. Elini kapatmadan hemen önce kaç.",.56],["m","Omuz atarak giden kombo","Son vuruşu parry'le.",.44],["m","Ayağını yere vurması","Hemen ardından gelen parlama mavidir, parry'le.",.39],["n","Kükreyip tepinme","~Çevresini döver, geri çekil."]],
  v: ["~İki elli vuruşundan ve dirsek hücumundan sonra.","Sha-Chi'si çok dayanıklı. Gardını kırmayı beklerken kanama ya da zehir biriktir, kırılınca yüklen."],
  sil: [["sanguine-twin","Önce bununla Sha-Chi'sini düşür"],["jagged-steel","Gardı kırılınca buna geç, kanama zayıf noktası"],["flying-dagger","Zehir zayıflığını kullanır"]],
  k: { m: "peng-meng-the-axemaster", k: "peng-meng", g: "peng-meng-axemaster-boss-phantom-blade-zero", w: 1, r: 1 } },
"Aberrant Three-Faced Puppet": {
  d1: 1, o: "Bulunduğu yere göre fazla güçlü, 15. seviye civarı bir dövüş. Village of Lu'yu bitirip dönmek en rahatı.", z: ["Ateş","Yıldırım"], d: ["Buz","Su"], b: ["Zehir","Kanama"],
  s: [["n","Işınlanma","~Havada bir yarık açılınca gardını al ya da parry'le, vuruş oradan gelir."],["n","Yakın mesafe alan saldırısı","~En tehlikeli hareketi. Hazırlığını görünce kaç."],["m","Mavi parlayanlar","~Parry'le, Sha-Chi'si erir."]],
  v: ["~Uzun kombolarının sonunda.","Oyun verisine göre parry onun Sha-Chi'sini %40 az eritir, gardını kombolarla kır."],
  sil: [["fire-meteor","Ateş en büyük zayıflığı"],["thunder-spear","Yıldırım da işler"],["dread-axe","Gardını kırmaya yarar"]],
  k: { m: "aberrant-three-faced-puppet", g: "aberrant-three-faced-puppet-guide-phantom-blade-zero", p: 1, w: 1, r: 1 } },
"Hua, Deadly Betrothed": {
  o: "Yere bıraktığı çiçeklerin içinde durma, dövüş boyunca hareket et.", z: ["Ateş","Yıldırım"], d: ["Buz","Su"], b: ["Zehir","Kanama"],
  s: [["m","Çiçekli büyük kılıç kombosu","Mavi parlayan vuruşu parry'le. Süre çok kısa.",.26],["m","Dönerek saplama","Parry'le.",.3],["k","Kesip tutma","En ağır saldırısı, çoğu zaman ışınlandıktan sonra gelir. Kaç.",.53],["n","Çiçekler","Yavaşlatır ya da sersemletir, kırmızıları gecikmeyle patlar. Alanından çık."]],
  v: ["Işınlanıp yeniden belirdiği an.","Kırmızı çiçekleri bıraktıktan sonra."], u: ["Bir kukla olduğu için Jagged Steel'in kanaması ona işlemez."],
  sil: [["sanguine-twin","Hızlı, yanında Sanguine ile dönüşümlü"],["dread-axe","İlk kademe şarjı onu yere serer"],["fire-meteor","Ateş en büyük zayıflığı"]],
  k: { m: "hua-deadly-betrothed", k: "hua-deadly-betrothed", g: "hua-deadly-betrothed-guide-phantom-blade-zero", p: 1, w: 1, r: 1 } },
"The Hunt": {
  o: "Çok hızlı ve bütün alanı kullanır. Kombosunun son vuruşunu parry'leyip orada karşılık ver.", z: ["Yıldırım"], d: ["Ateş","Zehir","Kanama"],
  s: [["m","Havadan gelen saldırı","Havadaysa mavi geliyordur, parry'le.",.4],["m","Sekiz vuruşluk kanca kombosu","İkinci aşamada. Mavi vuruşu parry'le.",.33],["k","Zincirle çekip tutma","Kaç.",.51],["k","Dört kollu saplama","İkinci aşamada. Kaç.",.51],["n","Kasırga","Uzaklaş, içinde kalma."]],
  v: ["Yere, yanına indiğinde.","Parry'lediğin son vuruşun ardından."], a: ["İki aşama var. İkincisinde sırtından iki kol daha açılır, komboları uzar.","~İkinci aşamada ölürsen dövüş oradan devam eder."],
  sil: [["sanguine-twin","Kısa açıklara sığacak kadar hızlı"],["dread-axe","Gardını kırmaya yarar"],["thunder-spear","Tek zayıflığı yıldırım"]],
  k: { m: "the-hunt-sixfold-scythe", k: "the-hunt", g: "the-hunt-boss-phantom-blade-zero", p: 1, r: 1 } },
"Gold-Masked One (1/5)": MASKE,
"Hua Qianxiao, the Sword Fanatic": {
  o: "Durup içki içtiğinde geri çekil. Çevresindeki kalkan düşünce saldır.", z: ["Yıldırım"], d: ["Zehir","Su","Kanama"],
  s: [["k","Sarhoş numarasıyla tutma","Kaç, arkan dönük kalmasın.",.56],["k","Yana dönüp savurma","Ardından kırmızı vuruş gelir, kusursuz kaç."],["n","Yerde dönme","Patlamadan önce alanından çık."],["n","Havadan fırlattığı kılıçlar","~Blokla."]],
  v: ["İçkiyle kazandığı kalkan düştüğünde ya da kırıldığında sersemler, en büyük açık bu."],
  sil: [["dread-axe","Tam şarjı içki kalkanını kırar"],["scarlet-wraithblade","Parry ya da kaçınma sonrası ağır vuruş"],["thunder-spear","Tek zayıflığı yıldırım"]],
  k: { m: "hua-qianxiao-the-sword-fanatic", k: "hua-qianxiao", g: "hua-qianxiao-guide-phantom-blade-zero", p: 1, w: 1, r: 1 } },
"Jing Ye, the Outlaw": {
  o: "Önce at üstünde, sonra dikenli kalkanla yaya dövüşür. Kalkanı Dread Axe ile kır, gerisi kolaylaşır.", z: ["Buz","Yıldırım"], d: ["Ateş","Zehir","Kanama"],
  s: [["m","Sıçrayıp yarma","Duman atıp sıçradığında parlamaya bak. Maviyse parry'le, karaysa kaç.",.46],["m","Saplamalı pala kombosu","Mavi vuruşu parry'le.",.58],["k","Ağır çift yarma","Kaç.",.43],["n","At üstünden attıkları","~Bloklarsan kanatır, kaç."]],
  v: ["Kalkanı kırıldığı anda.","~Kalkan gittikten sonraki kılıç aşamasında hareketleri en okunaklı."], a: ["Canı yarıya inene kadar at üstünde, sonra yaya ve kalkanlı."],
  u: ["Dikenli kalkana normal silahla vurursan hasar sana döner.","Yenmeden önce Yu'er'in Apprentice Healer görevini bitir, yoksa görev kapanır."],
  sil: [["dread-axe","Şarjlı vuruşu kalkanı parçalar"],["iron-gauntlets","Kalkan ve gard kırar"],["thunder-spear","Yıldırım zayıflığını kullanır"]], ak: [["Shieldbreaker Talisman","Kalkana daha çok hasar, dikenden daha az"],["Cavalrybane","Atlıyken daha çok hasar verirsin"]],
  k: { m: "jing-ye-the-outlaw", k: "jing-ye", g: "jing-ye-the-outlaw-guide-phantom-blade-zero", p: 1, r: 1 } },
"Stone Hand Iron Fever": {
  o: "Hareketleri okunaklıdır. Komboyu blokla, renkli son vuruşu bekle, sonra karşılık ver.", z: ["Buz"], d: ["Ateş","Yıldırım","Su"],
  s: [["m","Uçan pençe kombosu","Son vuruşu parry'le. Süre çok kısa.",.25],["m","Koşarak tekme serisi","Parry'le.",.27],["k","Sıçrayıp pençeyle tepme","Uzun kombonun kırmızı bitiricisi, kaç.",.42],["k","Hücum edip fırlatma","Tutma, bloklanmaz. Kaç.",.51]],
  v: ["~Havadan dalıp iki eliyle vurduktan sonra.","Kendi komboları da Sha-Chi'sini eritir. Boşalana kadar blokla, sersemleyince yüklen."], a: ["Dövüşün ilerleyen kısmında öfkelenir, kırmızı bitiriciler sıklaşır."],
  sil: [["outlaw-warblade","Bloktan sızan hasarı vurarak geri kazandırır"],["dread-axe","Kombosunu yarıda keser"],["flying-dagger","Menzilli saldırısı yok, uzaktan yıpratabilirsin"]],
  k: { m: "stone-hand-iron-fever", g: "stone-hand-boss-phantom-blade-zero", x: "stone-hand-iron-fever", p: 1, w: 1, r: 1 } },
"Gold-Masked One (2/5)": { ...MASKE, s: [["s","Ekranı siyah beyaza çeviren saldırı","Bu sınavda eklenir. Bloklarsan Sha-Chi'n boşalır, hep kaç."], ...MASKE.s], u: ["Sha-Chi'n biterse silah değiştir, değişim çubuğu doldurur."] },
"Bai Chilian, Lady of the Twin Serpents": {
  o: "Dövüşten önce Mirrorwood'daki altı Memory Flower'ı topla. İkinci aşamada bir müttefik yardıma gelir.", z: ["Ateş","Buz","Kanama"], d: ["Yıldırım"],
  s: [["m","Hücumlu saplama","Üstüne gelirken parry'le."],["k","Havadan kırmızı vuruş","İkinci aşamada. Kilidi açarsan parlamayı daha rahat görürsün. Kaç."],["s","Kara auralı saldırı","Uzun süre kaybolduktan sonra gelir ve Sha-Chi emer. Bloklama, kaç."],["n","Arkana ışınlanma","Dön ve blokla, ikinci vuruştan sonra karşılık ver."]],
  v: ["Arkana ışınlanıp vurduktan hemen sonra.","~İkinci aşamanın başındaki hamleyi parry'lersen dövüşün en büyük açığı doğar."], a: ["İkinci aşamada çoğunlukla havadadır. Dört büyük yılanı yok et ki yere insin."],
  u: ["Onu yenmek bölgedeki bazı yan görevleri kapatır: A Healer's Mercy, Festering Secret, Purge the Sect, Honor Among Thieves."],
  sil: [["outlaw-warblade","Şarjı kesilmez, vurdukça iyileştirir"],["jagged-steel","Kanama zayıf noktası"],["flying-dagger","Havadayken ona ulaşır"]], ak: [["Reflex Device","Parry penceresini genişletir"]],
  k: { m: "bai-chilian-the-sacrificial-serpent", k: "bai-chilian", g: "bai-chilian-guide-phantom-blade-zero", x: "bai-chilian", p: 1, w: 1, r: 1 } },
"Yucong, No. 34 Twisted Puppet": {
  d1: 1, o: "Üç yüzü sırayla gelir: çelik, buz ve kaos. Kaos yüzünde ateşi bırak.", z: ["Ateş","Yıldırım"], d: ["Buz","Su"], b: ["Zehir","Kanama"], en: "Kaos yüzü ateşe çok dirençli, yıldırım üç yüze de işler.",
  s: [["m","Çelik yüz: yakın dönüş ve portaldan düşüş","~Parry'le. Çıkacağı yere dön."],["m","Buz yüz: mavi vuruşlar","~Parry'le."],["n","Buz yüz: beyaz patlama","~Alanından çık, donarsan savunmasız kalırsın."],["s","Kaos yüz: mor dalga ve sütunlar","~Uzağa erişir, her birinden kaç."]],
  v: ["~Yüz değiştirirken, kukla yeniden birleştiği anda."],
  sil: [["blazing-edge","Çelik ve buz yüzünde. Kuşanmış olmazsan gizli silah düşmez"],["baishan-stormswords","Kaos yüzünde yıldırıma geç"],["thunder-spear","Yıldırım, üç yüze de işler"]], ak: [["Frostward","Üşütmeyi ve donmayı azaltır"]],
  k: { m: "yucong-no-34-twisted-puppet", k: "four-great-puppets", g: "yucong-twisted-puppet-guide-phantom-blade-zero", w: 1, r: 1 } },
"Zhuo Bi, the Gatekeeper": {
  o: "Kalkanının önüne vurma. Sha-Chi'sini boşalt, sersemleyince infaz et. Her infaz canının yaklaşık dörtte birini alır.", z: ["Yıldırım","Buz"], d: ["Ateş","Su","Zehir"], b: ["Kanama"],
  s: [["m","Elinin tersiyle kalkan darbesi","Parry'le.",.37],["m","Altı vuruşluk kalkan kombosu","Parry'le, sonunda karşılık ver.",.58],["k","Kalkanı çevirip tutma","Kaç.",.35],["k","Kalkanla sıçrayıp ezme","Kaç, bloklarsan gardın kırılır.",.55],["n","Geri sıçrayıp yolladığı ses dalgası","~Çok hızlıdır, blokla."]],
  v: ["Yere vurduktan sonra yanına ya da arkasına geç ve vur."],
  sil: [["dread-axe","Kalkanlı düşmanı en hızlı sersemleten"],["iron-gauntlets","Gardını kırar"],["scarlet-wraithblade","Ağır vuruşları daha erken sersemletir"]], ak: [["Shieldbreaker Talisman","Kalkana daha çok hasar"],["Resonance Talisman","Daha fazla Sha-Chi"]],
  k: { m: "zhuo-bi-the-gatekeeper", k: "zhuobi", g: "zhuo-bi-boss-phantom-blade-zero", p: 1, r: 1 } },
"Master Bi Yuan": {
  o: "Yakınında kal, uzaktan kılıç fırlatır. Savunma duruşundayken vurma.", z: ["Ateş","Zehir"], d: ["Yıldırım"],
  s: [["m","Gecikmeli yarma","Parry'le, acele etme.",.35],["k","Sıçrayıp yarma","Kaç.",.65],["s","Kara işaretli aldatma","Sha-Chi emer. Kaç, ardından gelen vuruşu parry'le."],["n","Savunma duruşu","Vurursan karşılık yersin, bırakmasını bekle."]],
  v: ["Savunma duruşunu bıraktığı anda.","Gardına vurmak Sha-Chi'sini neredeyse hiç eritmez, gardı inikken saldır."],
  sil: [["flying-dagger","Zehir zayıflığını kullanır"],["white-serpent-crimson-viper","Kısa açıklara sığacak kadar hızlı"],["fire-meteor","Ateş zayıflığını kullanır"]],
  k: { m: "master-bi-yuan-of-the-tianxuan-sect", k: "master-bi-yuan", g: "bi-yuan-and-bi-hai-phantom-blade-zero", p: 1, r: 1 } },
"Master Bi Hai": {
  o: "Altın çanın altına girince üç Tunç Adam çağırır. Üçünü de yok etmeden çan kalkmaz.", z: ["Ateş","Zehir"], d: ["Yıldırım"],
  s: [["k","Kükreyen şok dalgası","Hızlı vuruşların ardından gelir. Bloklanmaz, geri çekil ya da kusursuz kaç.",1.05],["n","Tunç Adamlar","Taş derilerini kalkan kıran bir silahla kır."]],
  v: ["Tunç Adamlar düşüp çandan çıktığında."],
  sil: [["iron-gauntlets","Tunç Adamların derisini kırar"],["dread-axe","Aynı iş için ikinci seçenek"],["flying-dagger","Zehir zayıflığını kullanır"]],
  k: { m: "master-bi-hai-of-kuye-temple", k: "master-bi-hai", g: "bi-yuan-and-bi-hai-phantom-blade-zero", p: 1, r: 1 } },
"Dusk, the Puppeteer": {
  o: "Önce çağırdığı kuklaları temizle. Onlara verdiğin hasar onu da yaralar.", d: ["Yıldırım"],
  s: [["n","Dev eller","Parmaklar havada durunca kaç."],["k","Üç kuklayla saldırı","Çağırdığı kuklalar birlikte saldırır, kaç.",.77],["m","Dönüşlü geri çekilme kombosu","Dönüşleri blokla, mavi bitiriciyi parry'le.",.42],["k","Altı vuruşluk savrulma","Kaç.",.55],["k","Dört vuruşluk karşı kombo","Kaç.",.47],["n","Takip eden mermiler","Blokla ya da yana kaç."]],
  v: ["~Çağırdıklarını düşürüp yanına ulaştığında, beklemeden."], a: ["Canı yarı civarındayken kopyasını çıkarır. İki gözü de kırmızı olan yansımadır."], en: "Bilinen bir zayıflığı yok.",
  sil: [["scarlet-wraithblade","Geniş savuruşu kukla grubunu toplar"],["outlaw-warblade","Grup içinde can kazandırır"],["bastion","Mermileri durdurur"]],
  k: { m: "dusk-the-puppeteer", k: "dusk-the-puppeteer", g: "dusk-the-puppeteer-guide-phantom-blade-zero", p: 1, r: 1 } },
"Yuzan, No. 3 Musician Puppet": {
  o: "Mavi ses bıçaklarını parry'le, kendisine geri dönüp onu sersemletirler.", z: ["Ateş","Yıldırım"], d: ["Buz","Su"], b: ["Zehir","Kanama"],
  s: [["m","Mavi ses bıçakları","Parry'le.",.54],["m","Beyaz küreler","Parry'le, hasar ona döner."],["k","Kırmızı ses bıçakları","Pipa kırmızı parlayınca hazırlan, isabetten hemen önce kaç.",.54],["k","Pipayla hücum","Kaç.",.54],["n","Toplanan büyük küreler","Alanından hemen çık, yakalarsa ölümcül olabilir. Arenanın kenarı en güvenli yer."]],
  v: ["Geri yolladığın bıçaklarla sersemlediğinde yaklaşıp komboyu yap."], a: ["~Dövüş ilerleyince seni çeken bir küre çağırır. Çekimin tersine hareket et."],
  sil: [["white-serpent-crimson-viper","Kısa sersemleme anına sığar"],["bastion","Mermileri durdurur"],["fire-meteor","Ateş en büyük zayıflığı"]],
  k: { m: "yuzan-no-3-musician-puppet", k: "four-great-puppets", g: "yuzan-musician-puppet-phantom-blade-zero", p: 1, r: 1 } },
"Mu Xiaokui": {
  o: "Yakınında dur ve sıçradığında parry'ye hazırlan. Beş kırmızı kurdeleyi topladıysan gizli bir üçüncü aşama açılır.", en: "Mu Xiaokui'nin zayıflığı yok. Gizli aşamadaki Jade Dancer yıldırım ve buza zayıf, ateşe dirençli.",
  s: [["m","Sıçrayışlı kılıç kombosu","Sıçraması mavi demektir, parry'le.",.38],["k","Geri çekilirken kesik dalgası","En tehlikeli saldırısı, tepki süresi çok kısa. Hazırlığını öğrenip kaç.",.13],["k","Çift kılıçla tutma","Kaç.",.25],["k","Kaybolup dönme","Kırmızı dalgalardan sonra kaybolur, dönüşünde kusursuz kaç."],["k","Kırmızı mavi kılıç sarmalı","İkinci aşamada. Biter bitmez kırmızı gelir.",.45]],
  v: ["Sersemlediğinde infaz et.","Parry onun Sha-Chi'sini %40 az eritir, gardını kombolarla kır. Gizli aşamadaki iki korumada ise parry iki kat etkili."],
  a: ["İkinci aşamada Queen of Iron and Jade olur, yumruk komboları ekler.","Gizli üçüncü aşamada Iron Fiend ve Jade Dancer birlikte gelir. Önce Iron Fiend'i indir.","~İkilinin ortak üç vuruşunda ilk ikisini blokla, mavi üçüncüyü parry'le. Jade Dancer'ın kırmızı tekmesi tutmadır, kaç."],
  sil: [["white-serpent-crimson-viper","İki üç hızlı vuruş, sonra geri çekilme"],["outlaw-warblade","Vurdukça iyileştirir"],["puppeteers-bell","İyileşirken dikkatini dağıtır"]],
  k: { m: "mu-xiaokui-young-mistress-of-the-order", k: "mu-xiaokui", g: "mu-xiaokui-guide-phantom-blade-zero", p: 1, w: 1, r: 1 } },
"Acolyte Yanru": {
  o: "Dibinden ayrılma, yanında ya da arkasında kal. Yakındayken büyü yapmakta zorlanır.", z: ["Buz","Su"], d: ["Zehir"], b: ["Ateş"],
  s: [["n","Ateş topu yağmuru","Parry'le, toplar ona geri döner."],["k","Ateş halkası","Son anda kaç."],["n","Alev püskürtme","Yavaş döner. Yana kayıp sırtına vur."],["n","Büyük ateş topu","Bloklama, yana kaç."]],
  v: ["Uçmak ya da büyü yapmak için durup enerji topladığında. Vurursan yarıda kesilir."],
  sil: [["dread-axe","Enerji toplarken gardını kırar"],["flying-dagger","Büyüsünü uzaktan keser"],["you-loongs-deluge","Su zayıflığını kullanır"]], ak: [["Flameward","Ateş hasarını ve yanmayı yarıya indirir"]],
  k: { m: "acolyte-yanru", k: "four-acolytes", g: "acolyte-yanru-phantom-blade-zero", x: "acolyte-yanru", p: 1, r: 1 } },
"Blaze, Shadow Warden Captain": {
  o: "Dövüşten önce Flameward tak, ateş hasarını ve yanmayı yarıya indirir.", z: ["Ateş"], d: ["Yıldırım"], b: ["Kaos"], en: "Ateş zayıflığı ilk aşama için. Oyun verisine göre ikinci biçimi ateşe bağışık.",
  s: [["n","Zincirli çekiç fırlatma","Uzaktan gelir. ~İlkini blokla, ikincisini parry'le."],["k","Çekiç fırtınası","İkinci aşamada, dönüşün ardından gelir. Kaç.",.57],["k","Yanan tutuş","İkinci aşamada. Bloklanmaz, kaç."],["s","Meteorlu sıçrayış","Sıçrayınca alandan çık."],["n","Havaya attığı ateş halkası","Düşeceği yerden hemen ayrıl."]],
  v: ["~Mavi parlayan kombosunu sonuna kadar parry'ledikten sonra.","~Alev süpürmesinin bitiricisinden sonra."], a: ["İlk aşamada yardımcı çağırır, önce onları temizle.","İkinci aşamada başını kaybeder, yeşil alev ve zehir kullanır."],
  sil: [["wild-oriole-sword","Orta mesafeden kılıç dalgası yollar"],["outlaw-warblade","Vurdukça iyileştirir"],["blazing-edge","Yalnızca ilk aşamada işe yarar"]], ak: [["Flameward","Ateş hasarı ve yanma yarıya iner"],["Preservation Jar","İkinci aşamadaki zehre karşı"]],
  k: { m: "blaze-shadow-warden-captain", k: "blaze-shadow-warden", g: "blaze-boss-phantom-blade-zero", p: 1, w: 1, r: 1 } },
"Cavalrybane, Elite Shadow Warden": {
  o: "Az saldırısı var ve çoğu mavi. Acele etme, parry'yi bekle.", z: ["Ateş"], d: ["Yıldırım"],
  s: [["m","Havada dönüş","İnerken parry'le."],["m","Tepeden ağır yarma","Kombosunun bitiricisi, parry'le."],["k","Çift vuruş","Bloklanmaz, kaç."],["s","Hücum sonrası tekme","Hücumu blokla, tekmeden kaç. Tekme Sha-Chi'ni boşaltır."]],
  v: ["Parry'lediğin yarmadan ve kaçtığın tekmeden sonra."],
  sil: [["fire-meteor","Tek zayıflığı ateş"],["wild-oriole-sword","Mesafeni koruyup dalga yollarsın"],["dread-axe","Gardını kırmaya yarar"]],
  k: { m: "cavalrybane-elite-shadow-warden", k: "three-elite-shadow-wardens", g: "elite-shadow-wardens-guide-phantom-blade-zero", p: 1, r: 1 } },
"Wu Xuan, the Fallen General": {
  o: "Zırhı durdukça canı zor iner. Gard kıran bir silahla zırhı kır, sonra bütün gücünle yüklen.", z: ["Yıldırım","Buz"], d: ["Su"], b: ["Kanama"], en: "Ateş ve zehirde kaynaklar ayrılıyor, o yüzden yazılmadı.",
  s: [["m","Topuzu başının üstünde çevirme","Ardından mavi gelir, parry'le.",.37],["m","Yere üst üste vurma","Mavi vuruşu parry'le, çok Sha-Chi eritir.",.43],["k","Dört vuruşluk topuz kombosu","İlk vuruşları parry'le, kırmızı sonuncudan kaç.",.48],["k","Tutup fırlatma","Kaç.",.8]],
  v: ["Zırhı kırıldığında. Zırh geri gelir, aynı şeyi tekrarla.","~Sırtüstü düşüp yavaşça kalkarken."], a: ["Dövüş ilerleyince yeri mor ateş kaplar. Çatlaklara basma, peşinden gelen kürelerden uzak dur."],
  sil: [["dread-axe","Zırhını kırar"],["iron-gauntlets","Zırhını kırar"],["armybreaker","Ağır, zırhı hızlı boşaltır"]],
  k: { m: "wu-xuan-the-fallen-general", k: "wu-xuan", g: "wu-xuan-guide-phantom-blade-zero", p: 1, r: 1 } },
"Gu Wanyue, the Wailing Wraith": {
  o: "Mor küresini parry'le. Küre ona geri döner ve kalkanını düşürür.", en: "Elementlerde kaynaklar çelişiyor: biri hepsine bağışık olduğunu, ikisi ateşe zayıf olduğunu söylüyor.",
  s: [["m","Mor küre","Parry'le, ona geri yolla."],["k","Çığlık ve tutma","Çığlık seni yerine kilitler. Uzaklaş, tutmadan kaç.",.46],["k","Uçarak dönüp üstüne inme","Altından çık.",.92],["k","Kaybolup üstüne dalma","Gardını tut, indiği an kaç.",.21],["n","Karanlık","Ekran kararınca gardını düşürme, kırmızı saldırı içinden gelir."]],
  v: ["Küreyi geri yolladıktan hemen sonra.","~Duraksadığında. Hareket ederken vuruşların boşa gider."], u: ["Uçtuğu için kilidi açma, yoksa gözden kaybedersin."],
  sil: [["white-serpent-crimson-viper","Kısa açıklara sığacak kadar hızlı"],["wild-oriole-sword","Uzaktan dalga yollar"]], ak: [["Counterstrike Bracers","Parry sonrası hasarını artırır"]],
  k: { m: "gu-wanyue-the-wailing-wraith", k: "gu-wanyue", g: "gu-wanyue-guide-phantom-blade-zero", p: 1, r: 1 } },
"Xie Qiudong, the Divine Healer": {
  o: "Ona iple bağlı düşmanları öldür. Onları iyileştirdikçe kendi canı erir.", z: ["Ateş"], d: ["Zehir","Buz","Yıldırım","Su"],
  s: [["m","Geri itip saplama","Geri sıçrayınca gelir, parry'le.",.51],["k","Kan emen tutuş","Kolunu kaldırıp duraklar. Parlamada kusursuz kaç.",.52],["k","Üç vuruşluk kırbaç","Kaç.",.52],["n","Kök yelpazesi","~Hepsinden kaçmak zor, blokla."]],
  v: ["Bağlı düşmanlar ölünce yere iner ve savunmasız kalır."],
  sil: [["fire-meteor","Ateş zayıflığı, üstelik gruba vurur"],["outlaw-warblade","Grubu biçerken can kazandırır"],["armybreaker","Geniş savuruşu grubu dağıtır"]],
  k: { m: "xie-qiudong-the-divine-healer", k: "xie-qiudong", g: "xie-qiudong-guide-phantom-blade-zero", p: 1, r: 1 } },
"Chang Hong, the Thunder Spear": {
  o: "Önce yaya, sonra zırhlı bir atın üstünde yıldırımla dövüşür. Yerden yürüyen yıldırımdan hep yana kaç.", z: ["Buz","Yıldırım"], d: ["Ateş","Su","Kanama"],
  s: [["m","Dönerek havadan çakılma","Parry'le.",.5],["m","Savunma duruşu karşılığı","Duruştayken vurursan gelir, parry'le.",.58],["k","Mızrakla tutuş","Felç eder. Parlamada kaç.",.65],["k","Yıldırımlı dalış","Canı yarıya inince ekler. Kusursuz kaç.",.36],["k","Atın şahlanması","İkinci aşamada. Kusursuz kaç.",.62]],
  v: ["~Yıldırımlı dalıştan sonra toparlanırken.","~İkinci aşamada at yanından geçerken."], a: ["Yağmur başlayınca ata biner. Hücumundan geriye değil yana kaç.","~Bu aşamada ölürsen dövüş atlı kısımdan devam eder."],
  sil: [["white-serpent-crimson-viper","At geçerken hızlı vuruş"],["baishan-stormswords","Yıldırım zayıflığını kullanır"],["whiteshadow","Buz zayıflığını kullanır"]], ak: [["Thunderward","Yıldırım hasarı ve felç yarıya iner"],["Cavalrybane","Atlıyken daha çok hasar verirsin"]],
  k: { m: "chang-hong-the-thunder-spear", k: "chang-hong", g: "chang-hong-boss-phantom-blade-zero", p: 1, r: 1 } },
"You Loong, Leader of the Blackwater Crew": {
  o: "Suyun altındayken hasar almaz. Çıkmasını bekle, çoğu zaman yanından ya da arkandan saldırır.", z: ["Buz","Yıldırım"], d: ["Ateş","Su"],
  s: [["m","Dört vuruşluk zıpkın kombosu","Mavi vuruşu parry'le.",.53],["k","Su püskürtme","Sudan çıkarken gelir. Kusursuz kaçarsan kesip karşılık verebilirsin.",.47],["k","Zıpkını tepeden indirme","Kaç.",.57],["n","Kabarcıklar","Yollarından çekil."],["s","Kara parlamalı sıçrayış","~Kaç, ardından kırmızı gelir."]],
  v: ["Su yüzüne çıktığı anda.","~Sabit yöne su püskürtürken arkasına geçip vur."], u: ["Flame'den önce yen. Verdiği You Loong's Deluge onun ateşini söndürür."],
  sil: [["dread-axe","Kırmızı bitiricisinden önce sersemletir"],["thunder-spear","Yıldırım zayıflığını kullanır"],["wild-oriole-sword","Su yüzüne çıktığında uzaktan yetişir"]],
  k: { m: "you-loong-leader-of-the-blackwater-crew", k: "you-loong", g: "you-loong-pangzhen-guide-phantom-blade-zero", p: 1 } },
"Flame, Lion Dance Grandmaster": {
  o: "You Loong's Deluge ile ıslat. Islakken alevi söner ve ateş saldırıları kesilir.", z: ["Yıldırım"], d: ["Ateş","Zehir","Buz","Su","Kanama"], en: "Su hasarı az işler, önemli olan ıslatıp ateşini söndürmesi.",
  s: [["m","Üçlü pençe kombosu","Mavi vuruşu parry'le.",.43],["m","Geri sekerken ateş topu","Parry'le.",.41],["k","Dönerek atılıp tepme","Kaç.",.51],["k","Açılış ısırığı","Dövüş başlar başlamaz gelir, kaç.",.49],["n","Sürekli alev","Bloklama, bitene kadar yana koş."]],
  v: ["~Sıçrayıp yere indiğinde.","Saldırı dizisi bittiğinde."], a: ["İkinci aşama yanan direklerin üstünde geçer. Önce müritlerini temizle, direklerin arasında yalnızca mermi gelince yer değiştir."],
  sil: [["you-loongs-deluge","Ateşini söndürür"],["thunder-spear","Tek zayıflığı yıldırım, ıslakken daha güçlü"]], ak: [["Flameward","Ateş hasarı ve yanma yarıya iner"]],
  k: { m: "flame-the-mask-bound-lion-dance-grandmaster", k: "lion-dance", g: "flame-lion-dance-grandmaster-phantom-blade-zero", p: 1, w: 1, r: 1 } },
"Acolyte Lei Ting": {
  o: "Şimşek zincirini baştan sona karşıla. Gardı en kolay orada kırılır.", z: ["Su"], b: ["Yıldırım"],
  s: [["m","Şimşek zinciri","Mavi şimşekleri tek tek parry'le, ritmi say."],["k","Zincirin son vuruşu","Son anda kaç."],["n","Yerden yayılan yıldırım halkası","Sana ulaşırken zıpla."],["n","Takip eden şimşekler","Parry'le ya da durmadan hareket et."]],
  v: ["Zinciri karşılayıp gardı kırıldığında.","~Her ışınlanmasından sonra."],
  sil: [["you-loongs-deluge","Tek zayıflığı su"],["wild-oriole-sword","Işınlandığında uzaktan yetişir"],["dread-axe","Gardını kırmaya yarar"]], ak: [["Thunderward","Yıldırım hasarı ve felç yarıya iner"]],
  k: { m: "acolyte-lei-ting", k: "four-acolytes", g: "acolyte-lei-ting-phantom-blade-zero", x: "acolyte-lei-ting", r: 1 } },
"Soulclaimer, Elite Shadow Warden": {
  o: "Yanındaki iki Baishan müridini önce öldür. Kancalarını çaprazladığında sakın vurma.", z: ["Ateş"], d: ["Yıldırım"],
  s: [["m","Dönerek kanca kombosu","Uzaklaşıp dönerek gelir, parry'le.",.37],["m","Sırtı dönük süpürme","Parry'le.",.41],["k","Sıçrayıp yarma","Seni takip eder. Yana kaç.",.53],["k","Taklayla dönen kancalar","Kaç.",.39],["n","Kancaları çaprazlama","Karşı saldırı tuzağıdır, bırakmasını bekle."]],
  v: ["Çapraz duruşu bıraktıktan sonra.","Dönerek kombosunu parry'lediğinde."],
  sil: [["flaming-mane","Ateş zayıflığı, müritleri de yakar"],["fire-meteor","Ateş zayıflığını kullanır"],["bastion","Müritlerin arasında seni korur"]],
  k: { m: "soulclaimer-elite-shadow-warden", k: "three-elite-shadow-wardens", g: "elite-shadow-wardens-guide-phantom-blade-zero", r: 1 } },
"Zhu Yuan, the Searing Blade": {
  o: "Kılıcı alev alınca You Loong's Deluge ile söndür, yerdeki ateşin üstünde durma.", z: ["Buz","Su"], b: ["Ateş"],
  s: [["m","Üçlü kesik","Parry'le.",.47],["m","Dönerek büyük yarma","Parry'le.",.47],["k","Büyük sıçrayış","Erken kaçma, sana ulaşana kadar bekle.",.61],["n","Turuncu parlama","~Uzaklaş ya da gardını kırıp saldırıyı yarıda kes."]],
  v: ["Kırmızıdan kusursuz kaçınca arkasına geçersin, o an vur."],
  sil: [["you-loongs-deluge","Kılıcının ateşini söndürür, su zayıf noktası"],["parting-hooks","Duruşu saldırılarını karşılar"],["whiteshadow","Buz zayıflığını kullanır"]], ak: [["Flameward","Ateş hasarı ve yanma yarıya iner"]],
  k: { m: "zhu-yuan-the-searing-blade", k: "zhu-yuan", g: "zhu-yuan-boss-phantom-blade-zero", w: 1 } },
"Corpse-Eating Xue": {
  o: "Önce çevresindeki kalabalığı temizle. Çığlığı duyunca geri çekil, ardından ölümcül tutması gelir.", z: ["Buz","Su"], d: ["Kanama"], b: ["Zehir"],
  s: [["k","Çığlık ve tutma","En tehlikeli saldırısı. Son anda kaç.",.7],["k","Yere çivileyen tutma","Kaç.",.55],["m","Dört vuruşluk tırmık kombosu","Sonundaki parlamaya bak. Maviyse parry'le, karaysa kaç.",.45],["k","Yükselen üçlü kombo","Kaç.",.87]],
  v: ["Kalabalık dağıldıktan sonra. Vuruşların Sha-Chi'sini az eritir, parry tam etkilidir."],
  sil: [["you-loongs-deluge","Su zayıflığını kullanır"],["hunters-chain-sickle","Kalabalığı toplar"],["white-serpent-crimson-viper","Çevrene dönen kılıçla grubu temizler"]],
  k: { m: "corpse-eating-xue", k: "corpse-eating-xue", g: "corpse-eating-xue-phantom-blade-zero", x: "corpse-eating-xue", r: 1 } },
"Wan Jun, the Coppermaul": {
  o: "Yavaş ama çok sert vurur. Sırtüstü ya da yüzüstü düştüğünde bütün gücünle yüklen.", z: ["Zehir","Kanama"], d: ["Su","Ateş","Buz"],
  s: [["m","Üçlü çekiç kombosu","Mavi vuruşu parry'le.",.36],["k","Tutup fırlatma","Toz ekranı kapladığında gelir. Kaç.",.6],["k","Tepeden ağır vuruş","Kaç.",.78],["s","Kara parlama","~Tek başına gelen bir vuruş, hep kaç."],["n","Üç kez hücum","Yolundan çekil, sonunda yere kapaklanır."]],
  v: ["Üçlü hücumdan ve dönüşlerinden sonra yere düştüğünde. Şarjlı saldırını buraya sakla.","Gardı kırılmamış olsa bile yerdeyken vur."],
  sil: [["jagged-steel","Kanama zayıf noktası"],["flying-dagger","Zehir zayıf noktası"],["outlaw-warblade","Yerdeyken vurdukça iyileştirir"]],
  k: { m: "wan-jun-the-coppermaul", k: "wan-jun", g: "wan-jun-boss-phantom-blade-zero", r: 1 } },
"Red, the Mysterious Swordswoman": {
  o: "Dar bir çatıda geçen kısa bir dövüş. Hızlıdır, bloğa değil parlamalara güven.", d: ["Yıldırım"], en: "Bilinen bir zayıflığı yok.",
  s: [["m","Havada yürüyerek yaptığı kombo","Son vuruşu parry'le, açık verir.",.4],["m","Dört vuruşluk kılıç kombosu","Parry'le.",.29],["k","Geri sıçrayıp saplama","Kaç, düğmeye erken basma.",.74],["s","Çatının sivri ucuna çıkması","Ardından dalar, kaç."],["n","Kırmızı iplik fırlatma","Hemen ardından üstüne atılır, kaçmaya hazır ol."]],
  v: ["Havadaki kombosunun son vuruşunu parry'ledikten sonra."],
  sil: [["wild-oriole-sword","Çatıda uzaktan yetişir"],["parting-hooks","Duruşu hızlı kombolarını karşılar"],["armybreaker","Parry sonrası ağır vuruş"]],
  k: { m: "red-the-mysterious-swordswoman", k: "red-wraith", g: "red-mysterious-swordswoman-phantom-blade-zero", x: "red", r: 1 } },
"Chief Disciple of the Seven-Stars": {
  o: "Önce altı müridi tek tek indir. Lider onları kendi canını harcayarak ayağa kaldırır.", z: ["Ateş"], d: ["Yıldırım"], en: "Ateş zayıflığı ikinci aşama için.",
  s: [["k","Yedisinin birden saplaması","İlk aşama, dövüşün açılışında. Kaç."],["m","Üçlü savuruş","İkinci aşama. Üçüncü savuruş mavidir, parry'le.",.3],["m","Atılıp kesme","İkinci aşama. Parry'le.",.36],["k","Çakılan üçlü darbe","İkinci aşama. Önce geri çekilir. Süre çok kısa, kaç.",.22],["n","Kırmızı iplik yağmuru","İkinci aşama. Durma, sağa sola hareket et."]],
  v: ["Düzenden kopup tek kalan müride hemen saldır.","İkinci aşamada parry'lediğin mavi vuruşlardan sonra."], a: ["İkinci aşamada üç mürit onu iplerle havada tutar."],
  sil: [["flaming-mane","Ateş, gruba karşı da güçlü"],["bashpole","Etrafın sarılınca herkesi savurur"],["white-serpent-crimson-viper","Uzun kılıcı kalabalıkta geniş döner"]],
  k: { m: "chief-disciple-sword-of-despair", k: "chief-disciple", g: "chief-disciple-seven-star-formation-phantom-blade-zero", w: 1, r: 1 } },
"Wu Lengshuang, the Soft Sword": {
  o: "Vuruşlarını savuşturup karşılık verir. İki üç vuruştan sonra dur ve cevabını bekle.", en: "Bilinen bir zayıflığı yok.",
  s: [["k","Savuşturma sonrası saplama","Üst üste savuşturduktan sonra gelir. Kaç.",.47],["k","Dönerek üçlü kırbaç","Kaç.",.5],["m","Dönerek ileri sıçrayış","Parry'le.",.5],["m","Geri çekilirken kırbaç","Parry'le.",.36]],
  v: ["Kırmızı karşılığından kaçtıktan sonra.","Sersemlemeden uzun komboya girme."],
  sil: [["outlaw-warblade","Bloktan sızan hasarı geri kazandırır"],["wolfjaw","Gardı kırılınca dönüşü çok can emer"],["wild-oriole-sword","Orta mesafeden baskı kurar"]],
  k: { m: "wu-lengshuang-the-soft-sword", g: "wu-lengshuang-boss-phantom-blade-zero", x: "wu-lengshuang" } },
"Yubi, No. 21 Swordfighter Puppet": {
  o: "Elektrikli dönüşlerin ardından kırmızı saldırı gelir. Thunderward ile felci azalt.", z: ["Ateş"], b: ["Kanama"], en: "Yıldırımda kaynaklar ayrılıyor: oyun verisi bağışık, iki rehber hafif zayıf diyor. Ateş ikisinde de güvenli.",
  s: [["m","Yedi vuruşluk kılıç kombosu","Mavi vuruşu parry'le.",.4],["m","Büyük dönüş","Ritmi say, parry'le.",.37],["k","Beş vuruşluk kombo","Kırmızı vuruştan kaç.",.48],["k","Tekmeyle atılıp saplama","Kaç.",.62],["n","Kılıçlarını birbirine sürtmesi","~Yıldırım halkası gelir, uzaklaş."]],
  v: ["~Kırmızı saldırısından kusursuz kaçınca arkasına geçip iki üç kez vur."], a: ["~Kendi kopyasını çağırır, her saldırı iki kez gelir. İkisini de blokla ya da parry'le."],
  sil: [["fire-meteor","Ateş zayıflığını kullanır"],["flaming-mane","Ateş zayıflığını kullanır"],["bashpole","Gardını kırmaya yarar"]], ak: [["Thunderward","Yıldırım hasarı ve felç yarıya iner"],["Reflex Device","Parry penceresini genişletir"]],
  k: { m: "yubi-no-21-swordfighter-puppet", k: "four-great-puppets", g: "yubi-boss-phantom-blade-zero", w: 1, r: 1 } },
"Grief-Stricken Jin": {
  o: "Yanındaki altı kişi ölmeden Jin'e vurma. Hayatta kalanlar ona can aktarır.", d: ["Yıldırım"], en: "Bilinen bir zayıflığı yok.",
  s: [["m","Havaya fırlatılıp atılma","Grup önce yerini alır, sonra Jin gelir. Parry'le.",.21],["n","Toplu saldırı","~Yana açıl, hepsi birden yetişemesin."],["n","Altı kılıç dalgası","~Grubun karşısından çekil, ardından Jin atılır."]],
  v: ["Parry'lediğin mavi saldırıdan sonra.","Yalnız kaldığında sıradan bir düello olur."],
  sil: [["bashpole","Geniş dönüşü grubu dağıtır"],["kuye-prayer-beads","Grubun dikkatini dağıtır"],["flaming-mane","Aynı anda birkaç düşmanı yakar"]],
  k: { m: "grief-stricken-jin", k: "grief-stricken-jin", g: "grief-stricken-jin-phantom-blade-zero" } },
"One-Eyed Archer": {
  o: "Ortada durup şarj ettiğinde arenanın kenarına koş, orada ışınların arası açılır.", en: "Bilinen bir zayıflığı yok.",
  s: [["k","Göz ışınları","Kenara git, sana gelen ışının üstünden atla.",.82],["k","Atılıp fırlatma","Tutma, bloklanmaz. Kaç.",.51],["n","Oklar","Blokla, kırmızı parlayanlardan kaç."]],
  v: ["Ortada şarj ederken sersemleten bir beceriyle kes.","~Her yaylımdan sonra yayını doldurur, o an yaklaş."],
  sil: [["outlaw-warblade","Silah becerisi şarjını yarıda keser"],["parting-hooks","Yaklaştığında hızlı vurur"],["armybreaker","Hücumu mesafeyi kapatır"]], ak: [["Arrowward","Menzilli hasarı azaltır"]],
  k: { m: "one-eyed-archer", k: "one-eyed-archer", g: "you-loong-yan-qiansui-one-eyed-archer-guide-phantom-blade-zero", w: 1, r: 1 } },
"You Loong, the Frenzied": {
  o: "Pangzhen'deki dövüşün hızlanmış hali ve kırmızı bir saldırıyla açılır. Suyun altındayken yine hasar almaz.", z: ["Buz","Yıldırım"], d: ["Ateş","Su"],
  s: [["m","Dört vuruşluk zıpkın kombosu","Mavi vuruşu parry'le.",.53],["k","Zıpkınla sıçrayıp vurma","Kaç.",.57],["k","Aşağı yarma","Kaç.",.57],["k","Dalga kombosu","Uzun sürer, bitene kadar yana kaç.",.66]],
  v: ["Su yüzüne çıktığı anda."], a: ["Canı %50'nin altına inince yeni saldırılar ekler."],
  sil: [["baishan-stormswords","Yıldırım zayıflığını kullanır"],["thunder-spear","Yıldırım zayıflığını kullanır"],["you-loongs-deluge","Islanınca yıldırım ve buz daha çok işler"]],
  k: { m: "you-loong-the-frenzied-blackwater-crew-leader", k: "you-loong", g: "you-loong-yan-qiansui-one-eyed-archer-guide-phantom-blade-zero", r: 1 } },
"Yan Qiansui, the Zither Maiden": {
  o: "Mavi küreleri parry'le, kırmızılardan kaç. Geri dönen küreler kalkanını düşürür.", z: ["Ateş","Buz","Su"], d: ["Yıldırım","Kaos"],
  s: [["m","Mavi ses küreleri","Parry'le, ona geri döner."],["k","Kırmızı küreler","Kaç. Zitherin rengi hangisinin geleceğini gösterir."],["k","Zitherle yere vurma","Renkli küreler sönünce gelir, kaç."],["n","Büyük beyaz küreler","~Yollarından çekil."]],
  v: ["Kalkanı düştüğünde."],
  sil: [["fire-meteor","Ateş zayıflığını kullanır"],["flaming-mane","Ateş zayıflığını kullanır"],["you-loongs-deluge","Su zayıflığını kullanır"]], ak: [["Reflex Device","Parry penceresini genişletir"]],
  k: { m: "yan-qiansui-the-zither-maiden", k: "yan-qiansui", g: "you-loong-yan-qiansui-one-eyed-archer-guide-phantom-blade-zero", r: 1 } },
"Heartpiercer, Elite Shadow Warden": {
  o: "Vuruşlarının çoğu bloklanır. Gardı geçen vuruş kombonun sonunda gelir, erken kaçma.", z: ["Ateş"], d: ["Yıldırım"],
  s: [["k","Geri taklayla inen kesik","Zıplayışa değil parlamaya bak, geç kaç."],["k","Dönen bıçaklarla hücum","Kaç."],["s","Sha-Chi emen tekme","Kaç."],["m","Tekmeden sonraki dönüş","Parry'le."],["n","Havadan bıçak yağmuru","~Blokla, üstüne koşma."]],
  v: ["Yakın durup kombo aralarına kısa vuruşlar sıkıştır.","Geri taklalı kesikten son anda kaçınca."],
  sil: [["fire-meteor","Tek zayıflığı ateş"],["flaming-mane","Tek zayıflığı ateş"],["dread-axe","Gardını kırmaya yarar"]],
  k: { m: "heartpiercer-elite-shadow-warden", k: "three-elite-shadow-wardens", g: "elite-shadow-wardens-guide-phantom-blade-zero", x: "heartpiercer" } },
"Acolyte Guhe": {
  o: "Ayağının altında yeşil halka çıkınca kırmızı parlamada kusursuz kaç. Seni gerçek Guhe'nin yanına götürür.", z: ["Ateş"], b: ["Zehir"],
  s: [["k","Yeşil halkanın patlaması","Kusursuz kaç, dövüşün ana açığı bu."],["k","Zehir yaylımı","Süre neredeyse yok. Yaylım başlayınca durma, hareket et.",.06],["n","Işınlanma","Yaklaşınca kaybolur, peşinden koşma."],["n","Kopyalar","Dört kopya da mermi atar, gözün gerçeğinde olsun."]],
  v: ["Kusursuz kaçınmayla yanına vardığında.","~Gardı kırılınca kopyalar kaybolur, o an yüklen."],
  sil: [["fire-meteor","Ateş zayıflığını kullanır"],["bashpole","Gardını kırar"],["iron-gauntlets","Gardını kırar"]], ak: [["Preservation Jar","Zehir hasarını yarıya indirir"],["Green Serpent Brew","Zehri temizler","ilac"]],
  k: { m: "acolyte-guhe", k: "four-acolytes", g: "acolyte-guhe-phantom-blade-zero", x: "acolyte-guhe", w: 1, r: 1 } },
"Gold-Masked One (3/5)": { ...MASKE, s: [["s","Ekranı siyah beyaza çeviren saldırı","Bloklarsan Sha-Chi'n boşalır, hep kaç."], ...MASKE.s], a: ["~Önceki sınavların saldırılarını daha uzun kombolarda birleştirir."], u: ["Sha-Chi'n biterse silah değiştir, değişim çubuğu doldurur."] },
"Gold-Masked One (4/5)": { ...MASKE, s: [["s","Ekranı siyah beyaza çeviren saldırı","Bloklarsan Sha-Chi'n boşalır, hep kaç."], ...MASKE.s], a: ["~Üçüncü sınavla aynı dövüş, canı daha yüksek."], u: ["Sha-Chi'n biterse silah değiştir, değişim çubuğu doldurur."] },
"Blizzard Blademaster": {
  o: "Asıl tehlike soğuk. Bloklamak da donma göstergesini doldurur, mümkünse kaçınmayı seç.", z: ["Ateş"], d: ["Zehir","Buz","Su","Kanama"],
  s: [["k","Uzun kılıçla tutma","Yakalarsa çıkamazsın. Kaç, tercihen arkasına.",.42],["m","Saplayıp sıçrayan kesik","Parry'le, yere düşer.",.52],["n","Uzun hamle","Dondurur. Yana kaç."],["n","Uzaktan kar dalgası","Düz gider, çizgisinden çık."]],
  v: ["Mavi vuruşunu parry'leyip düşürdüğünde.","~İki vuruşluk kar dalgasının ikincisinden sonra You Loong's Deluge ile saldırısını kes."], a: ["Dövüşün ikinci yarısında yeni saldırılar ekler ve sertleşir."],
  sil: [["flaming-mane","Tek zayıflığı ateş"],["fire-meteor","Tek zayıflığı ateş"],["blazing-edge","Ateşli ana silah"]], ak: [["Frostward","Üşütmeyi ve donmayı azaltır"],["Green Serpent Brew","Donma göstergesini boşaltır","ilac"]],
  k: { m: "blizzard-blademaster", k: "blizzard-blademaster", g: "blizzard-blademaster-phantom-blade-zero", w: 1, r: 1 } },
"Iron Butcher, the Frenzied Brute": {
  o: "Üçlü balta kombosunun son vuruşunu parry'le. Dövüşün en uzun açığı orada.", z: ["Zehir","Yıldırım"],
  s: [["m","Üçlü balta kombosu","İki yatay vuruş, kısa duraklama, mavi iniş. Sonuncuyu parry'le.",.41],["k","Sıçrayan balta serisi","Son sıçrayış bloklanmaz, yana kaç.",.46],["k","Ateş bombası","Yana koşması atacağını gösterir. Bloklama, mor alevin içinde durma.",.21]],
  v: ["Parry'lediğin üçlü kombodan sonra.","~Sıçrayışın ardından baltasını yerden çıkarırken."], u: ["Kamptaki diğer düşmanları önce temizle."],
  sil: [["flying-dagger","Zehir zayıflığını kullanır"],["thunder-spear","Yıldırım zayıflığını kullanır"],["baishan-stormswords","Yıldırımlı ana silah"]],
  k: { m: "iron-butcher-the-frenzied-brute", k: "tie-sha", g: "iron-butcher-phantom-blade-zero", x: "iron-butcher", r: 1 } },
"Bi Feng, Giant Saber Commander": {
  o: "Sıradan görünen birkaç savuruşun ardından kırmızı gelir. Ondan kusursuz kaçarsan yavaş toparlanır.", z: ["Ateş"],
  s: [["k","Dönüp sıçrayarak yarma","Kusursuz kaç, isabet ederse sersemletir.",.54],["k","Dönerek pala kombosu","Kaç.",.58],["k","Boğazından tutma","Kaç.",.72],["n","Kılıç dalgaları","Parry'le, ona geri döner."]],
  v: ["Kırmızı sıçrayışından kusursuz kaçtıktan sonra."],
  sil: [["fire-meteor","Ateş zayıflığını kullanır"],["armybreaker","Uzun açığa ağır vuruş sığar"],["bashpole","Gardını kırar"]],
  k: { m: "bi-feng-giant-saber-commander", k: "commander-cleave", g: "bi-feng-boss-phantom-blade-zero", r: 1 } },
"Kui Yanyan, the Deranged": {
  o: "Dört vuruşluk kombosunun ilk üçünü blokla, kırmızı sonuncudan kaç ve orada karşılık ver.", z: ["Zehir","Buz","Su"],
  s: [["k","Dört vuruşluk kombo","İki yere vuruş, bir yatay savuruş, sonra bloklanmayan son vuruş."],["m","Yavaş gürz savuruşları","~Üçüncüsü mavidir, parry'le."],["n","Gürzle dönme","~Üç kez döner ve seni iter, menzilinden çık."]],
  v: ["Kaçtığın kırmızı son vuruştan sonra.","~Parry'lediğin üçüncü savuruştan sonra."],
  sil: [["flying-dagger","Zehir zayıflığını kullanır"],["whiteshadow","Buz zayıflığını kullanır"],["you-loongs-deluge","Su zayıflığını kullanır"]],
  k: { m: "kui-yanyan-the-deranged", g: "kui-yanyan-boss-phantom-blade-zero", x: "kui-yanyan", r: 1 } },
"Jade-Face": {
  o: "İki maskeli kopyasıyla başlar. Önce onları indir, sonra onunla baş başa kal.", d: ["Zehir","Yıldırım","Kanama"], en: "Bilinen bir zayıflığı yok.",
  s: [["m","Işınlanıp atış kombosu","Gardını tut, mavi vuruşu parry'le.",.26],["m","Halka atıp atılma","Halkayı blokla, atılışı parry'le.",.43],["m","Kopyayla birlikte kesik","Tepki süresi çok kısa, parry'le.",.19],["s","Kara dumanlı vuruş","Bloklasan bile Sha-Chi'n boşalır. Yana kaç."]],
  v: ["Mavi vuruşunu parry'leyip sersemlettiğinde yakın dur, uzaklaşmasına izin verme."],
  sil: [["flaming-mane","İki kopyayı birden yakar"],["kuye-prayer-beads","Üç hedefe karşı kalabalık olursun"],["parting-hooks","Duruşu arka arkaya gelen vuruşları karşılar"]], ak: [["Counterstrike Bracers","Parry sonrası hasarını artırır"]],
  k: { m: "jade-face", k: "yumian-langjun", g: "jade-face-phantom-blade-zero", x: "jade-face", r: 1 } },
"Huangxing, the Kunlun Renegade": {
  o: "Tepene düşen giyotinden mutlaka kaç, canın tam olsa bile tek vuruşta öldürür.", z: ["Yıldırım","Buz"], d: ["Ateş","Zehir","Su","Kanama"],
  s: [["k","Tepeden giyotin","Ayağının altındaki işareti izle, düşerken kaç."],["k","Kalkanla atılma","Kaç.",.76],["m","Süpüren kılıç darbesi","Parry'le.",.45],["m","Kalkan arkasından karşılık","Parry'le.",.79],["k","Kesip kafayla dalma","İkinci aşama. Kesiği karşıla, dalıştan kaç.",.65],["n","Yerde yuvarlanma","İkinci aşama. Sana ulaşmadan hemen önce kaç."]],
  v: ["İkinci aşamada üst üste hücumlarının sonuncusundan sonra.","Direğe tırmanıp üstüne atlayarak."], a: ["İkinci aşamada başı dönen bir bıçağa dönüşür.","Ortalık kararınca gardını tut. Aydınlanınca gelen mavi sıçrayışı parry'le."],
  sil: [["baishan-stormswords","Yıldırım zayıflığını kullanır"],["whiteshadow","Buz zayıflığını kullanır"],["thunder-spear","Yıldırım zayıflığını kullanır"]],
  k: { m: "huangxing-the-kunlun-renegade", k: "huangxing", g: "huangxing-guide-phantom-blade-zero", x: "huangxing", r: 1 } },
"The Puppet Scavenger ve Acolyte Hansui": {
  o: "İlk yarıda yalnızca kukla vardır, yavaş ve bloklaması kolaydır. Hansui çıkıp seni dondurmaya başlayınca ona dön.", z: ["Kanama"], d: ["Ateş","Zehir","Su"], en: "Bunlar kukla için. Hansui ateş ve yıldırıma zayıf, buz ve suya bağışık.",
  s: [["m","Kukla: orak kombosu","Dizinin ikinci vuruşu mavidir, parry'le.",.52],["k","Kukla: bıçak kafesi","Tutma, kaç.",.5],["m","Hansui: buz küresi","Parry'le.",.53],["k","Hansui: buz sarkıtları","Hep kaç.",.71],["n","Hansui: buz halkası ve kopyası","Halkadan çık, kopya patlarken yanında durma."]],
  v: ["Kukla yuvarlanıp seni ıskaladığında.","Hansui'nin kopyası patladıktan sonra."],
  sil: [["jagged-steel","Kuklaya kanama işler"],["fire-meteor","Hansui ateşe zayıf"],["baishan-stormswords","Hansui yıldırıma da zayıf"]],
  k: { m: "the-puppet-scavenger", k: "puppet-scavenger", g: "scavenger-puppet-hansui-boss-phantom-blade-zero", r: 1 } },
"Yuding, No. 12 Crescent Blade Puppet": {
  o: "Savuruş dizisi bitmeden saldırma. Son yayı karşıla, sonra iki üç kez vurup çekil.", z: ["Yıldırım"], d: ["Buz","Su"], b: ["Zehir","Kanama"],
  s: [["k","Uzaktan gecikmeli yarma","Hareketine değil kırmızı parlamaya bak, kaç.",.51],["k","Dönüşlü uzun kombo","Uzaklaş.",.35],["m","Güçlendirilmiş dönüş","Mavi vuruşu parry'le.",.48],["n","Yere halka çizen dönüş","Menzilinden çık, arkasına geçmek işe yaramaz."],["n","Boynuna taktığı kanca","Canı azalınca gelir. Hareket başlar başlamaz kaç."]],
  v: ["~Sıçrayıp yere vurduktan sonra, en uzun açığı bu.","Dönüşleri bittiğinde."], a: ["~Rüzgâr fırtınası sürerken hasar almaz, uzakta bekle."],
  sil: [["baishan-stormswords","Tek zayıflığı yıldırım"],["thunder-spear","Tek zayıflığı yıldırım"],["you-loongs-deluge","Islanınca yıldırım daha çok işler"]],
  k: { m: "yuding-no-12-crescent-blade-puppet", g: "yuding-boss-phantom-blade-zero", x: "yuding", r: 1 } },
"Qiu Feng, the Crimson Boneblade": {
  o: "Kombosunun ilk vuruşlarını blokla, sondaki maviyi parry'le. En büyük açığı orada.", d: ["Zehir","Kanama"], en: "Bilinen bir zayıflığı yok.",
  s: [["m","Kayarak dönüşlü kombo","Mavi vuruşu parry'le.",.39],["m","Uçan tekme","Parry'le.",.74],["k","Yandan çift dalga","Süre çok kısa, kaç.",.28],["k","Bıçak yaylımı","Son atıştan kusursuz kaç, yaylım sırasında üstüne koşma.",.43],["s","Ekranın renginin solması","Sha-Chi emen bir hücum gelir. Bloklama, kaç."]],
  v: ["Parry'lediğin mavi saplamadan sonra."], a: ["Can kaybettikçe yeni saldırılar açar. ~Yerden kemikler fışkırınca alandan çık."],
  sil: [["bashpole","Gardını kırar"],["sundering-dual-axes","Parry sonrası hızlı hasar"],["juggernaut","Her parry vuruşunu güçlendirir"]],
  k: { m: "qiu-feng-the-crimson-boneblade", g: "qiu-feng-boss-phantom-blade-zero", x: "qiu-feng", r: 1 } },
"Lei Dang, the Order's Envoy": {
  o: "Havaya sıçrayıp gözden kaybolursa bir taş sütunun arkasına saklan. O çakılmadan kaçınarak kurtulamazsın.", z: ["Buz"], d: ["Ateş","Su"], en: "Yıldırım yalnızca ilk aşamada iyi işler. İkinci aşamada yıldırıma dirençli, zehre zayıf olur.",
  s: [["n","Uzaktan şarjlı atış","Kırmızı nişan çizgisini görünce yana kaç."],["m","Dönerek top kombosu","Mavi vuruşu parry'le.",.28],["k","Top koluyla tutma","Kaç.",.49],["m","Çift yumruk","İkinci aşama. Parry'le.",.47],["k","Yakından tutup çarpma","İkinci aşama. Dövmeleri parlar, kaç.",.5],["n","Gökten çakılma","İkinci aşama. Taş sütunun tam arkasına geç."]],
  v: ["~Topunu çekiç gibi indirdikten sonra.","~İkinci aşamada büyük sıçrayışından sonra uzun süre toparlanır."], a: ["İkinci aşamada topu gider, daha hızlı ve daha sert olur. Canı %60 civarına inince gökten çakılma başlar."],
  sil: [["whiteshadow","Buz iki aşamada da işler"],["thunder-spear","İlk aşama için yıldırım"],["flying-dagger","İkinci aşama için zehir"],["bastion","Sütun bulamazsan çakılmayı karşılar"]],
  k: { m: "lei-dang-the-tiger-cannon", g: "lei-dang-guide-phantom-blade-zero", x: "lei-dang", r: 1 } },
"Mo Yuan, Leader of the Bastion of Mo": {
  ...MASKE, o: "Lóng Pillar sınavlarının sonuncusu, kural aynı ama canı çok daha yüksek. Parry ve kusursuz kaçınma olmadan hasar veremezsin.",
  s: [["m","Dönen kılıç fırtınası","Mavi vuruşu parry'le. Süre çok kısa.",.21],["m","Taklayla dalga","Mavi vuruşu parry'le.",.36],["k","Süpürüp saplama","Kaç.",.28],["k","Ani saplama","Kaç.",.28],["s","Ekranın renginin solması","Üst üste Sha-Chi emen vuruşlar gelir. Bloklama, kaç."],["k","Tutma","Büyük can götürür. Bloklanmaz, kaç."]],
  v: ["Parry ya da kusursuz kaçınmayla sersemlettiğinde iki üç saniyen var. Vur ve geri çekil."], u: ["Mount Soulrend'de son dönüş noktasını geçmeden bitir."],
  sil: [["outlaw-warblade","Vurdukça iyileştirir"],["dread-axe","Gardını kırmaya yarar"],["bashpole","Gardını kırmaya yarar"]], ak: [["Reflex Device","Parry ve kaçınma penceresini genişletir"]],
  k: { m: "mo-yuan-leader-of-the-bastion-of-mo", k: "mo-yuan", g: "long-pillars-gold-masked-one-guide-phantom-blade-zero", x: "mo-yuan", w: 1 } },
"The Crusher and the Saw": {
  o: "Topunu bloklama, hasar yine geçer. Geri çekilerek boşa düşür, topu yere saplanınca vur.", z: ["Zehir","Kanama"], d: ["Ateş","Buz","Su"], en: "Bu zayıflıklar ikinci aşama için.",
  s: [["k","Ezip tutma","Neredeyse tek vuruşta öldürür. Geç ve yana kaç.",.41],["k","Demir top fırtınası","Kaç.",.7],["m","Zincirli kombo","Mavi vuruşu parry'le.",.47],["k","Havada dönüp çakılma","İkinci aşama. İnerken kaç.",.47],["m","Gard kıran üçlü","İkinci aşama. Mavi vuruşu parry'le.",.38],["n","Karı havaya kaldıran darbe","~Görüşün açılana kadar geri çekil."]],
  v: ["Topu yere saplandığında ya da seni ıskaladığında.","Büyük sıçrayıştan yere indiğinde."], a: ["İlk aşamada Saw, Crusher'ın omzundadır.","İkinci aşamada Crusher tek başına, daha hızlı ve daha geniş savurur."],
  sil: [["jagged-steel","İkinci aşamada kanama işler"],["flying-dagger","İkinci aşamada zehir işler"],["seamless-death","Vur kaç için hızlı"]],
  k: { m: "the-crusher-and-the-saw", g: "the-crusher-and-the-saw-guide-phantom-blade-zero", x: "saw-and-crusher" } },
"Leng Tu, Herald of the Veil": {
  o: "Kendi canı azdır, asıl iş çağırdıklarıyla. Önce onları temizle.", b: ["Kaos"], en: "Bilinen bir zayıflığı yok.",
  s: [["k","Dönen yen kombosu","Kaç.",.5]],
  v: ["Çağırdıkları bitip yalnız kaldığında. Parry ve kombolar gardını normal hızda kırar.","~Power Surge'ü onunla doğrudan dövüşe sakla."], a: ["~Önce daha önce yendiğin boss'ları çağırır, müttefiklerin yardıma gelir.","~Canı yarıya inince bir kez tamamen iyileşir."],
  sil: [], k: { m: "leng-tu-herald-of-the-veil", g: "leng-tu-meng-hua-final-bosses-phantom-blade-zero", r: 1 } },
"Meng Hua": {
  o: "Uzun komboyu saldırı dizisi bitince yap. Saldırının ortasında açık vermez.", en: "Oyun verisi bütün elementlere bağışık gösteriyor, bir rehber ise dondurmayı öneriyor. En güvenlisi fiziksel hasar.",
  s: [["m","Ateş topu","Parry'le, ona geri döner."],["m","Yelpazeyle dalış","Parry'le."],["k","Yelpaze fırlatma","Kaç."],["k","Yelpazeyle yakalama","Tutma, kaç."],["n","Işınlar","Alçaktan gelenin üstünden atla, diğerinde aralıktan geç."],["n","Ekranın kararması","Gardını hazırla, kararmanın ardından ağır vuruş gelir."]],
  v: ["Yelpaze süpürmelerinin sonuncusundan sonra.","Inanis onu yere serdiğinde. Sesini duyunca hazırlan."], a: ["Canı yarıya inince Inanis yardıma gelir.","~Canı %10'un altına inince dev kırmızı bir çiçek ve yavaş bir ışın çıkar."],
  sil: [["sundering-dual-axes","Kısa açıklarda hızlı hasar"],["juggernaut","Uzun açıklarda ağır vuruş"],["bashpole","Gardını kırar"]], ak: [["Counterstrike Bracers","Parry sonrası hasarını artırır"]],
  k: { m: "meng-hua-the-merciful-lady-of-the-blossom-veil", g: "leng-tu-meng-hua-final-bosses-phantom-blade-zero", x: "menghua" } },
"Zuo Shang": {
  o: "Kırmızı parlamayı bekle, kaç, sonra karşılık ver. Dizinin ortasında araya girmeye çalışma.", z: ["Zehir","Yıldırım"], en: "Bu zayıflıklar ilk biçimi için. Ejder biçimi oyun verisine göre bütün elementlere çok dirençli.",
  s: [["m","Dört vuruşluk pelerin kombosu","Mavi vuruşu parry'le.",.46],["k","Arenayı geçip tutma","Harekete değil parlamaya bak, kaç.",.66],["n","Kılıç yağmuru","Bir kaçınma yetmez, son kılıç düşene kadar hareket et."],["n","Kılıç kilidi","Ekranda çıkan tuşa hemen bas."],["n","Genişleyen altın halka","~Sana ulaşırken içinden geçerek kaç."]],
  v: ["Saldırı dizisi bittiğinde.","~Işınlanıp tepeden daldığında kesiği parry'le ve çıkan tuşa bas, ikinci aşamanın en iyi açığı bu."], a: ["İlk biçimi Order'ın Shadow Sovereign'ı, ikincisi True Lóng."],
  sil: [["flying-dagger","İlk biçimde zehir"],["baishan-stormswords","İlk biçimde yıldırım"],["you-loongs-deluge","Yere serip orada tutabilir"],["bashpole","Gardını kırar"]],
  k: { m: "zuo-shang-the-true-long", g: "zuo-shang-boss-phantom-blade-zero", x: "zuo-shang-true-long" } }
};
const TKAYNAK = { m: ["MetaBot, oyun verisi", s => "https://metabot.gg/en/phantom-blade-zero/bosses/" + s], k: ["kungfupunk", s => "https://kungfupunk.com/bosses/" + s], g: ["guiapbz", s => `https://guiapbz.quest/en/bosses/${s}/`], x: ["phantomblade.xyz", s => `https://www.phantomblade.xyz/bosses/${s}/`], p: ["mapmaster", () => "https://mapmaster.io/games/phantom-blade-zero/guides/Boss"], w: ["pbzguide", () => "https://www.pbzguide.wiki/guides/bosses"], r: ["Raider King", () => "https://raiderking.com/phantom-blade-zero-all-bosses-list-locations-weaknesses-stats/"] };

// Boss dövüşlerinin YouTube videoları: [başlangıç, bitiş] saniye, önce Kephket sonra OLTO
const VIDEO = [["xjJqOCI9H6M", "Kephket"], ["MK19f5Y8K_c", "OLTO"]];
const DOVUS = {"Jagged Steel, the Frenzied Brute": [[253, 334], [0, 58]], "Peng Meng, the Axemaster": [[334, 461], [58, 146]], "Aberrant Three-Faced Puppet": [[1959, 2287], [561, 620]], "Hua, Deadly Betrothed": [[461, 615], [146, 293]], "The Hunt": [[615, 827], [293, 457]], "Gold-Masked One (1/5)": [[1170, 1361], [457, 561]], "Hua Qianxiao, the Sword Fanatic": [[827, 924], [620, 700]], "Jing Ye, the Outlaw": [[924, 1170], [700, 790]], "Stone Hand Iron Fever": [[1361, 1464], [790, 860]], "Gold-Masked One (2/5)": [[4792, 4856], [982, 1089]], "Bai Chilian, Lady of the Twin Serpents": [[1678, 1959], [1089, 1312]], "Yucong, No. 34 Twisted Puppet": [[7684, 8115], [5944, 6230]], "Zhuo Bi, the Gatekeeper": [[2287, 2371], [1312, 1361]], "Master Bi Yuan": [[2371, 2455], [1361, 1427]], "Master Bi Hai": [[2455, 2640], [1427, 1477]], "Dusk, the Puppeteer": [[4856, 4990], [1562, 1667]], "Yuzan, No. 3 Musician Puppet": [[2783, 2979], [1667, 1811]], "Mu Xiaokui": [[2979, 3331], [1811, 2223]], "Acolyte Yanru": [[2640, 2783], [1477, 1562]], "Blaze, Shadow Warden Captain": [[3331, 3660], [2223, 2385]], "Cavalrybane, Elite Shadow Warden": [[3660, 3743], [2385, 2482]], "Wu Xuan, the Fallen General": [[3743, 3806], [2482, 2545]], "Gu Wanyue, the Wailing Wraith": [[3806, 3924], [2545, 2641]], "Xie Qiudong, the Divine Healer": [[3924, 4043], [2641, 2768]], "Chang Hong, the Thunder Spear": [[4227, 4416], [2913, 3032]], "You Loong, Leader of the Blackwater Crew": [[4043, 4162], [2768, 2827]], "Flame, Lion Dance Grandmaster": [[4416, 4792], [3032, 3295]], "Acolyte Lei Ting": [[4990, 5094], [4774, 4839]], "Soulclaimer, Elite Shadow Warden": [[5094, 5219], [3972, 4014]], "Zhu Yuan, the Searing Blade": [[6092, 6155], [4014, 4064]], "Corpse-Eating Xue": [[5356, 5458], [3370, 3470]], "Wan Jun, the Coppermaul": [[5458, 5581], [3470, 3557]], "Red, the Mysterious Swordswoman": [[5581, 5630], [3557, 3612]], "Chief Disciple of the Seven-Stars": [[5630, 5807], [3612, 3687]], "Wu Lengshuang, the Soft Sword": [[5954, 6039], [3820, 3885]], "Yubi, No. 21 Swordfighter Puppet": [[6039, 6092], [3885, 3972]], "Grief-Stricken Jin": [[6193, 6245], [4268, 4344]], "One-Eyed Archer": [[6464, 6500], [4438, 4493]], "You Loong, the Frenzied": [[6282, 6315], [4493, 4571]], "Yan Qiansui, the Zither Maiden": [[6155, 6193], [4344, 4385]], "Heartpiercer, Elite Shadow Warden": [[6415, 6464], [4088, 4142]], "Acolyte Guhe": [[6245, 6282], [4064, 4088]], "Gold-Masked One (3/5)": [[6380, 6415], [4385, 4438]], "Gold-Masked One (4/5)": [[7062, 7125], [5192, 5262]], "Blizzard Blademaster": [[7125, 7169], [5262, 5350]], "Iron Butcher, the Frenzied Brute": [[6500, 6536], [4571, 4617]], "Bi Feng, Giant Saber Commander": [[6536, 6592], [4617, 4690]], "Kui Yanyan, the Deranged": [[6592, 6662], [4690, 4743]], "Jade-Face": [[6766, 6809], [4903, 4991]], "Huangxing, the Kunlun Renegade": [[6809, 6921], [4991, 5115]], "The Puppet Scavenger ve Acolyte Hansui": [[6921, 7062], [5115, 5192]], "Yuding, No. 12 Crescent Blade Puppet": [[7169, 7235], [5350, 5447]], "Qiu Feng, the Crimson Boneblade": [[7235, 7274], [5447, 5513]], "Lei Dang, the Order's Envoy": [[7418, 7548], [5643, 5854]], "Mo Yuan, Leader of the Bastion of Mo": [[7274, 7418], [5513, 5643]], "The Crusher and the Saw": [[8115, 8300], [6230, 6362]], "Leng Tu, Herald of the Veil": [null, [6362, 6584]], "Meng Hua": [null, [6584, 6685]], "Zuo Shang": [[9063, 9354], [6685, 7044]]};
// Vuruşların MetaBot'taki klipleri: hareket kimliği, başka sayfadaysa sayfa#kimlik
const KLIP = {"Jagged Steel, the Frenzied Brute": {"Üç vuruşluk pala kombosu": "mob-man-elite-sword-skill-combo-01", "Beş vuruşluk kombo": "mob-man-elite-sword-skill-combo-02", "Çılgın kesikler": "mob-man-elite-sword-ca"}, "Peng Meng, the Axemaster": {"Tutma": "ca-01-gex", "Omuz atarak giden kombo": "skill-02", "Ayağını yere vurması": "skill-06"}, "Hua, Deadly Betrothed": {"Çiçekli büyük kılıç kombosu": "skill-01", "Dönerek saplama": "skill-02", "Kesip tutma": "ca-01-gex"}, "The Hunt": {"Havadan gelen saldırı": "the-hunt-hunter-of-the-order#special-attack-06", "Sekiz vuruşluk kanca kombosu": "p2-special-attack-03", "Zincirle çekip tutma": "p2-skill-05", "Dört kollu saplama": "p2-heavy-attack-02", "Kasırga": "p2-skill-06"}, "Hua Qianxiao, the Sword Fanatic": {"Sarhoş numarasıyla tutma": "gex-01", "Havadan fırlattığı kılıçlar": "zui-atk-02"}, "Jing Ye, the Outlaw": {"Sıçrayıp yarma": "skill-01", "Saplamalı pala kombosu": "skill-04", "Ağır çift yarma": "skill-03"}, "Stone Hand Iron Fever": {"Uçan pençe kombosu": "skill-06-ying", "Koşarak tekme serisi": "special-attack-07-l-he", "Sıçrayıp pençeyle tepme": "special-attack-hu-04c", "Hücum edip fırlatma": "gex-01"}, "Bai Chilian, Lady of the Twin Serpents": {"Hücumlu saplama": "bai-chilian-lady-of-the-twin-serpents#special-attack-05"}, "Zhuo Bi, the Gatekeeper": {"Elinin tersiyle kalkan darbesi": "special-attack-01-c", "Altı vuruşluk kalkan kombosu": "skill-13-blue", "Kalkanı çevirip tutma": "gex-01", "Kalkanla sıçrayıp ezme": "skill-01"}, "Master Bi Yuan": {"Gecikmeli yarma": "middle-attack-02-b", "Sıçrayıp yarma": "dodge-attack-f-01", "Savunma duruşu": "gp-01"}, "Master Bi Hai": {"Kükreyen şok dalgası": "bi-hai-skill-01-normal-speed"}, "Dusk, the Puppeteer": {"Dev eller": "skill-07-down-big-hand", "Üç kuklayla saldırı": "skill-summon-siege", "Dönüşlü geri çekilme kombosu": "skill-4hit", "Altı vuruşluk savrulma": "skill-6hit", "Dört vuruşluk karşı kombo": "skill-4hit-02", "Takip eden mermiler": "skill-gatling"}, "Yuzan, No. 3 Musician Puppet": {"Mavi ses bıçakları": "yu-zan-skill-04-blue-eye", "Kırmızı ses bıçakları": "yu-zan-skill-04-red-eye", "Pipayla hücum": "yu-zan-normal-attack-03"}, "Mu Xiaokui": {"Sıçrayışlı kılıç kombosu": "double-sword-special-attack-06", "Geri çekilirken kesik dalgası": "special-attack-02", "Çift kılıçla tutma": "ca-01-gex", "Kırmızı mavi kılıç sarmalı": "mu-xiaokui-queen-of-iron-and-jade#double-sword-special-attack-07"}, "Acolyte Yanru": {"Ateş topu yağmuru": "huo-stand-magic-fire-ball-shoter", "Ateş halkası": "huo-round-skill-fire-ring", "Alev püskürtme": "huo-stand-magic-charge-fan-fire"}, "Blaze, Shadow Warden Captain": {"Çekiç fırtınası": "blaze-phosphor-consciousness#red-p2-skill-03", "Yanan tutuş": "blaze-phosphor-consciousness#red-p2-gex-01", "Havaya attığı ateş halkası": "blaze-phosphor-consciousness#red-p2-ca-03"}, "Cavalrybane, Elite Shadow Warden": {"Havada dönüş": "yellow-mo-dao-skill-02", "Tepeden ağır yarma": "yellow-mo-dao-special-attack-04", "Çift vuruş": "yellow-mo-dao-skill-01"}, "Wu Xuan, the Fallen General": {"Topuzu başının üstünde çevirme": "skill-04", "Yere üst üste vurma": "skill-02", "Dört vuruşluk topuz kombosu": "attack-04-b", "Tutup fırlatma": "grab-01-gex"}, "Gu Wanyue, the Wailing Wraith": {"Çığlık ve tutma": "gex-01", "Uçarak dönüp üstüne inme": "gex-04", "Kaybolup üstüne dalma": "gex-03"}, "Xie Qiudong, the Divine Healer": {"Geri itip saplama": "dodge-attack-b", "Kan emen tutuş": "ca-01-gex", "Üç vuruşluk kırbaç": "special-attack-01", "Kök yelpazesi": "special-attack-02-4wave"}, "Chang Hong, the Thunder Spear": {"Dönerek havadan çakılma": "special-04", "Savunma duruşu karşılığı": "skill-gp-normal", "Mızrakla tutuş": "grab-01-gex", "Yıldırımlı dalış": "ca-01", "Atın şahlanması": "chang-hong-the-thunder-lancer#p2-special-02"}, "You Loong, Leader of the Blackwater Crew": {"Dört vuruşluk zıpkın kombosu": "skill-05-b", "Su püskürtme": "special-attack-02-01", "Zıpkını tepeden indirme": "aqua-killer-special-02"}, "Flame, Lion Dance Grandmaster": {"Üçlü pençe kombosu": "skill-13", "Geri sekerken ateş topu": "skill-05", "Dönerek atılıp tepme": "skill-01"}, "Soulclaimer, Elite Shadow Warden": {"Dönerek kanca kombosu": "yellow-shuang-gou-skill-05", "Sırtı dönük süpürme": "yellow-shuang-gou-special-attack-05", "Sıçrayıp yarma": "yellow-shuang-gou-skill-01", "Taklayla dönen kancalar": "yellow-shuang-gou-special-attack-06"}, "Zhu Yuan, the Searing Blade": {"Üçlü kesik": "skill-01", "Dönerek büyük yarma": "skill-06", "Büyük sıçrayış": "skill-05"}, "Corpse-Eating Xue": {"Çığlık ve tutma": "ca-01-gex", "Yere çivileyen tutma": "ca-02-gex", "Dört vuruşluk tırmık kombosu": "special-04", "Yükselen üçlü kombo": "special-15"}, "Wan Jun, the Coppermaul": {"Üçlü çekiç kombosu": "skill-04", "Tutup fırlatma": "ca-01-gex", "Tepeden ağır vuruş": "heavy-attack-01"}, "Red, the Mysterious Swordswoman": {"Havada yürüyerek yaptığı kombo": "sword-skill-02", "Dört vuruşluk kılıç kombosu": "sword-skill-01", "Geri sıçrayıp saplama": "sword-special-04"}, "Chief Disciple of the Seven-Stars": {"Üçlü savuruş": "jian-ou-skill-04", "Atılıp kesme": "jian-ou-skill-01", "Çakılan üçlü darbe": "jian-ou-skill-07"}, "Wu Lengshuang, the Soft Sword": {"Savuşturma sonrası saplama": "skill-04", "Dönerek üçlü kırbaç": "light-attack-01-e", "Dönerek ileri sıçrayış": "anti-projectile", "Geri çekilirken kırbaç": "skill-03"}, "Yubi, No. 21 Swordfighter Puppet": {"Yedi vuruşluk kılıç kombosu": "skill-03", "Büyük dönüş": "ca-01", "Beş vuruşluk kombo": "skill-02", "Tekmeyle atılıp saplama": "skill-08"}, "Grief-Stricken Jin": {"Havaya fırlatılıp atılma": "red-troop-05-special-attack-e"}, "One-Eyed Archer": {"Göz ışınları": "du-yan-skill-07", "Atılıp fırlatma": "du-yan-ca-01-gex"}, "You Loong, the Frenzied": {"Dört vuruşluk zıpkın kombosu": "skill-05-b", "Zıpkınla sıçrayıp vurma": "skill-05-c", "Aşağı yarma": "aqua-killer-special-02", "Dalga kombosu": "aqua-killer-skill-03"}, "Yan Qiansui, the Zither Maiden": {"Zitherle yere vurma": "skill-05"}, "Heartpiercer, Elite Shadow Warden": {"Havadan bıçak yağmuru": "shuang-yue-skill-01"}, "Acolyte Guhe": {"Zehir yaylımı": "du-super-shot-ball", "Işınlanma": "du-reset"}, "Blizzard Blademaster": {"Uzun kılıçla tutma": "gex-01", "Saplayıp sıçrayan kesik": "skill-01", "Uzaktan kar dalgası": "skill-power-slash"}, "Iron Butcher, the Frenzied Brute": {"Üçlü balta kombosu": "mob-man-elite-axe-combo-01", "Sıçrayan balta serisi": "mob-man-elite-axe-special-attack-01", "Ateş bombası": "mob-man-elite-axe-special-attack-03-grenade"}, "Bi Feng, Giant Saber Commander": {"Dönüp sıçrayarak yarma": "special-attack-03", "Dönerek pala kombosu": "special-attack-02", "Boğazından tutma": "ca-01-gex-normal"}, "Jade-Face": {"Işınlanıp atış kombosu": "special-skill-01", "Halka atıp atılma": "attack-09-dodge-attack-f", "Kopyayla birlikte kesik": "special-skill-03"}, "Huangxing, the Kunlun Renegade": {"Kalkanla atılma": "skill01", "Süpüren kılıç darbesi": "combo-02-d", "Kalkan arkasından karşılık": "hold-deflect-attack", "Kesip kafayla dalma": "huangxing-the-whirling-executioner#skill-c6"}, "The Puppet Scavenger ve Acolyte Hansui": {"Kukla: orak kombosu": "skill-10", "Kukla: bıçak kafesi": "gex", "Hansui: buz küresi": "acolyte-hansui#bing-range-attack-02-blue-puck", "Hansui: buz sarkıtları": "acolyte-hansui#bing-range-attack-03-red-big-spear"}, "Yuding, No. 12 Crescent Blade Puppet": {"Uzaktan gecikmeli yarma": "yu-ding-skill-02", "Dönüşlü uzun kombo": "yu-ding-skill-05", "Güçlendirilmiş dönüş": "yu-ding-skill-06"}, "Qiu Feng, the Crimson Boneblade": {"Kayarak dönüşlü kombo": "red-shadow-bone-blade-attack-5hit", "Uçan tekme": "red-shadow-bone-blade-skill-punch", "Yandan çift dalga": "red-shadow-bone-blade-attack-l-2wave", "Bıçak yaylımı": "red-shadow-bone-blade-skill-back6wave"}, "Lei Dang, the Order's Envoy": {"Dönerek top kombosu": "skill-12", "Top koluyla tutma": "grab-command", "Çift yumruk": "lei-dang-one-armed-tiger#p2-skill-04", "Yakından tutup çarpma": "lei-dang-one-armed-tiger#p2-grab-close", "Gökten çakılma": "lei-dang-one-armed-tiger#p2-ca"}, "Mo Yuan, Leader of the Bastion of Mo": {"Dönen kılıç fırtınası": "skill-02", "Taklayla dalga": "skill-14", "Süpürüp saplama": "skill-01", "Ani saplama": "tang-skill-06"}, "The Crusher and the Saw": {"Ezip tutma": "phase1-gex-01", "Demir top fırtınası": "phase1-critical-art-01", "Zincirli kombo": "phase1-atk-f-l-03", "Havada dönüp çakılma": "the-crusher-earthshattering-form#phase2-skill-03", "Gard kıran üçlü": "the-crusher-earthshattering-form#phase2-skill-02"}, "Leng Tu, Herald of the Veil": {"Dönen yen kombosu": "skill-06"}, "Meng Hua": {"Ateş topu": "skill-03-fire-new", "Yelpazeyle dalış": "skill-06", "Yelpaze fırlatma": "skill-01", "Yelpazeyle yakalama": "gex-02"}, "Zuo Shang": {"Dört vuruşluk pelerin kombosu": "skill-06-fast", "Arenayı geçip tutma": "grab-command-fast", "Kılıç yağmuru": "p2-skill-17"}};
