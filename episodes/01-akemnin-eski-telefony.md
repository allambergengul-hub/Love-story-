# «Біздің үй» сериалы — 1-бөлім
# «ӘКЕМНІҢ ЕСКІ ТЕЛЕФОНЫ»

**Формат:** YouTube лонг, 16:9 (көлденең), ~10 минут
**Жанр:** отбасылық эмоционалды анимациялық драма, азын-аулақ юморы бар
**Тіл:** қазақша (дыбыстау, диалог, субтитр)
**Кадр саны:** 67 (әрқайсысы 5–15 сек, жеке генерацияланады)

---

## 0. ПРОМПТТАРДЫ ҚАЛАЙ ҚОЛДАНУ КЕРЕК

Әр кадрдың промптында `[STYLE]`, `[SERIK]`, `[ARUZHAN]` сияқты белгілер бар.
Генерация алдында сол белгінің орнына төмендегі **толық сипаттаманы көшіріп қойыңыз**.
Кейіпкердің беті кадрдан кадрға өзгермеуі үшін бұл өте маңызды.

**Жұмыс тізбегі (әр кадрға):**
1. 🖼 **Сурет (image prompt)** — алдымен кадрдың статикалық суретін жасаңыз. Кейіпкердің референс суретін (2-бөлім) қоса жүктеңіз.
2. 🎥 **Қозғалыс (motion prompt)** — сол суретті image-to-video арқылы жандандырыңыз.
3. 👄 белгісі бар кадрларда — кейіпкер сөйлейді, lip-sync керек.
4. 🎙 Дыбыс пен диалогты бөлек жазып, монтажда қосасыз.

> Промпттар ағылшынша — генераторлар ағылшынша жақсы түсінеді. Ал экрандағы барлық мәтін, дыбыс, субтитр — қазақша.
> Экранда телефон хабарламасы сияқты жазу болса, оны генерацияламаңыз (AI қазақ әрпін бұзады) — монтажда мәтін ретінде үстінен қойыңыз.

---

## 1. СТИЛЬ

**[STYLE]**
```
2D hand-painted stylized animation frame, modern feature-animation look, soft painterly textures, clean expressive line art, large expressive eyes, warm cinematic lighting, gentle film grain, rich but soft color palette, emotional storytelling, Kazakh characters and setting, 16:9 widescreen composition, no text, no watermark
```

**Түс шешімі:**
- Ауыл, қазіргі күн → жылы алтын, күн батар реңк
- Қала → салқын көгілдір-сұр
- Аурухана → бозғылт жасыл, жарығы әлсіз
- Естеліктер (флешбэк) → [STYLE] соңына қосыңыз: `, nostalgic warm sepia tones, soft vignette, slightly faded colors`

---

## 2. КЕЙІПКЕРЛЕР (ПАСПОРТ)

Алдымен әр кейіпкердің **референс парағын** жасап алыңыз (алдынан, бүйірінен, арқасынан + 3 эмоция). Кейін барлық кадрда сол суретті референс ретінде қолданасыз.

Референс парақ промпты:
```
[STYLE], character reference sheet, [КЕЙІПКЕР], full body front view, side view, back view, plus three facial expressions (happy, sad, angry), plain light background
```

### АРУЖАН — басты кейіпкер, 24 жаста
Алматыда маркетологта жұмыс істейді. Жақсы ниетті, бірақ асығыс, өзін-өзі дәлелдегісі келеді.

**[ARUZHAN]** (қала киімі)
```
Aruzhan, 24-year-old Kazakh woman, long straight jet-black hair in a low ponytail, almond-shaped dark brown eyes, thick straight eyebrows, small mole under her left eye, warm tan skin, slim build; wearing a beige trench coat over a white turtleneck, small gold stud earrings
```

**[ARUZHAN_HOME]** (үй киімі)
```
Aruzhan, 24-year-old Kazakh woman, long straight jet-black hair worn loose, almond-shaped dark brown eyes, thick straight eyebrows, small mole under her left eye, warm tan skin; wearing an oversized mustard-yellow knit sweater and light blue jeans
```

**[ARUZHAN_CHILD]** (7 жаста)
```
little Aruzhan, 7-year-old Kazakh girl, round chubby face, two black braids with big white bows, almond dark brown eyes, small mole under her left eye, red dress with white polka dots
```

**[ARUZHAN_TEEN]** (17 жаста)
```
Aruzhan at 17, Kazakh teenage girl, long black hair in a high ponytail, small mole under her left eye, denim jacket, big backpack
```

### СЕРІК — әкесі, 58 жаста
Аз сөйлейді, көп істейді. Қызын әлі күнге «ботам» дейді.

**[SERIK]**
```
Serik, 58-year-old Kazakh man, short gray hair, thick gray mustache, deep smile lines around the eyes, weathered sun-tanned skin, broad rough working hands, kind tired eyes; wearing a worn dark-blue quilted vest over a red-and-gray checked flannel shirt, old black flat cap
```

**[SERIK_YOUNG]** (40 жаста, флешбэк)
```
young Serik, 40-year-old Kazakh man, short black hair, black mustache, sun-tanned skin, strong build, bright kind eyes; wearing a new dark-blue quilted vest over a checked flannel shirt, black flat cap
```

### ГҮЛНАР — анасы, 54 жаста
**[GULNAR]**
```
Gulnar, 54-year-old Kazakh woman, round kind face, gentle warm eyes, soft rosy cheeks, hair covered by a burgundy patterned headscarf tied at the back of the neck, maroon knit cardigan, flowered kitchen apron
```

### ДӘУРЕН — інісі, 16 жаста (юмор үшін)
**[DAUREN]**
```
Dauren, 16-year-old Kazakh boy, messy black hair, lanky, mischievous grin, gray hoodie, big black headphones around his neck
```

### ДӘРІГЕР
**[DOCTOR]**
```
middle-aged Kazakh male surgeon, tired face, blue surgical scrubs and cap, surgical mask pulled down to his chin
```

### ЗАТ: ЕСКІ ТЕЛЕФОН (сюжеттің өзегі!)
**[OLD_PHONE]**
```
old small black smartphone with a cracked screen, in a faded blue rubber case wrapped with yellowed white tape
```

