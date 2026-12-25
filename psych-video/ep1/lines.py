# (speaker, display text, spoken text or None, shot, extras)
# display markup: ^word^ = yellow key word, ~word~ = pink emotion word, words joined with _ stay together
L=[
 ('N',"It's ^3_AM.^ You're ~warm,~ you're ~comfy,~ you're almost asleep.","It's three A M. You're warm, you're comfy, you're almost asleep.",'bed_open',{'lead':.9}),
 ('N',"And then, suddenly… your ^brain^ wakes up.","And then, suddenly, your brain wakes up.",'bed_wake',{}),
 ('B',"Hey! Remember that time in ^2014?^ At the ^café?^","Hey! Remember that time in twenty fourteen? At the cafe?",'brain_pop',{'lead':.3}),
 ('N',"Oh no. Not the café. The ^waiter^ brings your food and says:","Oh no. Not the cafe. The waiter brings your food, and says:",'cafe_in',{}),
 ('W',"Enjoy your meal!",None,'cafe_waiter',{}),
 ('H',"Thanks, ~you_too!~","Thanks, you too!",'cafe_you',{}),
 ('N',"~You_too.~ He's not eating. He's ^working.^ And your brain will ^never^ let you forget it.","You too. He's not eating. He's working. And your brain will never, ever let you forget it.",'cafe_freeze',{'lead':.5}),
 ('N',"And it's not just the café. The time you ~waved~ at someone who wasn't waving at you. The time you called your teacher ~“Mom”.~","And it's not just the cafe. The time you waved at someone who wasn't waving at you. The time you called your teacher, Mom.",'bed_memories',{}),
 ('N',"Here's the crazy part: ^nobody^ else remembers this. Psychologists call it the ^spotlight_effect.^","Here's the crazy part: nobody else remembers this. Psychologists call it, the spotlight effect.",'bed_memories',{}),
 ('N',"But your brain saved it in ^full_HD,^ and hits ^replay^ right when you're trying to ~sleep.~","But your brain saved it in full H D, and hits replay, right when you're trying to sleep.",'bed_replay',{}),
 ('N',"So why does your brain ^forget^ your keys… but ^keep^ every cringe moment ~forever?~","So why does your brain forget your keys, but keep every cringe moment, forever?",'archive',{}),
 ('N',"Today: ^why^ it happens… and ^3_simple_tricks^ to make it ~stop.~","Today: why it happens, and three simple tricks to make it stop.",'title',{'tail':2.6}),
]
