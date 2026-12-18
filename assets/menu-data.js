/* Speisekarte Mittagstisch – Daten aus FINAL LUNCH 2027.pdf (Stand 12/2026) (geteilt von Speisekarte & Catering) */
const ALLERGENS = {
  1:['Glutenhaltiges Getreide','Cereals containing gluten'],2:['Krebstiere','Crustaceans'],3:['Eier','Eggs'],4:['Fisch','Fish'],
  5:['Erdnüsse','Peanuts'],6:['Sojabohnen','Soybeans'],7:['Milch','Milk'],8:['Schalenfrüchte (Nüsse)','Nuts'],9:['Sellerie','Celery'],
  10:['Senf','Mustard'],11:['Sesamsamen','Sesame seeds'],12:['Schwefeldioxid & Sulfite','Sulphur dioxide & sulphites'],13:['Lupine','Lupin'],14:['Weichtiere','Molluscs']
};
// [nr, name (string | [de,en]), devanagari, allergens, de, en, flags {v:veg, s:scharf}, price?]
const CATS = [
  { id:'neu', de:'Neu auf der Karte', en:'New Arrivals', hi:'नया', rice:1, sub:['Frisch dazugekommen – probieren Sie unsere Neuen.','Just arrived – try our newest dishes.'], items:[
    ['N1','Chicken Korma','चिकन कोरमा',[7,8],'Zarte Hähnchenstücke in einer milden, cremigen Sauce aus Sahne, Cashews und aromatischen indischen Gewürzen.','Tender pieces of chicken in a mild, flavourful creamy sauce made from cream, cashews and Indian spices.',{},12],
    ['N2','Paneer Dopiaza','पनीर दोप्याज़ा',[7,8],'Paneer in einer reichhaltigen Zwiebel-Tomaten-Sauce mit zwei Arten von Zwiebeln und ausgewogenen Gewürzen.','Paneer cooked in a rich onion-tomato gravy with two styles of onions and balanced spices.',{v:1},10],
    ['N3','Dal Palak Kichdi','दाल पालक खिचड़ी',[7,8],'Herzhaftes Reis-Linsen-Gericht mit frischem Spinat, verfeinert mit aromatischen indischen Gewürzen.','Hearty rice and lentil dish with fresh spinach, enhanced with aromatic Indian spices.',{v:1,vg:1},10],
    ['N4','Chicken Vindaloo','चिकन विंदालू',[7,8],'Zarte Hähnchenstücke in einer feurig-scharfen, würzig-säuerlichen Sauce nach traditioneller goanischer Art.','Tender chicken pieces in a fiery, tangy sauce in traditional Goan style.',{s:1},12],
    ['N5',['Rajma Bowl','Rajma Bowl'],'राजमा',[7,8],'Rote Kidneybohnen in einer aromatisch gewürzten Tomatensauce, serviert mit duftendem Basmatireis und Salat.','Red kidney beans in a flavourful spiced tomato sauce, served with fragrant basmati rice and salad.',{v:1,vg:1},13.9],
  ]},
  { id:'salat', de:'Salat', en:'Salad', hi:'सलाद', sub:['Frisch & leicht zum Start.','Fresh and light to start.'], items:[
    [100,['Mix Salat','Mixed Salad'],'',[],'Grüner Salat mit Tomaten und Karotten.','Green salad with tomatoes and carrots.',{v:1},4.95],
    [101,['Fruit Salat','Fruit Salad'],'',[],'Bunte Auswahl an frischen, saisonalen Früchten.','Colourful selection of fresh, seasonal fruits.',{v:1,vg:1},4.95],
    [102,['Hähnchen Salat','Chicken Salad'],'',[],'Salat mit gegrilltem Hähnchen.','Salad with grilled chicken and naan.',{},9.95],
  ]},
  { id:'fisch', de:'Fisch', en:'Fish', hi:'मछली', price:13.9, rice:1, sub:['Von der Küste – wie in Udupi.','From the coast – just like in Udupi.'], items:[
    [103,['Fisch Curry','Fish Curry'],'फिश करी',[4,7,8],'Heilbutt, sanft gegart in einer würzigen Zwiebel-Tomaten-Sauce.','Halibut gently braised in a spiced onion and tomato sauce.',{}],
  ]},
  { id:'veg', de:'Vegetarisch', en:'Vegetarian', hi:'शाकाहारी', price:10, rice:1, sub:['Das Herz der südindischen Küche.','The heart of South Indian cooking.'], items:[
    [104,'Aloo Gobi Masala','आलू गोभी मसाला',[7,8],'Kartoffeln und Blumenkohl, gekocht in einem klassischen Masala mit Tomaten, Zwiebeln und aromatischen indischen Gewürzen.','Potatoes and cauliflower cooked in a classic masala with tomatoes, onions and aromatic Indian spices.',{v:1,vg:1}],
    [105,'Aloo Dopiaza','आलू दोप्याज़ा',[7,8],'Kartoffeln in einer reichhaltigen Zwiebel-Tomaten-Sauce mit zwei Arten von Zwiebeln und ausgewogenen Gewürzen.','Potatoes cooked in a rich onion-tomato gravy with two styles of onions and balanced spices.',{v:1}],
    [106,'Banarasi Baingan','बनारसी बैंगन',[7,8],'Auberginen, langsam gegart in einer Banarasi-Masala.','Baby eggplant slowly cooked in a Banarasi-style masala with aromatic spices and gentle sweetness.',{v:1}],
    [107,['Eier Curry','Egg Curry'],'अंडा करी',[7,8],'Gekochte Eier, sanft gegart in einer würzigen Zwiebel-Tomaten-Sauce.','Boiled eggs simmered in a spiced onion and tomato gravy.',{v:1}],
    [108,'Mushroom Hara Damija','मशरूम हरा दामिज़ा',[7,8],'Champignons, sanft gegart mit frischen Kräutern, aromatischen Gewürzen und einem Hauch Sahne.','Mushrooms gently cooked with fresh herbs, aromatic spices and cream.',{v:1}],
    [109,'Matar Paneer','मटर पनीर',[7,8],'Paneerwürfel und grüne Erbsen in einer würzigen Zwiebel-Tomaten-Sauce.','Paneer cubes and green peas cooked in a spiced onion and tomato gravy.',{v:1,vg:1}],
    [110,['Gemischtes Gemüse','Mixed Vegetables'],'मिक्स सब्ज़ियाँ',[7],'Eine Auswahl an Gemüse in einer milden Zwiebel-Tomaten-Sauce mit indischen Gewürzen.','A selection of vegetables cooked in a mild onion and tomato gravy.',{v:1,vg:1}],
    [111,'Paneer Makhni','पनीर मक्खनी',[7,8],'Weiche Paneerwürfel in einer cremigen Tomaten-Butter-Sauce.','Soft paneer cubes simmered in a creamy tomato-butter sauce.',{v:1}],
    [112,'Maharani Dal','महारानी दाल',[7],'Langsam geschmorte schwarze Linsen und Kidneybohnen in einer cremigen Sauce mit Butter und indischen Gewürzen.','Slow-simmered black lentils and kidney beans in a creamy sauce with butter and Indian spices.',{v:1}],
    [113,'Gobhi Kaju Mattar','गोभी काजू मटर',[7,8],'Blumenkohlröschen mit grünen Erbsen und gerösteten Cashews in einer mild-nussigen Sauce mit indischen Gewürzen.','Cauliflower florets with green peas and roasted cashews in a mild, nutty gravy with Indian spices.',{v:1}],
    [114,'Palak Paneer','पालक पनीर',[7,8],'Weiche Paneerwürfel in einer feinen Spinatpurée-Sauce, mild gewürzt mit indischen Gewürzen.','Soft paneer cubes simmered in a smooth spinach purée, gently seasoned with Indian spices.',{v:1}],
    [115,'Dal Tadka','दाल तड़का',[7],'Cremige gelbe Linsen, verfeinert mit Kreuzkümmel, Knoblauch und getrockneten roten Chilis in Ghee.','Creamy yellow lentils tempered with cumin, garlic and dried red chilies in ghee.',{v:1,vg:1}],
  ]},
  { id:'chicken', de:'Hähnchen', en:'Chicken', hi:'चिकन', price:12, rice:1, sub:['Aus dem Tandoor und dem Topf.','From the tandoor and the pot.'], items:[
    [116,['Chicken Tikka Masala','Murg Tikka Masala'],'चिकन टिक्का मसाला',[7,8],'Tandoori-gegrillte Hähnchenstücke in einer cremigen Tomaten-Butter-Sauce mit ausgewählten indischen Gewürzen.','Tandoor-grilled chicken pieces in a creamy tomato-butter sauce with selected Indian spices.',{s:1}],
    [117,'Butter Chicken','बटर चिकन',[7,8],'In Gewürzen mariniertes Hähnchen aus dem Tandoor, gegart in einer cremigen Tomaten-Butter-Sauce.','Chicken marinated in spices, grilled in the tandoor and simmered in a creamy tomato-butter sauce.',{}],
    [118,['Hühnchen Curry','Chicken Curry'],'चिकन करी',[7],'Schonend geschmortes Hähnchen in einer würzigen Zwiebel-Tomaten-Sauce.','Chicken slowly braised in a spiced onion and tomato gravy.',{}],
    [119,'Murg Palak','चिकन पालक',[7,8],'Zartes Hähnchen, sanft gegart in einer feinen Spinatpurée-Sauce, mild gewürzt mit indischen Gewürzen.','Tender chicken simmered in a smooth spinach purée, gently seasoned with mild Indian spices.',{}],
    [120,'Chicken Mughlai','चिकन मुग़लई',[7,8],'Hähnchen in einer cremigen Mughlai-Sauce aus Ei, Cashew, Zwiebeln und fein abgestimmten Gewürzen.','Chicken cooked in a creamy Mughlai-style gravy with egg, cashew, onion and delicate aromatic spices.',{}],
    [121,'Chicken Dopiaza','चिकन दोपियाज़ा',[7],'Zartes Hähnchen in einer kräftigen Zwiebel-Tomaten-Sauce mit zwei Arten von Zwiebeln und ausgewogener Würze.','Tender chicken cooked in a rich onion-tomato gravy with two styles of onions and balanced spices.',{}],
    [122,['Hühnchen Mango Curry','Chicken Mango Curry'],'आम चिकन करी',[7,8],'Zarte Hähnchenstücke in einer mild-würzigen Sahnesauce mit Alphonso-Mangopüree.','Tender chicken pieces in a lightly spiced creamy sauce with Alphonso mango pulp.',{}],
    [123,'Chicken Chilli Masala','चिकन चिली मसाला',[8],'Zartes Hähnchen in einer reichhaltigen Patiala-Sauce mit Tomaten, Zwiebeln, Paprika und kräftigen indo-chinesischen Aromen.','Tender chicken cooked in a rich Patiala-style gravy with tomatoes, onions, peppers and bold Indo-Chinese flavours.',{s:1}],
  ]},
  { id:'lamm', de:'Lamm', en:'Lamb', hi:'गोश्त', price:13.9, rice:1, sub:['Langsam geschmort, tief aromatisch.','Slow-braised, deeply aromatic.'], items:[
    [124,['Lamm Curry','Lamb Curry'],'लैम्ब करी',[7],'Langsam geschmortes Lamm in einer würzigen Zwiebel-Tomaten-Sauce.','Lamb slowly braised in a spiced onion and tomato gravy.',{}],
    [125,'Gosht Palak','गोश्त पालक',[7,8],'Zartes Lamm, sanft gegart in einer feinen Spinatpurée-Sauce mit milden indischen Gewürzen.','Tender lamb simmered in a smooth spinach purée, gently seasoned with mild Indian spices.',{}],
    [126,'Gosht Aloo','आलू गोश्त',[7],'Zartes Lamm mit Kartoffeln in einer kräftigen Zwiebel-Tomaten-Sauce, traditionell gewürzt.','Tender lamb cooked with potatoes in a rich onion and tomato gravy with traditional spices.',{s:1}],
    [127,['Lamm Badami','Lamb Badami'],'लैम्ब बादामी',[7,8],'Saftige Lammstücke, sanft gegart in einer cremigen Mandelsauce mit aromatischen Gewürzen und einem Hauch Kardamom.','Juicy lamb pieces gently braised in a creamy almond-based gravy with aromatic spices and a hint of cardamom.',{}],
    [128,['Lamm Gobhiwala','Lamb Gobhiwala'],'लैम्ब गोभीवाला',[7],'Zartes Lamm mit Blumenkohlröschen, gegart in einer würzigen Zwiebel-Tomaten-Sauce.','Tender lamb simmered with cauliflower florets in a spiced onion and tomato gravy.',{s:1}],
  ]},
  { id:'brot', de:'Brot', en:'Bread', hi:'रोटी', sub:['Frisch aus dem Tandoor – perfekt zum Tunken. Happy Hour Mo, Mi & Fr 19–20 Uhr: Ihr Lieblings-Fladenbrot zum Curry.','Fresh from the tandoor – perfect for dipping. Happy hour Mon, Wed & Fri 7–8 pm: your favourite flatbread with your curry.'], items:[
    [129,'Tandoori Roti','तंदूरी रोटी',[1],'Fladenbrot aus Sauerteig, im Tandoor gebacken.','Sourdough flatbread baked in a tandoor.',{v:1,vg:1},2.95],
    [130,['Chapati Ghee','Chapati Ghee / Phulka'],'चपाती',[1],'Vollkornfladenbrot, frisch gebacken und über offener Flamme aufgeblasen.','Whole wheat flour, freshly cooked and puffed over flame for a delicate, airy texture.',{v:1},2.95],
    [131,'Tandoori Butter Roti','',[1],'Gebuttertes Sauerteigbrot.','Buttered sourdough bread.',{v:1},2.95],
    [132,'Naan','नान',[1],'Fladenbrot aus feinstem Mehl.','Flatbread made from finest flour.',{v:1},3.95],
    [133,'Butter Naan','बटर नान',[1],'Gebuttertes Fladenbrot aus feinstem Mehl.','Buttered flatbread made from the finest flour.',{v:1},3.95],
    [134,'Garlic Naan','गार्लिक नान',[1],'Herzförmiges Fladenbrot mit Knoblauch.','Heart-shaped flatbread with garlic.',{v:1},3.95],
    [135,'Paratha Lachhedar','लच्छेदार पराठा',[1],'Speziell blättriges Brot aus Vollkornmehl, mit Butter gebacken.','Special flaky ring bread made from wholemeal flour baked with butter.',{v:1},4.95],
    [136,'Cheese Naan','',[1,7],'Fladenbrot gefüllt mit Käse.','Bread filled with cheese.',{v:1},4.95],
    [137,'Cheese Garlic Naan','',[1,7],'Fladenbrot gefüllt mit Käse und mit Knoblauch bestrichen.','Bread filled with cheese and brushed with garlic paste.',{v:1},4.95],
    [138,'Hara Naan','हरा नान',[1,7],'Fladenbrot gefüllt mit Erbsen und Käse.','Flatbread filled with green peas and homemade cheese.',{v:1},5.95],
    [139,'Keema Naan','कीमा नान',[1,7],'Fladenbrot gefüllt mit gehacktem Lammfleisch.','Flatbread stuffed with finely chopped lamb.',{},7.95],
    [140,'Peshwari Naan','पेशावरी नान',[1,7],'Fladenbrot, gefüllt mit einer zarten Mischung aus Kokosnuss, Mandeln, Rosinen und milden Gewürzen, leicht gebacken und mit Butter verfeinert.','Soft naan filled with a delicate blend of coconut, almonds, raisins and gentle spices, lightly baked and finished with butter.',{v:1},6.95],
    [141,'Paneer Paratha','पनीर पराठा',[1,7],'Weiches Paratha, gefüllt mit gewürztem Paneer, in der Pfanne goldbraun geröstet und mit Ghee verfeinert.','Soft paratha stuffed with spiced paneer, pan-roasted until golden and finished with ghee.',{v:1},6.95],
    [142,'Aloo Paratha','आलू पराठा',[1],'Weiches Paratha, gefüllt mit fein gewürzten Kartoffeln, in der Pfanne goldbraun gebraten und mit Ghee verfeinert.','Soft paratha stuffed with delicately spiced potatoes, pan-roasted until golden and finished with ghee.',{v:1},6.95],
    [143,'Crazy Naan','',[1,7],'Scharf gewürztes Fladenbrot.','Spicy flatbread.',{v:1,s:1},4.95],
  ]},
];
// drinks: [nr, name|[de,en], sizes [[size, price]], desc?|[de,en]]
const S24=['0,2','0,4'];
const DRINKS = [
  { de:'Wasser', en:'Water', items:[[1,['Mit Kohlensäure','Sparkling'],[['0,2',2.5],['0,7',5]]],[2,['Still','Still'],[['0,2',2.5],['0,7',5]]]] },
  { de:'Erfrischungsgetränke', en:'Sodas', items:['Coca Cola','Coca Cola Zero','Sprite','Spezi','Fanta','Bitter Lemon','Tonic Water','Wildberry'].map((n,i)=>[i+3,n,[['0,2',2.5],['0,4',3.5]]]) },
  { de:'Nektar & Schorle', en:'Juices', note:['Rapps','Rapps'], items:[['Apfel','Apple'],['Maracuja','Passion fruit'],['Johannisbeere','Blackcurrant'],['Mango','Mango'],['Guave','Guava']].map((n,i)=>[i+11,n,[['0,2',2.5],['0,4',3.5]]]) },
  { de:'Frisch & hausgemacht', en:'Fresh & homemade', items:[
    [16,['Orangensaft','Orange juice'],[['0,2',3.5]]],[17,['Wassermelone','Watermelon'],[['0,2',3.5]]],
    [18,'Dry Fruit Smoothie',[['0,4',4.95]],['Datteln, Feigen, Cashew, Mandel, Pistazie und Kuhmilch','Dates, figs, cashews, almonds, pistachios and cow’s milk']] ]},
  { de:'Lassi', en:'Lassi', note:['Dhahi Handi','Dhahi Handi'], items:[
    [19,'Mango Lassi',[['0,2',3.5],['0,4',4.5]]],[20,'Bombay Lassi',[['0,4',4.5]]],[21,['Salziger Lassi','Salty Lassi'],[['0,4',4.5]]],
    [22,'Dry Fruit Lassi',[['0,4',6.5]]],[23,['Kokosnuss Lassi','Coconut Lassi'],[['0,4',4.5]]],[24,['Bananen Lassi','Banana Lassi'],[['0,4',4.5]]] ]},
  { de:'Bier', en:'Beer', items:[
    [25,'Kingfisher (Indien)',[['0,3',4.5]]],[26,'Pils',[['0,3',4.5],['0,5',5.5]]],[27,['Pils alkoholfrei','Alcohol-free Pils'],[['0,3',4.5]]],
    [28,['Weißbier / Hefe','Wheat beer'],[['0,5',5.5]]],[29,['Hefeweizen alkoholfrei','Alcohol-free wheat beer'],[['0,5',5.5]]],
    [30,'Radler',[['0,5',5.5]]],[31,'Colabier',[['0,5',5.5]]],[32,['Radler alkoholfrei','Alcohol-free Radler'],[['0,5',5.5]]] ]},
  { de:'Refresher', en:'Refresher', items:[
    [33,'Mint Me',[['0,2',2.5]],['Minze, Zitronensaft, Holunderblütensirup, Soda','Mint, lemon juice, elderflower syrup, soda']],
    [34,['Eistee','Ice Tea'],[['0,2',2.5]],['Pfirsich / Zitrone','Peach / Lemon']],
    [35,'Narangi',[['0,2',2.5]],['Maracuja, Orange, Mango, Soda','Passion fruit, orange, mango, soda']],
    [36,'Cucumba',[['0,2',2.5]],['Gurke, Basilikum, Zitrone, Soda','Cucumber, basil, lemon, soda']],
    [37,'Wildberry Limo',[['0,2',2.5]],['Johannisbeere, Cranberry, Zitrone, Soda','Currant, cranberry, lemon, soda']] ]},
];
const PICKS = [117, 112, 134];