**[NEW_PHONE]**
```
brand-new sleek silver smartphone, no logo
```

---

## 3. ЛОКАЦИЯЛАР

**[AUL_HOUSE]**
```
small white-plastered village house in the Kazakh steppe, bright blue metal gate, huge old poplar tree in the yard with a wooden bench under it, wooden fence, snowy mountains far on the horizon
```

**[AUL_INTERIOR]**
```
cozy Kazakh village living room, low round table (dastarkhan) on colorful carpets, floor cushions (korpe), patterned wall rug, samovar, warm lamp light
```

**[CITY_OFFICE]**
```
modern glass office in Almaty, open space, computer screens, city skyline and mountains behind the window, cool blue-gray light
```

**[CITY_APARTMENT]**
```
small modern city apartment at night, gray sofa, big window with Almaty night lights, cold blue light from the phone screen
```

**[HOSPITAL]**
```
dim regional hospital corridor at night, pale green walls, row of plastic chairs, flickering fluorescent light, red light above surgery doors
```

---

## 4. СЦЕНАРИЙ ЖӘНЕ КАДРЛАР

Белгілер: 🖼 сурет промпты · 🎥 қозғалыс · 🎙 дыбыс/диалог · 🔊 дыбыс эффектісі · 👄 lip-sync керек

---

### 1-СЦЕНА. АУРУХАНА — СУЫҚ АШЫЛУ (0:00–0:45)
*Мақсаты: алғашқы 30 секундта көрерменді ұстап қалу. Финалдан бір сәтті көрсетеміз.*

**#01 · 0:00–0:06 · 6 сек**
Қара экран. Жүрек мониторының дыбысы. Сосын аурухана дәлізі: Аружан камераға қарай жүгіріп келеді.
🖼 `[STYLE], [HOSPITAL], [ARUZHAN] running toward the camera down the corridor, coat open, panic on her face, wide shot, cold green light`
🎥 `she runs toward camera, coat flapping, fluorescent light flickers, slight handheld shake`
🔊 Жүрек мониторы «пип… пип…», асығыс қадам.

**#02 · 0:06–0:12 · 6 сек**
Жақын план: Аружанның қалтырап тұрған қолында — ескі, жарылған телефон.
🖼 `[STYLE], extreme close-up of a young woman's trembling hands holding [OLD_PHONE], hospital corridor blurred behind, dramatic soft light`
🎥 `hands tremble slightly, a single tear drop falls onto the cracked screen`
🔊 Тамшы түскен дыбыс.

**#03 · 0:12–0:20 · 8 сек**
Аружан орындықта отыр, беті жасқа толы.
🖼 `[STYLE], [HOSPITAL], [ARUZHAN] sitting alone on a plastic chair, eyes full of tears, holding the old phone to her chest, medium close-up`
🎥 `slow push-in on her face, her lips tremble, tear rolls down`
🎙 **АРУЖАН (сырттан):** Бір апта бұрын мен әкеме айқай салдым... Телефоны үшін.

**#04 · 0:20–0:28 · 8 сек**
Жарылған экран жанады. Экран суретінде — 7 жасар Аружан.
🖼 `[STYLE], close-up of [OLD_PHONE] screen lighting up in the dark, lock screen wallpaper shows a photo of a 7-year-old Kazakh girl with two braids and white bows, smiling`
🎥 `screen glows on, light spills on her fingers`
🎙 **АРУЖАН (сырттан):** Ескі, жарылған, скотчпен оралған телефон үшін...

**#05 · 0:28–0:36 · 8 сек**
Операция бөлмесінің есігі, үстінде қызыл шам.
🖼 `[STYLE], [HOSPITAL], closed double surgery doors with a glowing red lamp above, empty corridor, ominous quiet mood`
🎥 `very slow dolly in toward the doors, red lamp glows`
🎙 **АРУЖАН (сырттан):** Сол телефонның ішінде не сақталғанын мен білмеппін.

**#06 · 0:36–0:45 · 9 сек**
АТАУ: ауыл, көк қақпа, қарт терек, күн шығып келеді.
🖼 `[STYLE], [AUL_HOUSE] at sunrise, golden light, peaceful, wide establishing shot, empty space in the sky for a title`
🎥 `slow crane up, poplar leaves rustle in the wind`
🔊 Домбыра күйі басталады.
📝 Монтажда: **«Біздің үй» · 1-бөлім · «Әкемнің ескі телефоны»**

---

### 2-СЦЕНА. АУЫЛҒА КЕЛУ (0:45–2:30)

**#07 · 0:45–0:53 · 8 сек**
Дала жолы, көлік ауылға қарай келе жатыр.
🖼 `[STYLE], golden summer Kazakh steppe, dusty road leading to a small village, a white taxi driving, mountains far away, late afternoon light`
🎥 `car drives along the road leaving a trail of dust, camera slowly follows`
🎙 **АРУЖАН (сырттан):** Бір апта бұрын. Демалыс күндері ауылға келдім.

**#08 · 0:53–1:00 · 7 сек** 👄
Көк қақпадан Дәурен басын шығарады.
🖼 `[STYLE], [AUL_HOUSE], [DAUREN] peeking out from behind the blue gate, big grin, shouting toward the house`
🎥 `he leans out, cups his hands around his mouth and shouts`
🎙 **ДӘУРЕН:** Апа! Алматының жұлдызы келді!

**#09 · 1:00–1:08 · 8 сек** 👄
Гүлнар алжапқышымен қолын сүртіп жүгіріп шығады, қызын құшақтайды.
🖼 `[STYLE], [AUL_HOUSE] yard, [GULNAR] warmly hugging [ARUZHAN], eyes closed with joy, travel bag on the ground`
🎥 `mother hugs her tightly and rocks her side to side`
🎙 **ГҮЛНАР:** Құлыным-ау! Арықтап кетіпсің ғой!

**#10 · 1:08–1:16 · 8 сек** 👄
Серік терек түбінде тұр, қолы артында, ұялып жымияды.
🖼 `[STYLE], [AUL_HOUSE], [SERIK] standing under the big poplar tree, hands behind his back, shy happy smile, golden backlight`
🎥 `he smiles, slowly takes a step forward`
🎙 **СЕРІК:** Келдің бе, ботам?
🎙 **АРУЖАН:** Келдім, әке!

