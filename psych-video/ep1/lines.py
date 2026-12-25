# (speaker, display text, spoken text or None, shot, extras)
# display markup: ^word^ = yellow key word, ~word~ = pink emotion word, words joined with _ stay together
L=[
 ('N',"It's ^3:07_AM.^","It's three oh seven in the morning.",'bed_open',{'lead':2.6}),
 ('N',"You're ~warm.~ You're ~comfy.~ Your eyes are finally ^closing…^",None,'bed_top',{'gap':.5}),
 ('N',"And then… out of nowhere… your ^brain^ wakes up.",None,'bed_wake',{}),
 ('B',"Hey! Remember that time in ^2014?^","Hey! Remember that time in twenty fourteen?",'brain_pop',{'lead':.8}),
 ('N',"You're at a ^café.^ The waiter brings your food and says…","You're at a cafe. The waiter brings your food, and says...",'cafe_in',{'gap':.6}),
 ('W',"Enjoy your meal!",None,'cafe_waiter',{}),
 ('H',"Thanks! ~You_too!~","Thanks! You too!",'cafe_you',{}),
 ('N',"~You_too.~ He's not eating. He's ^working.^ And you said… ~you_too.~","You too. He's not eating. He's working. And you said... you too.",'cafe_freeze',{'lead':.9}),
 ('N',"Nobody remembers this. Not the waiter. Not your friends. ^Nobody.^",None,'bed_memories',{'lead':.7}),
 ('N',"But your brain? Your brain saved it in ^full_HD…^ and plays it back at ~three_in_the_morning.~","But your brain? Your brain saved it in full H D... and plays it back, at three in the morning.",'bed_replay',{}),
 ('N',"So why does your brain ^forget^ where you put your keys… but ^keeps^ every embarrassing moment ~forever?~","So why does your brain forget where you put your keys... but keeps every embarrassing moment, forever?",'archive',{'lead':.6}),
 ('N',"Let's find out.",None,'title',{'tail':4.2}),
]