/* ===== Abendkarte – Daten aus 'abend karte.pdf' (Stand 12/2026) ===== */
// Preis: Zahl oder Varianten [[[de,en], preis], …]; Flags: v vegetarisch, vg vegan, s scharf
const ABEND_CATS = [
  { id:'a-salat', de:"Salate & Suppen", en:"Salads & Soups", hi:'सलाद', sub:["Frisch, leicht und wärmend.", "Fresh, light and warming."], items:[
    [213,"Murga Salad",'',[7],"Knackiger Römersalat, in einem cremigen Dressing geschwenkt, mit gegrilltem Hähnchen, knusprigen Croutons und gehobeltem Paneer garniert.","Crisp romaine lettuce tossed in a creamy dressing, topped with grilled chicken, crunchy croutons and shaved paneer.",{},12.9],
    [214,"Sport Salad",'',[3, 4, 7],"Tanke Energie für den Tag: proteinreicher Salat mit Kichererbsen, Paprika, gekochten Eiern, Thunfisch und gehobeltem Paneer. Dressing: Joghurt oder French.","Fuel your day: protein-rich greens with chickpeas, bell peppers, boiled eggs, tuna and paneer shavings. Dressing: yoghurt or French.",{},14.9],
    [215,"Caprese",'',[7],"Frische Mozzarella und reife Tomaten, geschichtet mit Basilikum, verfeinert mit Olivenöl und einer Prise Gewürz.","Fresh mozzarella and ripe tomatoes layered with basil, finished with olive oil and balsamico and a touch of seasoning.",{"v": 1},9.9],
    [216,["Gemischter Salat", "Mixed Salad"],'',[],"Salat mit Mais, Gurken, Karotten und Tomaten.","Lettuce with capsicum, cucumbers, carrots, and tomatoes.",{"v": 1},5.9],
    [217,"Murg Shorba",'',[1, 7],"Hühnersuppe.","Chicken soup.",{},5.9],
    [218,"Dal Shorba",'',[1, 7],"Linsensuppe.","Lentil soup.",{"v": 1, "vg": 1},4.9],
    [219,"Tamatar Shorba",'',[1, 7],"Tomatensuppe.","Tomato soup.",{"v": 1, "vg": 1},4.9],
    [220,"Raita / Boondi Raita",'',[7],"Erfrischender Joghurt mit frischen Zwiebeln, Gurken und Gewürzen – als Boondi Raita mit kleinen Linsenbällchen.","Refreshing yoghurt with fresh onions, cucumber and spices – as boondi raita with small lentil balls.",{"v": 1},4.9],
    [221,"Thoda Kanda",'',[],"Frisch gehackte Zwiebeln mit Zitrone und grünen Chilis.","Fresh chopped onions with lemon and green chillies.",{"v": 1},2.5],
  ]},
  { id:'a-snacks', de:"Kleinigkeiten", en:"A Little This & That", hi:'चाट', sub:["Zum Teilen, Knabbern und Anfangen.", "For sharing, nibbling and starting."], items:[
    [222,"Papadam / Masala Papadam",'',[],"Knuspriger Papad belegt mit frischen Tomaten, Zwiebeln, Kräutern, Gewürzen und einem Spritzer Zitrone.","Crisp papad topped with fresh tomatoes, onions, herbs, spices, and a splash of lemon.",{"v": 1, "vg": 1},[[["Papadam", "Papadam"], 3.0], [["Masala Papadam", "Masala Papadam"], 4.9]]],
    [223,["Pakoda", "Pakoda"],'',[7],"Hähnchen, Garnelen, Gemüse oder Paneer – kräftig mariniert, in gewürztem Kichererbsenteig frittiert.","Chicken, prawn, vegetable or paneer – marinated in a bold mix, coated in a seasoned gram-flour batter and deep-fried.",{},[[["Hähnchen", "Chicken"], 12.0], [["Garnelen", "Prawn"], 16.0], [["Gemüse", "Vegetable"], 10.0], [["Paneer", "Paneer"], 12.0], [["Gemischte Platte", "Mixed plate"], 35.0]]],
    [224,["Onion Bhaji", "Onion Pakoda"],'',[7],"Knusprige goldene Fritter aus gewürzten Zwiebelstreifen, zart zur Perfektion frittiert, ein klassischer Straßenimbiss.","Crisp golden fritters of spiced onion strands delicately fried to perfection a classic street snack.",{"v": 1, "vg": 1},7.9],
    [225,"Uncle's Chaska",'',[7],"Goldbraun frittierte Käsebissen, gewürzt mit würzigen Chaska-Gewürzen für einen kräftigen, unwiderstehlichen Geschmack.","Golden-fried cheese bites seasoned with tangy chaska spices for a bold, irresistible flavor.",{"v": 1},9.9],
    [226,"Hara Bhara Kebab",'',[],"Knackige Spinat- und Erbsen-Kebabs, leicht gewürzt.","Crisp spinach and green pea kebabs, lightly spiced.",{"v": 1, "vg": 1},7.9],
    [227,"Samosa",'',[1, 7],"Goldene Pyramiden, knusprig und stolz mit einer geheimen Würzmischung aus Kartoffeln und Erbsen in einer warmen Hülle.","Golden pyramids, crisp and proud with a secret spiced potato and peas masala in a warm fold.",{"v": 1, "vg": 1},[[["1 Stück", "1 piece"], 4.0], [["2 Stück", "2 pieces"], 6.9]]],
    [228,"Chicken 069",'',[1, 7],"Knusprig gegrilltes Hühnchen, gewürzt mit kräftigen Gewürzen, über Nacht mariniert.","Crispy grilled chicken tossed with bold spices, kept overnight.",{"s": 1},[[["2 Stück", "2 pieces"], 6.9], [["3 Stück", "3 pieces"], 8.9]]],
    [229,["Gemischte Platte", "Mix Plate"],'',[],"Wähle deine eigene Mischung / lass dich von uns überraschen :)","Choose your own mix / let us surprise you :)",{},null],
  ]},
  { id:'a-tandoori', de:"Tandoori Khazana", en:"Tandoori Khazana", hi:'तंदूर', sub:["Schätze aus dem Lehmofen.", "Treasures from the clay oven."], items:[
    [230,"Signature Chicken Tikka",'',[7],"Hühnchen Tikka in Joghurt- und Gewürzmarinade, gegrillt im Tandoor.","Yogurt & Spice Marinated Chicken Tikka grilled in tandoor.",{},21.9],
    [231,"Chef's Selection Tandoori Mix Grill",'',[4, 7],"Eine kaiserliche Auswahl an Hühnchen, Garnelen und Lamm, im Tandoor gegrillt.","An imperial assortment of chicken, prawns, lamb grilled in tandoor.",{},24.9],
    [232,"Grilled King Prawns",'',[4, 7],"Gegrillte Königsgarnelen, zart und aromatisch, verfeinert mit sanfter indischer Würze.","Grilled king prawns, tender and aromatic, finished with gentle Indian seasoning.",{},26.9],
    [233,"Tangdi Kebab",'',[7],"Hähnchenschenkel, mariniert in Joghurt und Gewürzen, und im Tandoor gegrillt.","Chicken thighs marinated in yogurt and spices and grilled in a tandoor.",{},20.9],
    [234,"Seekh Kebab With Chicken Tikka",'',[7],"Hackfleisch aus Huhn und Lamm, vermischt mit frischen Kräutern, grünen Chilischoten und aromatischen Gewürzen, auf Spieße geformt und im Tandoor bis zur rauchigen Perfektion gegrillt.","Minced chicken and lamb blended with fresh herbs, green chilies, and aromatic spices, shaped onto skewers and flame-grilled in the tandoor to smoky perfection.",{},20.9],
    [235,"Paneer Tikka",'',[7],"Gewürzter Paneer, Gemüse, im Tandoor gegrillt bis zu einem rauchigen Finish.","Spiced paneer, veggies, tandoor-grilled to a smoky finish.",{"v": 1},19.9],
    [236,["Nawabi Malai Tikka", "Creamy Malai Tikka"],'',[7],"Zartes Hähnchen, mariniert in frischer Sahne, Joghurt und feinen königlichen Gewürzen, sanft im Tandoor gegrillt für ein rauchiges, samtiges Finish.","Tender chicken marinated in fresh cream, yogurt, and delicate royal spices, gently grilled in the tandoor for a smoky, velvety finish.",{},21.9],
  ]},
  { id:'a-brot', de:"Brot", en:"Bread", hi:'रोटी', sub:["Frisch aus dem Tandoor und der Pfanne.", "Fresh from the tandoor and the pan."], items:[
    [129,"Tandoori Roti",'',[1],"Vollkorn-Fladenbrot, das in einem Tandoor gebacken wird.","Whole wheat flatbread baked in a tandoor.",{"v": 1, "vg": 1},3.0],
    [130,"Chapati Ghee / Phulka",'',[1],"Vollkorn, über offenem Feuer gepufft oder auf pfanne für eine zarte, luftige Textur.","Whole wheat, freshly cooked and puffed over flame or on a pan for a delicate, airy texture.",{"v": 1},3.5],
    [131,"Tandoori Butter Roti",'',[1],"Vollkornbrot aus dem tandoor, bestrichen mit Butter.","Wheat bread cooked in tandoor brushed with butter.",{"v": 1},3.5],
    [132,"Naan",'',[1],"Tandoor gebackenes Fladenbrot aus bestem Mehl.","Tandoor baked flatbread made from finest flour.",{"v": 1},3.9],
    [133,"Butter Naan",'',[1],"Tandoor gebackenes Fladenbrot aus bestem Mehl bestrichen mit butter.","Tandoor baked buttered flatbread made from the finest flour.",{"v": 1},3.9],
    [134,"Garlic Naan",'',[1],"Fladenbrot mit Knoblauch und mit Butter bestrichen.","Tandoor baked thin flatbread topped with garlic and herbs.",{"v": 1},4.5],
    [135,"Paratha Lachhedar",'',[1],"Geschichtetes, flaches Vollkornbrot, in Ghee gebraten.","Layered flat ring whole wheat bread pan fried with ghee.",{"v": 1},5.5],
    [136,"Cheese Naan",'',[1, 7],"Im tandoor gebackenes Sauerteig-Fladenbrot, gefüllt mit käse.","Tandoor baked flatbread stuffed with cheese.",{"v": 1},5.5],
    [137,"Paneer Chilli Garlic Naan",'',[1, 7],"Brot, gefüllt mit Paneer und Chili, mit Knoblauchpaste bestrichen.","Bread filled with paneer and chilli, brushed with garlic paste.",{"v": 1},6.5],
    [138,"Hara Naan",'',[1, 7],"Fladenbrot gefüllt mit Gewürzen, hüttenkäse, Erbsen und Koriander.","Flatbread filled with spiced paneer, peas and koriander.",{"v": 1},6.5],
    [139,"Keema Naan",'',[1, 7],"Fladenbrot gefüllt mit Lammhackfleisch.","Flatbread stuffed with minced lamb and herbs.",{},7.9],
    [140,"Peshwari Naan",'',[1, 7],"Weiches Naan-Brot, gefüllt mit einer zarten Mischung aus Kokosnuss, Mandeln, Rosinen und milden Gewürzen, leicht gebacken und mit ghee verfeinert.","Soft bread filled with a delicate blend of coconut, almonds, raisins, and gentle spices, lightly baked and finished with butter.",{"v": 1},7.9],
    [141,"Paneer Paratha",'',[1, 7],"Weiches Paratha, gefüllt mit gewürztem Paneer, in der Pfanne geröstet, bis es goldbraun ist, und mit ghee verfeinert.","Soft paratha stuffed with spiced paneer, pan-roasted until golden and finished with butter.",{"v": 1},7.9],
    [142,"Aloo Paratha",'',[1],"Vollkornbrot, gefüllt mit gewürzten Kartoffeln, in der Pfanne geröstet und mit Ghee verfeinert.","Wholewheat bread stuffed with spiced potatoes, pan-roasted and finished with ghee.",{"v": 1},7.9],
    [143,"Crazy Naan",'',[1],"Scharf gewürztes Fladenbrot.","Spicy flatbread.",{"v": 1, "s": 1},5.5],
  ]},
  { id:'a-reis', de:"Basmati-Reisgerichte", en:"Basmati Rice Dishes", hi:'चावल', sub:["In Indien ist Reis mehr als Essen – er ist heilig.", "In India, rice is more than food – it is sacred."], items:[
    [237,"Jeera Rice (Ghee)",'',[],"Gedämpfter Basmati-Reis, gewürzt mit Kreuzkümmelsamen und Ghee.","Steamed basmati rice tempered with cumin seeds.",{"v": 1},10.0],
    [238,"Ghee Egg Fried Rice",'',[3],"Im Wok gebratener Reis, vermischt mit lockerem Ei und leichter Würze.","Wok-fried rice tossed with fluffy egg and light seasoning.",{"v": 1},13.9],
    [239,"Veg Biryani",'',[7, 8],"Duftender Reis, gekocht mit Ghee, gemischtem Gemüse und milden Gewürzen.","Fragrant rice cooked with ghee, mixed vegetables and mild spices.",{"v": 1, "vg": 1},12.9],
    [240,"Chicken Biryani",'',[7, 8],"Aromatischer Reis, gekocht mit Ghee, zartem Huhn und milden Gewürzen.","Aromatic rice cooked with ghee, tender chicken and mild spices.",{},14.9],
    [241,"Prawns Biryani",'',[4, 7, 8],"Aromatischer Basmati-Reis, gekocht mit Ghee, saftigen Garnelen und milden Gewürzen.","Aromatic Basmati rice cooked with ghee, juicy prawns and gentle spices.",{},19.9],
    [242,"Lamm Biryani",'',[7, 8],"Duftender Reis, gekocht mit Ghee, zarten Lammstücken und milden Gewürzen.","Fragrant rice cooked with ghee, tender lamb chunks and mild spices.",{},19.9],
  ]},
  { id:'a-veg', de:"Garden Fresh Veggies", en:"Garden Fresh Veggies", hi:'शाकाहारी', sub:["Gemüse, Paneer und Linsen – das Herz Indiens.", "Vegetables, paneer and lentils – the heart of India."], items:[
    [243,"Palak Paneer",'',[7, 8],"Weiche Würfel aus Paneer, eingebettet in eine erdige grüne Spinatpüree und abgestimmt mit indischen Gewürzen.","Soft cubes of paneer nestled with in earthy green spinach puree and balanced with indian spices.",{"v": 1},14.9],
    [244,"Mattar Paneer",'',[7, 8],"Zarte Perlen aus grünen Erbsen und weichem Paneer schwimmen in einer Zwiebel-Tomaten-Soße, verfeinert mit indischen Gewürzen.","Delicate pearls of green peas and cotton soft paneer drift in an onion tomato gravy perfumed with indian spices.",{"v": 1, "vg": 1},14.9],
    [245,"Aloo Gobi Masala",'',[7, 8],"Blumenkohlröschen und goldene Kartoffeln, langsam in einer königlichen Masala geschmort – sanft gewürzt, reich geschichtet und für ein Festmahl geeignet.","Florets of cauliflower and golden potatoes simmered in a regal masala – gently spiced richly layered, and fit for feast.",{"v": 1, "vg": 1},14.9],
    [246,"Eggplant Bharta",'',[7, 8],"Aubergine, über offener Flambe geröstet, mit Gewürzen und ghee verschmolzen, kräftig und so seelenvoll wie ein Sonnenuntergang.","Smoky baingan roasted over open flame, melded with spices, mustard oil, bold, and as soulful as a sunset.",{"v": 1},15.9],
    [247,"Malai Kofta",'',[7, 8],"Der Himmel ließ Koftas herabfallen, geschmückt mit cashew und Mandeln, ruhend in einer Soße, die von Rose und Kardamom geküsst wird.","Heaven dropped koftas, jeweled with cashews and almonds, rest in a gravy kissed by rose and cardamom.",{"v": 1},15.9],
    [248,"Bombay Aloo",'',[7, 8],"Goldene Kartoffeln, geworfen in duftende Gewürze, voller kräftiger Aromen und mit einem Hauch von säuerlicher Tomate.","Golden potatoes tossed in fragrant spices, bursting with bold flavors and a hint of tangy tomato.",{"v": 1, "vg": 1},14.9],
    [249,"Bhindi Masala",'',[7, 8],"Knackiger Okra, sautiert mit Zwiebeln, Tomaten und kräftigen Gewürzen – dieses trockene Pfannengericht ist erdig und lebendig.","Crisp okra sauteed with onion, tomatoes, and bold spices – this dry-style stir-fry is earthy, vibrant.",{"v": 1, "vg": 1},15.9],
    [250,"Maharani Dal",'',[7, 8],"Eine majestätische Symphonie aus schwarzen Linsen und Kidneybohnen, verfeinert mit Ghee, rauchigen Gewürzen und abgeschlossen mit Sahne.","A majestic symphony of black lentils, kidney beans, enriched with ghee, smoky spices and finished with saffron kissed cream and ghee.",{"v": 1},14.9],
    [251,"Dal Tadka",'',[8],"Sonnenverwöhnte Linsen, langsam zu einer cremigen Perfektion gekocht, dann mit einer feurigen Würzung aus knackigem Kreuzkümmel, Knoblauch und getrockneter roter Chili in Ghee verfeinert.","Sun kissed lentils simmered to creamy perfection,then awakened with a fiery tempering of crackling cumin, garlic and dried red chilli in ghee.",{"v": 1, "vg": 1},14.9],
    [252,["Pindi Chole", "Chana Masala"],'',[7, 8],"Kichererbsen langsam gegart, dunkles Masala aus Granatapfel und gerösteten Gewürzen, kräftig und tief aromatisch.","Chickpeas slow cooked, dark masala of pomegranate and roasted spices, bold, and deeply aromatic.",{"v": 1, "vg": 1},15.9],
    [253,["Mango Curry", "Veg Mango Curry"],'',[7, 8],"Tropische Symphonie aus reifen Mangos, geschmort in einer gewürzten Kokosnuss- und Senfsaatsoße – süß, würzig und sanft feurig.","Tropical symphony of ripe mangoes simmered in a spiced coconut and mustard seed gravy – sweet, tangy, and gently fiery.",{"v": 1},14.9],
    [254,"Veg Korma",'',[7, 8],"Frisch geerntetes Gemüse aus dem Garten, gekocht in einer cremigen Cashew-Mandel-Sauce, zart gewürzt und mit Rosenwasser verfeinert.","Garden fresh veggies simmered in a creamy cashew-almond sauce, delicately spiced and kissed with rosewater.",{"v": 1},14.9],
    [255,"Aloo Mattar",'',[7, 8],"Kartoffeln und grüne Erbsen, geschmort in einem gewürzten Tomaten-Zwiebel-Masala.","Potatoes and green peas simmered in a spiced tomato-onion masala.",{"v": 1, "vg": 1},14.9],
    [256,"Veg Noorani",'',[7, 8],"Gemüse, das in einer reichhaltigen, cremigen Sauce aus Cashews, Joghurt und aromatischen Gewürzen geschmort wird.","Veggies simmered in a rich, creamy sauce of cashews, yogurt, and aromatic spices.",{"v": 1},14.9],
  ]},
  { id:'a-chicken', de:"Hähnchen", en:"Chicken", hi:'चिकन', sub:["Aus Topf und Wok, langsam gegart.", "From pot and wok, slowly cooked."], items:[
    [257,"Chicken Curry",'',[7],"Hähnchen bis zur Perfektion geschmort, das jede Schicht aufnimmt, langsam in einer tiefen Zwiebel-Tomaten-Soße gekocht.","Chicken braised till perfection, absorbing every layer, slowly cooked in a deep onion tomato gravy.",{},16.9],
    [258,"Murg Tikka Masala",'',[7, 8],"Tandoor-gegrillte Tikka-Hähnchenstücke in einer rauchigen, cremigen Tomatensauce, geschmort mit Butter und Gewürzen.","Tandoor grilled tikka chicken pieces bathed smoky creamy tomato sauce stewed with butter and spices.",{},16.9],
    [259,"Murg Palak",'',[7, 8],"Zartes Hähnchen, gekocht in lebendiger grüner Spinatpüree und abgerundet mit milden indischen Gewürzen.","Tender chicken simmered in vibrant green spinach puree and balanced with mild indian spices.",{},16.9],
    [260,"Murg Jalfrezi",'',[7, 8],"Ein rustikaler nordindischer Klassiker – saftiges Hähnchen, im Wok mit Paprika, Zwiebeln und zerstoßenen Gewürzen in einer reichhaltigen Masala-Sauce auf Tomatenbasis geschwenkt.","North indian classic - juicy chicken wok-tossed with bell peppers, onion and crushed spices in a rich tomato based masala.",{},16.9],
    [261,"Chicken Korma",'',[7, 8],"Ein Klassiker von den Royals. Hähnchen in einer samtigen Sauce aus Sahne, Cashewnüssen & duftenden Gewürzen geschmort.","A nawabi classic from the royals. chicken braised in a velvety sauce cream, cashew and fragrant spices.",{},16.9],
    [262,"Chicken Chilli Masala",'',[7, 8],"Dieses Indo-Masala-Wunder erweckt zartes Hähnchen zum Leben, mit zerstoßenen Chilischoten, Knoblauch und würzigen Tomaten.","This indo-masala marvel brings tender chicken to life, crushed chillies, garlic and tangy tomatoes .",{"s": 1},16.9],
    [263,"Butter Chicken",'',[7, 8],"Tandoori-gegrilltes Hühnchen, geschmort in einer samtigen Tomaten-Butter-sauce.","Tandoor-grilled chicken simmered in a smooth tomato and butter sauce.",{},16.9],
    [264,"Chicken Mughal-e-Azam",'',[7, 8],"Ein opulentes Meisterwerk aus Hähnchenschenkeln, die in einer reichhaltigen, aromatischen Soße aus Safran, Sahne, Erdnüssen und feinen Gewürzen geschmort werden.","An opulent masterpiece made with chicken thigh simmered in a rich, aromatic gravy of saffron,cream, groundnuts and delicate spices.",{},17.9],
    [265,"Kadai Murg",'',[8],"Gebratene Symphonie aus rauchiger Schärfe und würzigem Charme mit zartem Huhn, Paprika und zwiebel.","Stir fried symphony of smoky heat and zesty charm with tender chicken, bell peppers and onion.",{},17.9],
    [266,"Chicken Vindaloo",'',[7, 8],"Ein goanisch-portugiesischer Klassiker: Zarte Hühnerstücke und Kartoffeln, langsam gekocht in einer würzig-säuerlichen Soße aus Essig, Knoblauch, Chili und wärmenden Gewürzen.","A Goan-Portuguese classic, Tender chicken pieces and potatoes slow cooked in spicy tangy gravy made with vinegar, garlic, chilli and warming spices.",{"s": 1},17.9],
    [267,"Chicken Mango Curry",'',[7, 8],"Eine tropische Symphonie aus reifen Mangos, die in einer würzigen Kokosnuss-Senf-Soße köcheln – dazu süßes, säuerliches und leicht scharfes, zartes Hähnchenfleisch, in das man anschließend taucht.","A tropical symphony of ripe mangoes simmered in a spiced coconut and mustard seed gravy – sweet, tangy, and gently fiery tender chicken dipped after.",{},16.9],
  ]},
  { id:'a-lamm', de:"Lamm", en:"Lamb", hi:'गोश्त', sub:["Langsam geschmort, tief aromatisch.", "Slow-braised, deeply aromatic."], items:[
    [268,"Lamm Madras",'',[8],"Zartes Lammfleisch in einer edlen südindischen Gewürzmischung – kräftig, aromatisch und elegant feurig.","Tender lamb in a regal south indian spice blend – bold, aromatic, and elegantly fiery.",{"s": 1},20.9],
    [269,"Lamm Korma",'',[7, 8],"Saftige Lammstücke, sanft geschmort in einer edlen Mandelsauce mit Sahne, aromatischen Gewürzen und einem Hauch Kardamom.","Juicy lamb gently braised in a luxurious almond gravy, enriched with cream, aromatic spices and a hint of cardamom.",{},21.9],
    [270,"Lamm Chilli Masala",'',[8],"Zartes, herzhaftes Lammgericht, köchelt mit Leidenschaft, verfeinert mit lebendigen Gewürzen und einem Hauch Chili.","Tender bold lamb creation simmers with passion, infused with vibrant spices and kiss of chilli heat.",{"s": 1},21.9],
    [271,"Gosht Katmandoo",'',[8],"Ein abenteuerliches Gericht aus zartem Lammfleisch und Paprikaschoten, in der Pfanne mit Himalaya-Gewürzen gebraten.","An adventurous affair of tender lamb and vibrant peppers, stir-fried with himalayan spices.",{},21.9],
    [272,"Gosht Kadai",'',[8],"Saftiges Lammfleisch, in einem rustikalen Kadai mit Paprika, Zwiebeln und zerstoßenen Gewürzen geschmort – ein feuriges Geschmackserlebnis, kräftig und unvergesslich zart.","Juicy lamb simmered in a rustic kadai with bell peppers, onions and crushed spices-a heaty romance of flavor, bold and unforgettably tender.",{},21.9],
    [273,"Lamm Vindaloo",'',[8],"Lamm und Kartoffeln in einem feurigen, mit Goa-Gewürzen verfeinerten Curry mit Knoblauch, Ingwer und säuerlichem Essig – kräftig, aromatisch und intensiv im Geschmack.","Tender lamb and crispy aloos in a fiery Goan spiced curry with garlic, ginger & tangy vinegar – bold, aromatic, and intensely flavorful.",{"s": 1},21.9],
    [274,"Gosht Palak",'',[7, 8],"Zartes Lammfleisch, geschmort in leuchtend grünem Spinatpüree und abgerundet mit milden indischen Gewürzen.","Tender lamb simmered in vibrant green spinach puree and balanced with mild indian spices.",{},21.9],
    [275,"Lamb Rogan Josh",'',[8],"Bei niedriger Temperatur perfekt gegart, vereint dieses kaschmirische Klassiker zartes Lammfleisch mit einer tiefen, würzigen Note – reichhaltig, rot und rauchig wie eine Liebe, die niemals erlischt.","Slow-cooked to perfection, this kashmiri classic weaves tender lamb with a deep spiced embrace – rich, red, and smoldering like a love that refuses to fade.",{},23.9],
  ]},
  { id:'a-kueste', de:"Flavours of the Coast", en:"Flavours of the Coast", hi:'समुद्र', sub:["Fisch und Garnelen von der Küste.", "Fish and prawns from the coast."], items:[
    [276,"Jinga Masala",'',[4, 7, 8],"Opulente Garnelen, geschmeidig in einer königlichen Masala-Sauce – seidig, gewürzt und durchdrungen von Küstenpracht.","Opulent prawns swirled in a regal masala – silken, spiced, and steeped in coastal splendour.",{},26.9],
    [277,"Jinga Palak",'',[4, 7, 8],"Saftige Garnelen, eingebettet in üppigen Spinat – grüne Seide, geküsst von Gewürzen.","Succulent prawns nestled in a lush spinach embrace – green silk kissed by spice.",{},26.9],
    [278,"Mixed Seafood",'',[4, 7, 8],"Symphonie des Meeres – Garnelen, Fisch, Muscheln und Calamari in einer reichhaltigen Masala-Sauce.","A symphony of the sea – prawns, fish, mussels and calamari in a rich masala.",{},26.9],
    [279,"Machhi Masala",'',[4, 7, 8],"Der fangfrische Fisch des Tages, mariniert in einer kräftigen, würzigen Masala-Sauce – blättrig, zart und durchdrungen von der seelenvollen Wärme der Küstenliebe.","Fresh catch of the day bathed in bold, spiced masala – flaky, tender, and steeped in the soulful warmth of coastal love.",{},26.9],
    [280,"Fish Vindaloo",'',[4, 7, 8],"Zarter Fisch, mariniert in feurigem Goan Vindaloo – kräftig, würzig und leidenschaftlich gewürzt, wie eine Liebesgeschichte, geschrieben in Wellen und Flamben.","Flaky fish steeped in fiery goan vindaloo - bold tangy and passionately spiced, like a love story written in waves and flame.",{"s": 1},26.9],
    [281,"Shrimp Chilli Masala",'',[4, 8],"Küstengarnelen, verfeinert mit Goan-Chilis und Knoblauch, in einer würzig-scharfen, duftenden Sauce geschmort.","Coastal prawns kissed by goan chillies and garlic, simmered in tangy, spiced and fiery, fragrant.",{"s": 1},26.9],
    [282,"Machhi Korma",'',[4, 7, 8],"Zarte Filets in einer cremigen Cashew-Sauce – so sanft wie ein Seufzer, so reichhaltig wie Hingabe und duftend nach königlicher Romantik.","Delicate fillets bathed in a creamy, cashew based soft as a sigh, rich as devotion and scented with the elegance of royal romance.",{},26.9],
  ]},
  { id:'a-dessert', de:"Desserts", en:"Heritage Desserts of India", hi:'मिठाई', sub:["Fehlt noch etwas?", "Still missing something?"], items:[
    [283,"Gajar Ka Halwa",'',[7, 8],"Geriebene Karotten, langsam in Vollmilch geköchelt, angereichert mit Ghee, Zucker und Kardamom, und anschließend mit Nüssen garniert.","Grated carrots slowly simmered in a full-fat milk, enriched with ghee, sugar, and cardamom, then crowned with nuts.",{"v": 1},6.0],
    [284,"Gulab Jamun",'',[7, 8],"Goldene Khoya-Klößchen, getränkt in Rosenwasser und Zuckersirup – herrlich weich, eine Kugel Vanilleeis, duftend und saftig bei jedem Bissen.","Golden khoya dumplings soaked in rosewaterr and sugar syrup-lusciously soft, scoop of vanilla ice cream, fragrant and juicy in every bite.",{"v": 1},5.0],
    [285,"Rasmalai",'',[7, 8],"Weiche, schwammige Köstlichkeiten in einem goldenen Elixier aus Kardamom und Safran, verziert mit Pistazien – Eleganz in ihrer süßesten Form.","Soft spongy delights in a golden elixir of cardamom and saffron, adorned with pistachios elegance in its sweetest form.",{"v": 1},6.0],
    [286,"Sizzling Hot Brownie",'',[7, 8],"Ein dekadenter Schokoladenbrownie, gekrönt mit Vanilleeis, dampfend heiß serviert und mit einer reichhaltigen Schokoladensauce und Trockenfrüchten garniert.","A decadent chocolate brownie crowned with vanilla ice cream, served sizzling hot and finished with a rich chocolate sauce and dry fruits.",{"v": 1},8.9],
  ]},
];