**#11 · 1:16–1:24 · 8 сек**
Аружан әкесін құшақтайды. Әкесі оның басынан кішкентай баладай сипайды.
🖼 `[STYLE], [ARUZHAN] hugging [SERIK] under the poplar, he gently pats the top of her head like she is a little child, tender moment`
🎥 `he pats her head twice, smiles with eyes closed`
🎙 **АРУЖАН (сырттан):** Әкем ешқашан көп сөйлемейтін. Бірақ ол үшін мен әлі де сол кішкентай қыз едім.

**#12 · 1:24–1:34 · 10 сек**
Кешкі дастарқан: бешбармақ, бауырсақ, самаурын. Бәрі күліп отыр.
🖼 `[STYLE], [AUL_INTERIOR], family dinner: [SERIK], [GULNAR], [ARUZHAN_HOME] and [DAUREN] sitting around the low table with beshbarmak and bauyrsak, everyone laughing, warm lamp light`
🎥 `Dauren sneaks a bauyrsak, mother playfully slaps his hand, everyone laughs`
🔊 Күлкі, ыдыс сылдыры.

**#13 · 1:34–1:42 · 8 сек** 👄
Кенет қатты, ескі домбыра әуенімен телефон шырылдайды. Бәрі селк ете қалады.
🖼 `[STYLE], [AUL_INTERIOR], the whole family startled, Dauren covering his ears, comedic expressions`
🎥 `everyone jumps slightly, Dauren rolls his eyes and covers his ears`
🔊 Өте қатты, сапасыз домбыра рингтоны.
🎙 **ДӘУРЕН:** Ой, тағы басталды! Әкемнің «концерті»!

**#14 · 1:42–1:52 · 10 сек** 👄
Серік жилетінің қалтасынан скотчпен оралған телефонды шығарады, көзін қысып, алыс ұстап, қате батырманы басады.
🖼 `[STYLE], [AUL_INTERIOR], [SERIK] holding [OLD_PHONE] at arm's length, squinting hard at the screen, confused funny expression`
🎥 `he squints, pokes the screen with a big finger several times, then holds it to his ear`
🎙 **СЕРІК:** Алло? Алло?.. Мына пәлені қай жерінен басады өзі?

**#15 · 1:52–2:00 · 8 сек**
Гүлнар мен Дәурен күліп жатыр. Тек Аружан күлмейді — ыңғайсызданып, телефонға қарап отыр.
🖼 `[STYLE], [AUL_INTERIOR], [GULNAR] and [DAUREN] laughing in the background (soft focus), [ARUZHAN_HOME] in foreground not laughing, looking at her father's phone with embarrassment and irritation`
🎥 `focus shifts from the laughing family to Aruzhan's serious face`

**#16 · 2:00–2:10 · 10 сек**
Телефонның жақын планы.
🖼 `[STYLE], macro close-up of [OLD_PHONE] in a rough old hand, cracked screen, peeling tape, worn buttons`
🎥 `slow rotation around the phone`
🎙 **АРУЖАН (сырттан):** Экраны жарылған, қабы скотчпен оралған. Бұл телефонды әкем мен мектепте оқып жүргенде алған еді.

**#17 · 2:10–2:20 · 10 сек**
Түн. Аружан бөлмесінде, ноутбук алдында, шешімді түрде бірдеңе таңдап отыр.
🖼 `[STYLE], small village bedroom at night, [ARUZHAN_HOME] sitting on the bed with a laptop, determined face, screen light on her face`
🎥 `she clicks, nods to herself with a small proud smile`
🎙 **АРУЖАН (сырттан):** Мен әкеме ең жақсы телефонды сыйлағым келді. Өз жалақымнан жинаған ақшама.

**#18 · 2:20–2:30 · 10 сек**
Таң. Аружан сөмкесінен әдемі сыйлық қорабын шығарады.
🖼 `[STYLE], morning light in a village bedroom, [ARUZHAN_HOME] taking an elegant gift box with a ribbon out of her travel bag, excited smile`
🎥 `she lifts the box, looks at it happily`
🎙 **АРУЖАН (сырттан):** Қуанады деп ойладым...

---

### 3-СЦЕНА. СЫЙЛЫҚ ЖӘНЕ ҰРЫС (2:30–4:15)

**#19 · 2:30–2:38 · 8 сек** 👄
Таңғы ас. Аружан қорапты әкесінің алдына мақтанышпен қояды.
🖼 `[STYLE], [AUL_INTERIOR] in morning light, breakfast with tea, [ARUZHAN_HOME] proudly placing a gift box in front of [SERIK]`
🎥 `she slides the box toward him with both hands`
🎙 **АРУЖАН:** Әке, бұл — сізге!

**#20 · 2:38–2:46 · 8 сек** 👄
Серік қорапты ақырын ашады. Ішінде жап-жаңа телефон. Беті — таңданыс, сосын абыржу.
🖼 `[STYLE], close-up of [SERIK] opening the box, [NEW_PHONE] inside, his face surprised then hesitant`
🎥 `he lifts the lid slowly, his eyebrows rise, then he glances unsure at his daughter`
🎙 **СЕРІК:** Ой, ботам... Бұл қымбат қой.

**#21 · 2:46–2:54 · 8 сек** 👄
Дәурен көзі жайнап, ескі телефонға қол созады да, қайта тартып алады.
🖼 `[STYLE], [AUL_INTERIOR], [DAUREN] reaching excitedly toward the old taped phone on the table, then looking at it with a disgusted funny face`
🎥 `he reaches, stops, pulls hand back with a grimace`
🎙 **ДӘУРЕН:** Әке, онда ескісін маған берші... Жоқ, керегі жоқ екен.

**#22 · 2:54–3:04 · 10 сек** 👄
Аружан ескі телефонды алмақ болады. Серік оны кеудесіне қысып алады.
🖼 `[STYLE], [ARUZHAN_HOME] reaching her hand toward the old phone, [SERIK] instinctively pulling [OLD_PHONE] close to his chest, protective`
🎥 `she reaches, he quickly pulls the phone to his chest`
🎙 **АРУЖАН:** Әкелші, ескісіндегінің бәрін көшіріп берейін.
🎙 **СЕРІК:** Жоқ-жоқ! Тимей-ақ қойшы...

