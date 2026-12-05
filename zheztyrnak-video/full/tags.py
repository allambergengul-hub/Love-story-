# Eleven v3 audio tags per line: either a prefix string, or a full tagged text (if it contains the clean text pieces)
T={
0:"[slowly] [ominous]",1:"[quietly]",2:"[softly] [mysterious]",3:"[whispers]",4:"[whispers] [serious]",5:"[pause] [ominous] And whatever happens… [long pause]",
6:"[whispers] [tense] do not look at her hands.",
8:"[ominous] Her name is… [pause] Zheztyrnak.",9:"[slowly]",10:"[storytelling]",11:"[mysterious]",12:"[ominous]",13:"[quietly]",14:"[softly]",
15:"[slowly] Long black hair. [pause] A white dress. [pause] Long sleeves.",16:"[softly]",17:"[ominous] And those who said yes… [pause] [whispers] were never found.",
18:"[tense]",19:"[mysterious]",20:"[ominous]",21:"[serious]",22:"[whispers] she is patient.",23:"[quietly]",24:"[whispers] She waits for your fire… to go out.",
25:"[calm] [storytelling]",26:"[storytelling]",27:"[storytelling]",28:"[warmly]",29:"[warmly]",30:"[softly]",
31:"[old voice] [softly]",32:"[serious] [whispers]",33:"[worried]",34:"[worried] [softly]",35:"[pleading] [whispers]",
36:"[amused]",37:"[light-hearted]",38:"[slightly amused]",39:"[softly]",40:"[warmly] [chuckles]",
41:"[storytelling]",42:"[curious]",43:"[mysterious]",44:"[uneasy] And there were no other shepherds. [pause] None.",45:"[uneasy]",46:"[ominous] [slowly]",
47:"[storytelling]",48:"[mysterious]",49:"[quietly] Water was deep inside. [pause] He could hear it.",50:"[tense]",51:"[ominous] He just stood there… [pause] growling at the dark.",
52:"[tired]",53:"[ominous] So… [pause] he broke the first rule.",54:"[ominous] [slowly]",
55:"[whispers]",56:"[tense]",57:"[whispers]",58:"[whispers]",59:"[whispers] [scared] And from the ruins… [pause] someone was singing.",
60:"[softly] [mysterious]",61:"[softly] [sad]",62:"[uneasy]",63:"[whispers] [scared]",64:"[tense]",65:"[slowly]",66:"[ominous]",
67:"[sad] [softly] [breathy] Brother… [pause] I've lost my way. [shivers] I'm so cold. [whispers] Can I sit by your fire?",
68:"[tense]",69:"[conflicted]",70:"[softly] She looked so tired. So lost. [pause] So… beautiful.",71:"[serious]",72:"[whispers] [echoing]",
73:"[nervous] [shouting]",74:"[sweetly] [softly] From the village on the other side of the hill. [pause] And you, brother… [whispers] what is your name?",
75:"[ominous]",76:"[serious]",77:"[nervous] [stammers] Daniyar. My name is Daniyar.",78:"[whispers] He lied.",
79:"[creepy] [slowly]",80:"[whispers] [creepy] Daniyar… [pause] your fire is getting small.",
81:"[ominous]",82:"[tense]",83:"[whispers] And she didn't move. She didn't come closer. [pause] She just… waited.",
84:"[slowly]",85:"[tense]",86:"[whispers]",87:"[tense] [whispers]",88:"[whispers] Ten steps.",89:"[whispers] Seven.",90:"[whispers] [scared] Five.",
91:"[tense]",92:"[whispers] [scared]",93:"[tense]",94:"[whispers] Tink. [pause] Tink. [pause] Tink.",95:"[scared]",
96:"[scared] Her fingers. [pause] They were not fingers.",97:"[horrified]",98:"[horrified] [slowly]",99:"[terrified] And her face… [pause] was no longer beautiful.",
100:"[shouting] She jumped!",101:"[urgent]",102:"[urgent] [excited]",103:"[horrified]",104:"[horrified]",105:"[urgent]",
106:"[whispers] And then… [long pause] darkness.",107:"[whispers]",
108:"[sad] [slowly]",109:"[sad]",110:"[sad]",111:"[sad] [quietly]",112:"[sad] [pause] And Aktös…",113:"[sad] [whispers]",
114:"[ominous]",115:"[ominous]",116:"[mysterious] [slowly]",117:"[sad] [ominous]",
118:"[calm] [storytelling]",119:"[storytelling]",120:"[quietly]",121:"[curious] [softly]",122:"[slowly]",123:"[ominous] [whispers]",
124:"[ominous] [slowly]",125:"[whispers] [creepy]",126:"[whispers]",127:"[whispers] [creepy] his real name.",
128:"[warmly] [storytelling]",129:"[warmly]",130:"[whispers] And tonight… [pause] keep your fire burning.",
}
def tagged(i,text):
  t=T.get(i,"")
  if not t: return text
  if '[' in t and not t.strip().endswith(']'): return t
  return t+" "+text