// Getränke der Abendkarte (abend karte.pdf, Stand 12/2026)
const ABEND_DRINKS = [
  { de:'Wasser', en:'Water', items:[[1,['Mit Kohlensäure','Sparkling'],[['0,2',3],['0,7',6]]],[2,['Still','Still'],[['0,2',3],['0,7',6]]]] },
  { de:'Erfrischungsgetränke', en:'Sodas', items:['Coca Cola','Coca Cola Zero','Sprite','Spezi','Fanta','Bitter Lemon','Tonic Water','Wildberry'].map((n,i)=>[i+3,n,[['0,2',3],['0,4',4.5]]]) },
  { de:'Säfte', en:'Juices', note:['Rapps','Rapps'], items:[['Apfel','Apple'],['Maracuja','Passion fruit'],['Johannisbeere','Blackcurrant'],['Orange','Orange'],['Mango','Mango'],['Banane','Banana'],['Traube','Grape'],['Ananas','Pineapple'],['Guave','Guava']].map((n,i)=>[i+11,n,[['0,2',3],['0,4',4.5]]]) },
  { de:'Lassi', en:'Lassi', note:['Dahi Handi','Dahi Handi'], items:[
    [20,'Mango Lassi',[['0,2',3.5],['0,4',4.5]]],[21,'Bombay Lassi',[['0,4',4.5]]],[22,['Salziger Lassi','Salted Lassi'],[['0,4',4.5]]],
    [23,'Dry Fruit Lassi',[['0,4',4.5]]],[24,['Kokosnuss Lassi','Coconut Lassi'],[['0,4',4.5]]],[25,['Bananen Lassi','Banana Lassi'],[['0,4',4.5]]] ]},
  { de:'Warme Getränke', en:'Hot drinks', note:['Tasse / Kanne','Cup / pot'], items:[
    [201,'Masala Chai',[[['Tasse','Cup'],3],[['Kanne','Pot'],5]]],[202,'Espresso',[['',2]]],[203,'Café Crema',[['',4]]],[204,'Cappuccino',[['',4]]],
    [205,['Ayurveda Kashai (Kanne)','Ayurveda Kashai (pot)'],[['',5]]],[206,['Tee','Tea'],[[['Tasse','Cup'],3],[['Kanne','Pot'],5]],['Schwarz, grün oder Jasmin','Black, green or jasmine']] ]},
  { de:'Aperitifs', en:'Aperitifs', items:[
    [207,'Aperol Spritz',[['',8.9]],['Aperol, Prosecco, Orange, Soda','Aperol, prosecco, orange, soda']],
    [208,'Lillet Wildberry',[['',8.9]],['Lillet Blanc, Wildberry, gefrorene Wildbeeren, Minze, Prosecco','Lillet Blanc, wildberry, frozen wild berries, mint leaves, prosecco']],
    [209,'Campari Spritz',[['',8.9]],['Campari, Prosecco, Zitronenscheibe, Soda','Campari, prosecco, lemon slice, soda']],
    [210,'Martini',[['',7.9]],['Bianco, Rosso oder Fiero','Bianco, rosso or fiero']],
    [211,'Ramazzotti Rosato',[['',8.9]],['Ramazzotti Rosato, Prosecco, Basilikum, Soda','Ramazzotti Rosato, prosecco, basil leaves, soda']],
    [212,'Cucumba',[['',8.9]],['Gurkensirup, Holunder, Gin, Tonic Water','Cucumber syrup, elderflower, gin, tonic water']] ]},
  { de:'Bier', en:'Beer', items:[
    [26,'Kingfisher (Indien)',[['0,3',4.5]]],[27,'Pils',[['0,3',4.5],['0,5',5.5]]],[28,['Pils alkoholfrei','Alcohol-free Pils'],[['0,3',4.5]]],
    [29,['Weißbier / Hefeweizen','Wheat beer'],[['0,5',5.5]]],[30,['Hefeweizen alkoholfrei','Alcohol-free wheat beer'],[['0,5',5.5]]],
    [31,'Radler',[['0,5',5.5]]],[32,'Colabier',[['0,5',5.5]]],[33,['Radler alkoholfrei','Alcohol-free Radler'],[['0,5',5.5]]] ]},
  { de:'Detox', en:'Detox', items:[
    [34,'Mint Me',[['',6.5]]],[35,['Eistee','Ice Tea'],[['',6.5]],['Pfirsich / Zitrone','Peach / lemon']],
    [36,'Narangi',[['',6.5]],['Maracuja, Orange, Mango, Soda','Passion fruit, orange, mango, soda']],
    [37,'Cucumba',[['',6.5]],['Gurke, Basilikum, Holunder, Zitrone, Soda','Cucumber, basil, elderflower, lemon, soda']],
    [38,'Jamuni',[['',6.5]],['Johannisbeere, Cranberry, Soda','Currant, cranberry, soda']] ]},
];
const ABEND_PICKS = [263, 230, 252];