**#23 · 3:04–3:12 · 8 сек** 👄
Аружан қабағын түйеді.
🖼 `[STYLE], medium shot of [ARUZHAN_HOME] frowning, confused and annoyed, [SERIK] in foreground out of focus`
🎥 `she frowns, tilts her head`
🎙 **АРУЖАН:** Әке, неге? Бұл телефон әбден тозды ғой!
🎙 **СЕРІК:** Бұл да жүріп тұр ғой, қызым. Маған осы да жетеді.

**#24 · 3:12–3:22 · 10 сек** 👄
Аружан орнынан тұрып кетеді, даусы көтеріледі.
🖼 `[STYLE], [AUL_INTERIOR], [ARUZHAN_HOME] standing up angrily, flushed cheeks, gesturing with her hand, low angle`
🎥 `she stands up abruptly, raises her voice, hand gesture`
🎙 **АРУЖАН:** Сіз әрдайым осылайсыз! Мен сізге жақсылық жасағым келеді, ал сіз бәрінен бас тартасыз!

**#25 · 3:22–3:30 · 8 сек**
Үнсіздік. Гүлнар шәйнекпен қатып қалды. Дәурен бауырсақты ақырын түсіреді.
🖼 `[STYLE], [AUL_INTERIOR], [GULNAR] frozen holding a teapot mid-pour, [DAUREN] slowly lowering a bauyrsak, awkward silent tension`
🎥 `almost still, only tea steam rises, Dauren's hand slowly lowers`
🔊 Тек сағаттың тықылы.

**#26 · 3:30–3:40 · 10 сек** 👄
Аружан ең ауыр сөзді айтады.
🖼 `[STYLE], close-up of [ARUZHAN_HOME], angry tears in her eyes, sharp expression`
🎥 `slow push-in, she speaks with emotion`
🎙 **АРУЖАН:** Ұят қой, әке! Сол скотчпен оралған телефонды адамдардың алдында қалай шығарасыз?

**#27 · 3:40–3:50 · 10 сек** 👄
Серік төмен қарайды. Телефонды жилетінің қалтасына ақырын салады. Мұңды күлімсірейді.
🖼 `[STYLE], close-up of [SERIK] looking down, slipping [OLD_PHONE] into his vest pocket, small sad smile under his mustache`
🎥 `he lowers his eyes, quietly puts the phone into his pocket, breathes out`
🎙 **СЕРІК (ақырын):** Кешір, ботам.
🔊 Музыка тоқтайды.

**#28 · 3:50–4:00 · 10 сек** 👄
Аружан сөмкесін алып шығып бара жатыр.
🖼 `[STYLE], [AUL_INTERIOR] doorway, [ARUZHAN] in her trench coat grabbing her bag, [GULNAR] reaching toward her`
🎥 `she walks out quickly, mother takes a step after her`
🎙 **ГҮЛНАР:** Аружан, тоқтасаңшы, шайыңды іш...
🎙 **АРУЖАН:** Жұмысым бар, апа. Кешке Алматыда болуым керек.

**#29 · 4:00–4:08 · 8 сек**
Көлік кетіп барады. Көк қақпа алдында Серік жалғыз тұр, қолын көтереді.
🖼 `[STYLE], [AUL_HOUSE], [SERIK] standing alone at the blue gate, raising his hand to wave, a taxi driving away down the dusty road`
🎥 `car drives away, dust rises, he keeps his hand raised`

**#30 · 4:08–4:15 · 7 сек**
Аружан көлікте. Артына қарамайды.
🖼 `[STYLE], [ARUZHAN] sitting in the back of a taxi, staring forward with a stubborn face, through the rear window a tiny figure of a man at a blue gate`
🎥 `she looks ahead, the figure behind gets smaller`
🎙 **АРУЖАН (сырттан):** Мен артыма бұрылып қарамадым. Ал әкем көлік көзден таса болғанша қақпа алдында тұрыпты.

---

### 4-СЦЕНА. ҚАЛА (4:15–5:30)

**#31 · 4:15–4:23 · 8 сек**
Алматы, кеңсе. Аружан жұмыспен әуре.
🖼 `[STYLE], [CITY_OFFICE], [ARUZHAN] busy at her desk, typing fast, papers and coffee cup, colleagues walking behind`
🎥 `fast typing, people pass quickly, time-lapse feeling`
🎙 **АРУЖАН (сырттан):** Қалаға оралған соң бәрі әдеттегідей жалғасты: жұмыс, жиналыс, дедлайн...

**#32 · 4:23–4:30 · 7 сек**
Телефоны дірілдейді. Аружан қоңырауды қабылдамайды.
🖼 `[STYLE], close-up of a modern phone vibrating on an office desk, incoming call screen, a woman's finger about to press the red button`
🎥 `phone vibrates, finger presses decline`
📝 Монтажда экранға: **«Әкем 📞»**
🎙 **АРУЖАН (күбірлеп):** Кейін...

**#33 · 4:30–4:38 · 8 сек**
Хабарлама келеді, Аружан оны сырғытып жібереді.
🖼 `[STYLE], close-up of a phone screen with a message notification banner, a thumb swiping it away`
🎥 `notification slides in, thumb swipes it away`
📝 Монтажда: **«Әкем: Тамақ іштің бе, ботам?»**

**#34 · 4:38–4:46 · 8 сек**
Түн, пәтер. Аружан диванда, телефонда видео көріп күліп отыр.
🖼 `[STYLE], [CITY_APARTMENT], [ARUZHAN_HOME] lying on the sofa scrolling her phone, laughing, blue screen light on her face`
🎥 `she scrolls, laughs at something`

**#35 · 4:46–4:54 · 8 сек**
Сол түн, ауыл. Серік терек түбіндегі орындықта, ескі телефонды құлағына тосып, бірдеңе тыңдап, жымиып отыр. (Не тыңдап отырғанын әзірге білмейміз.)
🖼 `[STYLE], [AUL_HOUSE] at night, moonlight, [SERIK] sitting alone on the bench under the poplar, holding [OLD_PHONE] to his ear, eyes closed, soft gentle smile`
🎥 `poplar leaves sway, he listens, smiles slightly`

**#36 · 4:54–5:02 · 8 сек**
Серік жуан саусағымен әріптерді әрең теріп жазады. Қалада Аружан оны оқып, телефонды төңкеріп қояды.
🖼 `[STYLE], split composition: left side [SERIK] slowly typing on [OLD_PHONE] with one big finger at night; right side [ARUZHAN_HOME] reading a message and turning her phone face down`
🎥 `he types slowly, she puts the phone face down`
📝 Монтажда: **«Әкем: Ренжіме, ботам 🙂»**
🎙 **АРУЖАН (сырттан):** Мен жауап бермедім. Ренжігенімді білсін дедім.

**#37 · 5:02–5:10 · 8 сек**
Монтаж: күндер өтіп жатыр, қоңыраулар қабылданбайды.
🖼 `[STYLE], [CITY_OFFICE] at different times of day, [ARUZHAN] repeatedly ignoring calls, calendar on the wall, montage feeling`
🎥 `quick transitions, day to night`
📝 Монтажда жылдам ауысатын жазулар: **«Жиналыстамын»**, **«Кейін хабарласам»**, **«Бос емеспін»**

**#38 · 5:10–5:20 · 10 сек** 👄
Ауыл, кеш. Серік қақпа алдында жолға қарап тұр. Кенет қолын жүрегіне қояды.
🖼 `[STYLE], [AUL_HOUSE] at sunset, [SERIK] standing at the blue gate looking at the empty road, one hand pressed to his chest, slight pain in his face, [GULNAR] at the house door behind`
🎥 `he winces slightly, rubs his chest, mother calls from the door`
🎙 **ГҮЛНАР:** Серік, жүрегің тағы ауырып тұр ма?
🎙 **СЕРІК:** Жоқ, жәй... шаршадым ғой.

**#39 · 5:20–5:30 · 10 сек**
Түн. Аружан ұйықтап жатыр. Тумбочкадағы телефон жанып, дірілдейді. Аружан оянады.
🖼 `[STYLE], dark bedroom, [ARUZHAN_HOME] asleep, phone on the nightstand glowing with an incoming call, 3 AM clock`
🎥 `phone vibrates, she slowly opens her eyes`
📝 Монтажда: **«Апам 📞»**, сағат **03:12**

---

### 5-СЦЕНА. ҚОҢЫРАУ (5:30–6:10)

**#40 · 5:30–5:40 · 10 сек**
Аружан ұйқылы-ояу телефонды алады.
🖼 `[STYLE], [ARUZHAN_HOME] sitting up in bed in the dark, phone at her ear, sleepy face`
🎥 `she answers, her sleepy face slowly turns to fear`
🎙 **ГҮЛНАРДЫҢ ДАУЫСЫ (жылап):** Аружан... Әкең... ауруханада. Жүрегі...

**#41 · 5:40–5:48 · 8 сек**
Аружанның беті сұрланып кетеді. Телефон қолынан сырғиды.
🖼 `[STYLE], close-up of [ARUZHAN_HOME], face drained of color, eyes wide in shock, phone slipping from her hand`
🎥 `phone slowly slides down from her ear, she stares into nothing`
🔊 Барлық дыбыс жоғалып, тек жүрек соғысы естіледі.

**#42 · 5:48–5:58 · 10 сек**
Түнгі жаңбыр. Аружан таксиге жүгіріп отырады.
🖼 `[STYLE], rainy night street in Almaty, [ARUZHAN] running to a taxi, coat over her pajamas, reflections of street lights on wet asphalt`
🎥 `she runs, rain falls, car door slams`
🎙 **АРУЖАН (сырттан):** Ауылға дейін төрт сағат жол. Өмірімдегі ең ұзақ төрт сағат.

**#43 · 5:58–6:10 · 12 сек**
Такси терезесі, жаңбыр тамшылары. Аружан әкесімен чатты ашып, жоғары қарай сырғытады: жауапсыз қалған ондаған хабарлама.
🖼 `[STYLE], inside a taxi at night, [ARUZHAN] looking at her phone, rain drops on the window, her reflection in the glass, tears on her cheeks`
🎥 `she scrolls up slowly, tears fall, city lights pass by`
📝 Монтажда хабарламалар: **«Тамақ іштің бе, ботам?»**, **«Қалайсың?»**, **«Ренжіме, ботам 🙂»**, **«Апаң сәлем айтты»**, **«Келсең бауырсақ пісіреміз»**

---

### 6-СЦЕНА. АУРУХАНА (6:10–8:30)

**#44 · 6:10–6:18 · 8 сек**
Аурухана дәлізі (1-кадрдағы көрініс). Гүлнар отыр, Дәурен терезе алдында. Аружан жүгіріп келіп анасын құшақтайды.
🖼 `[STYLE], [HOSPITAL], [GULNAR] sitting with a tired tear-stained face, [DAUREN] standing by the dark window, [ARUZHAN] running in and hugging her mother`
🎥 `Aruzhan rushes in, mother stands up, they hug`

**#45 · 6:18–6:28 · 10 сек** 👄
Гүлнар сөмкесінен ескі телефонды алып, қызына ұсынады.
🖼 `[STYLE], [HOSPITAL], [GULNAR] handing [OLD_PHONE] to [ARUZHAN] with both hands, sad gentle face`
🎥 `she places the phone into her daughter's hands`
🎙 **ГҮЛНАР:** Операция жасап жатыр... Дәрігерлер үміт бар дейді. Әкең мұны қолынан тастамаушы еді. Ұстай тұршы.

**#46 · 6:28–6:36 · 8 сек**
Аружан орындыққа отырады (3-кадрдағы көрініс). Экранда — оның бала кезгі суреті.
🖼 `[STYLE], [HOSPITAL], [ARUZHAN] sitting on a plastic chair looking down at [OLD_PHONE], screen glowing with a photo of a little girl with white bows`
🎥 `screen lights up, she stares at it`

**#47 · 6:36–6:44 · 8 сек**
Құпия сөз сұрайды. Аружан ойланып, өз туған күнін тереді — телефон ашылады.
🖼 `[STYLE], close-up of a finger typing on the cracked screen of [OLD_PHONE], number pad visible`
🎥 `finger types four digits, screen unlocks`
📝 Монтажда: **1 2 0 3** → ашылды
🎙 **АРУЖАН (сырттан):** Құпия сөзі — менің туған күнім екен.

**#48 · 6:44–6:54 · 10 сек**
Галерея: тек Аружанның суреттері. Инстаграмға салған әр суретінің скриншоты.
🖼 `[STYLE], close-up of the old phone screen showing an endless gallery grid of photos of the same young Kazakh woman: coffee photos, selfies, graduation photo`
🎥 `slow scroll through the gallery`
🎙 **АРУЖАН (сырттан):** Галереяда... тек мен. Инстаграмға салған әрбір суретімнің скриншоты.

**#49 · 6:54–7:02 · 8 сек**
«Ботам» деген альбом. Ішінде бала кезгі суреттері — қағаз суреттерді телефонмен қайта түсіріпті.
🖼 `[STYLE], phone screen showing an album of old scanned childhood photos of a little Kazakh girl, photographed from paper prints with glare`
🎥 `slow scroll`
📝 Монтажда: альбом атауы **«Ботам» · 3 742 сурет**

**#50 · 7:02–7:12 · 10 сек**
Жазбалар (заметки). Аружан аузын алақанымен басады.
🖼 `[STYLE], [HOSPITAL], [ARUZHAN] reading the phone, covering her mouth with her hand, eyes filling with tears`
🎥 `her hand slowly rises to her mouth`
📝 Монтажда жазбалар бірінен соң бірі шығады:
- **«Ботамның туған күні — 12 наурыз. Ұмытпа.»**
- **«Ботам шай емес, кофе ішеді. Келгенде кофе алып қою керек.»**
- **«Ботамға жиі қоңырау шалма. Жұмысына кедергі болма.»**

**#51 · 7:12–7:20 · 8 сек**
«Дауыстар» папкасы: жүздеген аудиожазба.
🖼 `[STYLE], close-up of the old phone screen with a long list of audio recordings, audio waveform icons`
🎥 `slow scroll down the list`
📝 Монтажда файл атаулары: **«Ботам 7 жаста»**, **«Ботам 1-сынып, өлең»**, **«Ботам студент болды»**, **«Ботамның дауысы 2024»**...

**#52 · 7:20–7:30 · 10 сек** 👄 · ФЛЕШБЭК
Аружан біреуін басады. Естелік: кішкентай Аружан әкесінің иығында, жас Серік оны ескі телефонға жазып жатыр.
🖼 `[STYLE], nostalgic warm sepia tones, soft vignette, slightly faded colors, [AUL_HOUSE] yard in summer, [ARUZHAN_CHILD] sitting on the shoulders of [SERIK_YOUNG], he holds an old phone up recording her, both laughing`
🎥 `girl spreads her arms wide, father spins slowly, both laugh`
🎙 **КІШКЕНТАЙ АРУЖАН:** Әке! Әке, мен сені жер мен көктей жақсы көремін!

**#53 · 7:30–7:38 · 8 сек** 👄 · ФЛЕШБЭК
Велосипед үйрету: әкесі артынан жүгіріп, отырғышынан ұстап келе жатыр.
🖼 `[STYLE], nostalgic warm sepia tones, soft vignette, slightly faded colors, village dirt road, [ARUZHAN_CHILD] riding a small bicycle, [SERIK_YOUNG] running behind holding the seat`
🎥 `he runs behind, slowly lets go, she rides on her own`
🎙 **КІШКЕНТАЙ АРУЖАН:** Әке, жіберіп жіберме!
🎙 **ЖАС СЕРІК:** Жібермеймін, ботам! Жібермеймін!

**#54 · 7:38–7:46 · 8 сек** · ФЛЕШБЭК
Автовокзал. 17 жасар Аружан оқуға кетіп барады. Автобус кетті, ал әкесі қолын бұлғап әлі тұр.
🖼 `[STYLE], nostalgic warm sepia tones, soft vignette, slightly faded colors, small bus station, [ARUZHAN_TEEN] looking out of a bus window, [SERIK] standing alone on the platform waving`
🎥 `bus drives away, he keeps waving after it is gone`

**#55 · 7:46–7:54 · 8 сек**
Қазіргі күн. Аружан жылап отыр. Тізімнің ең соңында жіберілмеген файл тұр — ол ашуланып кеткен күні жазылған.
🖼 `[STYLE], [HOSPITAL], close-up of [ARUZHAN] crying, looking at the phone, her thumb hovering over a file`
🎥 `her thumb trembles above the screen, then presses`
📝 Монтажда: **«Ботамға (жіберілмеді)» · 14 маусым**

**#56 · 7:54–8:08 · 14 сек** · ӘКЕНІҢ ДАУЫСТЫҚ ХАТЫ (1-бөлігі)
Параллель монтаж: сол түні Серік терек түбінде отырып, дауыстық хабарлама жазып жатыр (35-кадрдағы көрініс).
🖼 `[STYLE], [AUL_HOUSE] at night, moonlight, [SERIK] sitting on the bench under the poplar, holding [OLD_PHONE] near his mouth, speaking softly, eyes wet`
🎥 `he speaks quietly into the phone, pauses, looks at the sky`
🎙 **СЕРІКТІҢ ДАУЫСЫ (ақырын, шаршаған, үзіліспен):**
> Ботам... Ашуланба, жарай ма?
> Мен жаңа телефонды жақтырмағаннан емес...
> Бұл телефонда сенің бала кезгі дауысың бар.
> Жаңасына қалай көшіретінін білмеймін ғой. Жоғалып кетеді ме деп қорықтым...

**#57 · 8:08–8:22 · 14 сек** · ӘКЕНІҢ ДАУЫСТЫҚ ХАТЫ (2-бөлігі)
Аружан дәлізде тыңдап отыр. Камера баяу жақындайды.
🖼 `[STYLE], [HOSPITAL], [ARUZHAN] holding [OLD_PHONE] pressed to her ear with both hands, eyes closed, tears streaming down, very emotional close-up`
🎥 `very slow push-in, her shoulders shake`
🎙 **СЕРІКТІҢ ДАУЫСЫ:**
> Сен келмеген күндері сағынғанда осыны тыңдаймын.
> Кішкентай кезіңде «Әке, жіберіп жіберме» дейтін едің ғой...
> Мен сені әлі де жібергім келмейді, ботам. Бірақ сен үлкен болдың.
> Бақытты бол, құлыным. Ұялтсам... кешір әкеңді.

**#58 · 8:22–8:30 · 8 сек**
Аружан телефонды кеудесіне қысып, өксіп жылайды. Гүлнар құшақтайды. Дәурен бұрылып көзін сүртеді.
🖼 `[STYLE], [HOSPITAL], [ARUZHAN] sobbing and clutching [OLD_PHONE] to her chest, [GULNAR] hugging her from the side, [DAUREN] turned away wiping his eyes with his hoodie sleeve`
🎥 `mother pulls her close, Dauren wipes his eyes`
🔊 Фортепиано шарықтайды.

---

### 7-СЦЕНА. ОПЕРАЦИЯДАН КЕЙІН (8:30–9:20)

**#59 · 8:30–8:38 · 8 сек** 👄
Қызыл шам сөнеді. Есік ашылып, дәрігер шығады.
🖼 `[STYLE], [HOSPITAL], red lamp above the surgery door turned off, [DOCTOR] coming out, pulling down his mask, tired but calm face`
🎥 `door opens, he steps out, nods`
🎙 **ДӘРІГЕР:** Операция сәтті өтті. Қауіп сейілді.

**#60 · 8:38–8:44 · 6 сек** 👄
Отбасы демін бір-ақ шығарады. Гүлнар алақанын жаяды.
🖼 `[STYLE], [HOSPITAL], [GULNAR] raising her open palms in gratitude, [ARUZHAN] and [DAUREN] exhaling with relief, hugging`
🎥 `they all exhale, Dauren hugs his sister`
🎙 **ГҮЛНАР:** Алла, шүкір!

**#61 · 8:44–8:54 · 10 сек** 👄
Таңғы палата. Серік ақырын көзін ашады. Аружан оның қолын ұстап отыр.
🖼 `[STYLE], hospital ward in soft morning sunlight, [SERIK] lying in bed, slowly opening his eyes, [ARUZHAN] sitting beside holding his hand, [OLD_PHONE] in her other hand`
🎥 `sunlight through the window, he blinks, turns his head toward her`
🎙 **СЕРІК (әлсіз):** Ботам... Келдің бе?

**#62 · 8:54–9:06 · 12 сек** 👄
🖼 `[STYLE], hospital ward, close two-shot of [ARUZHAN] crying and smiling and [SERIK] weakly smiling, holding hands`
🎥 `she leans to his hand, he smiles under his mustache`
🎙 **АРУЖАН:** Әке... Кешіріңізші. Мен бәрін тыңдадым.
🎙 **СЕРІК:** Е-е... Жыламашы. Тек анау телефонды тағы ұрыспасаң болды.
🔊 Жылап тұрып күлу.

**#63 · 9:06–9:20 · 14 сек** 👄
🖼 `[STYLE], hospital ward, [ARUZHAN] holding [OLD_PHONE] and her father's hand together, determined loving face, [SERIK] with tears in his eyes`
🎥 `she places the old phone into his palm and covers it with her hand, he squeezes her hand`
🎙 **АРУЖАН:** Бұл телефонды ешқашан ауыстырмаймыз. Бірақ мен сізге дауыстарды көшіруді үйретемін. Сосын... күн сайын жаңа дауыс жіберемін.
🎙 **СЕРІК:** Келістік, ботам.

---

### 8-СЦЕНА. ЭПИЛОГ (9:20–10:00)

**#64 · 9:20–9:30 · 10 сек**
Бір айдан кейін. Күз, терек алтын түске енген. Серік орындықта, қолында жаңа телефон, ескісі жилетінің қалтасында. Аружан үйретіп отыр, Дәурен артынан басын сұғады.
🖼 `[STYLE], [AUL_HOUSE] in autumn, golden poplar leaves, [SERIK] on the bench holding [NEW_PHONE], [OLD_PHONE] visible in his vest pocket, [ARUZHAN_HOME] beside him teaching and laughing, [DAUREN] photobombing behind them`
🎥 `golden leaves fall, they laugh together`
🎙 **АРУЖАН (сырттан):** Әкем жаңа телефонды үйренді. Ескісі әлі де жүрегінің тұсында, қалтасында жүр.

**#65 · 9:30–9:40 · 10 сек**
Таң. Серік жалғыз. Жаңа телефон «дың» етеді. Хабарламаны басып тыңдайды да, телефонды жүрегіне басады.
🖼 `[STYLE], [AUL_HOUSE] at sunrise, [SERIK] alone on the bench, listening to a voice message on [NEW_PHONE], happy tears, then pressing the phone to his heart`
🎥 `he listens, smiles widely, presses the phone to his chest`
🎙 **АРУЖАННЫҢ ДАУЫСЫ (телефоннан):** Қайырлы таң, әке! Дәріңізді ішіңіз! Сағындым!

**#66 · 9:40–9:50 · 10 сек**
Жалпы көрініс: көк қақпа, терек, тау, күн шығып келеді.
🖼 `[STYLE], [AUL_HOUSE] at sunrise, wide peaceful shot, golden light, small figure of a man on the bench under the poplar`
🎥 `slow crane up and away`
📝 Монтажда (ақ әріппен):
**«Ата-анаңыздың ескі телефонына күлмеңіз. Онда сіздің бүкіл балалық шағыңыз сақтаулы болуы мүмкін.»**

**#67 · 9:50–10:00 · 10 сек** · КЕЛЕСІ БӨЛІМ
Қара экранда жазу, сосын күлкілі тизер: Дәурен әкесінің кепкасын киіп, айна алдында сөз жаттап тұр.
🖼 `[STYLE], small bedroom, [DAUREN] wearing his father's black flat cap, standing in front of a mirror, nervously rehearsing a speech, holding a single flower`
🎥 `he clears his throat, practices bowing awkwardly`
📝 Монтажда: **«Бүгін әкеңізге қоңырау шалыңыз.»** → **«Келесі бөлімде: Дәурен ғашық болды...»**
🎙 **ДӘУРЕН (айнаға):** Сәлеметсіз бе... жоқ. Сәлем! Жоқ... Ой, қойшы!

---

## 5. ДЫБЫСТАУ (ОЗВУЧКА)

| Кейіпкер | Дауыс | Сөйлеу мәнері |
|---|---|---|
| **Аружан** | жас әйел, жұмсақ, сәл қарлығыңқы | Сырттан естілетін дауысы баяу, сырласқандай. Ұрыс сахнасында жылдам, үні көтеріңкі. |
| **Серік** | 55–60 жастағы ер адам, төмен, жылы | Аз сөйлейді, үзіліс көп. Дауыстық хатты өте ақырын, сыбырға жақын, демін ұзақ алып оқиды. |
| **Гүлнар** | 50-ден асқан әйел, жылы, ана үні | Мейірімді. Түнгі қоңырауда жылап сөйлейді. |
| **Дәурен** | жасөспірім бала | Әзіл-қалжыңмен, тез сөйлейді. |
| **Кішкентай Аружан** | 6–7 жасар қыз бала | Күлкілі, еркін. |

**Кеңестер:**
- Ең жақсы нұсқа — **тірі адамдардың дауысы** (өзіңіз, туыстарыңыз, таныстарыңыз). YouTube-та бұл арнаның «өз туындысы» екенін көрсетеді және монетизацияға көмектеседі.
- AI дауыс қолдансаңыз (мысалы, ElevenLabs), қазақ тілін қаншалықты табиғи оқитынын алдымен 2–3 сөйлеммен тексеріп алыңыз. Әр кейіпкерге бір дауысты бекітіп, барлық бөлімде соны қолданыңыз.
- **Серіктің дауыстық хаты (#56–57)** — бүкіл видеоның жүрегі. Оны ең мұқият жазыңыз: фонда әлсіз жел мен шегірткенің үні, телефоннан жазылғандай сәл «телефонға тән» сапада.
- Lip-sync керек кадрларда (👄) диалогты алдымен жазып алып, кейін видеоға синхрондаңыз.

---

## 6. МУЗЫКА ЖӘНЕ ДЫБЫС

| Уақыт | Сцена | Музыка |
|---|---|---|
| 0:00–0:45 | Суық ашылу | Тыныштық → жүрек мониторы → домбыра күйінің алғашқы үні |
| 0:45–2:30 | Ауыл, дастарқан | Жеңіл, жылы домбыра, ойнақы әуен |
| 2:30–4:15 | Ұрыс | Музыка біртіндеп тоқтайды. #25-те тек сағаттың тықылы |
| 4:15–5:30 | Қала | Салқын электронды фон, оқшаулану сезімі |
| 5:30–6:10 | Қоңырау | Тыныштық, жүрек соғысы, жаңбыр |
| 6:10–8:30 | Аурухана, жаңалық | Баяу фортепиано → шарықтау шегі (#57–58) |
| 8:30–9:20 | Операциядан кейін | Фортепиано мен домбыра қосылады, жеңілдену |
| 9:20–10:00 | Эпилог | Басындағы домбыра күйі қайталанады (сақина композиция) |

**Ең маңызды дыбыс эффектілері:** әкенің домбыралы рингтоны (сериалдың «визит карточкасы» болады), жүрек мониторы, жаңбыр, терек жапырағының сыбдыры, хабарламаның «дың» еткені.

---

## 7. YOUTUBE ҮШІН ДАЙЫН МАТЕРИАЛДАР

**Атау нұсқалары:**
1. Әкесінің ескі телефонын ашқан қыз жылап жіберді... | Біздің үй 1-бөлім
2. Ол әкесінің скотчпен оралған телефонынан ұялатын. Ішін ашқанша...
3. Әкем неге жаңа телефон алмады? Себебін білгенде жылап жібердім

**Мұқаба (thumbnail):**
Аружанның жасқа толы бетінің жақын планы, қолында скотчпен оралған жарылған телефон. Мәтін (2–3 сөз, ірі, сары әріппен): **«ІШІН АШТЫМ...»**
🖼 `[STYLE], dramatic close-up of [ARUZHAN] crying, holding [OLD_PHONE] near her face, the cracked screen glowing on her face, dark blurred background, high contrast, emotional, space on the right side for text`

**Сипаттама (description):**
> Аружан әкесіне жаңа телефон сыйлағысы келді. Бірақ әкесі ескі, жарылған телефонынан бас тартпады... Себебін ол тек аурухана дәлізінде білді.
>
> «Біздің үй» — бір қазақ отбасының өмірі туралы анимациялық сериал.
>
> Бүгін әкеңізге қоңырау шалыңыз ❤️
> Пікірлерде жазыңыз: сіздің әкеңіз сізді қалай атайды?

**Shorts-қа қиып алатын сәттер:**
1. #13–14 — «Әкемнің концерті» (юмор, 20 сек)
2. #24–27 — Ұрыс: «Ұят қой, әке!» (25 сек)
3. #47–51 — Телефонның ішіндегілер (30 сек)
4. #56–58 — Әкенің дауыстық хаты (35 сек) ← ең көп таралады
5. #65 — «Қайырлы таң, әке!» (10 сек)

---

## 8. ӨНДІРІС ЧЕК-ЛИСТІ

- [ ] 4 кейіпкердің + бала/жас нұсқаларының референс парақтары
- [ ] Ескі телефонның референс суреті (барлық кадрда бірдей болуы керек!)
- [ ] 5 локацияның референс суреттері
- [ ] 67 кадрдың суреттері
- [ ] 67 кадрдың видеосы (image-to-video)
- [ ] Диалог пен сырттан естілетін дауыс жазылды
- [ ] Lip-sync (👄 белгісі бар кадрлар)
- [ ] Музыка мен дыбыс эффектілері
- [ ] Экрандағы мәтіндер (хабарламалар, жазбалар, файл атаулары) монтажда қосылды
- [ ] Қазақша субтитр (.srt)
- [ ] Мұқаба, атау, сипаттама
- [ ] 5 Shorts қиылды
