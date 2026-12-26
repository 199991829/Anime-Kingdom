export const BUILDINGS={
  castle:{label:'القلعة',icon:'castle',base:{gold:0,food:0,stone:0,aether:0},income:{gold:2,food:0,stone:0,aether:0},hp:300},
  farm:{label:'المزرعة',icon:'farm',base:{gold:90,food:0,stone:35,aether:0},income:{gold:0,food:3,stone:0,aether:0},hp:90},
  market:{label:'السوق',icon:'market',base:{gold:120,food:50,stone:30,aether:0},income:{gold:3,food:0,stone:0,aether:0},hp:110},
  mine:{label:'المنجم',icon:'mine',base:{gold:100,food:30,stone:0,aether:0},income:{gold:0,food:0,stone:3,aether:0},hp:110},
  barracks:{label:'الثكنة',icon:'barracks',base:{gold:160,food:80,stone:70,aether:0},income:{gold:0,food:0,stone:0,aether:0},hp:160},
  wall:{label:'السور',icon:'wall',base:{gold:80,food:0,stone:120,aether:0},income:{gold:0,food:0,stone:0,aether:0},hp:360},
  tower:{label:'برج دفاعي',icon:'tower',base:{gold:140,food:0,stone:170,aether:12},income:{gold:0,food:0,stone:0,aether:0},hp:240}
};
export const TROOPS={
  infantry:{label:'مشاة',icon:'infantry',cost:{gold:45,food:35},hp:58,attack:18,range:1,role:'خط أمامي'},
  archer:{label:'رماة',icon:'archer',cost:{gold:65,food:25},hp:42,attack:22,range:2,role:'مدى بعيد'},
  mage:{label:'سحرة',icon:'mage',cost:{gold:80,food:15,aether:8},hp:34,attack:28,range:2,role:'أثير'}
};
const kits=[
  ['حارس الفجر','حارس','النور','الأساسي','درع الشروق','حصن مضيء'],['شعلة الرماد','مهاجم','النار','احتراق','قوس اللهب','موجة جمر'],['راعية الندى','معالج','الطبيعة','تجدد','ندى الحياة','نبض الغابة'],['عين الثلج','رامٍ','الجليد','تباطؤ','سهم الصقيع','مرآة الجليد'],['وريث الأثير','مهاجم','الأثير','توهج','شظية أثير','انفجار سماوي'],['حارس الجذر','حارس','الطبيعة','تجذر','قبضة الجذر','حصن أخضر'],['فارس السكون','حارس','الجليد','تجميد','مطرقة الصقيع','ليل أبيض'],['نبض البرق','مهاجم','الأثير','صعق','ومضة برق','عاصفة النجوم'],['سيف الشعاع','مهاجم','النور','إضعاف','قوس الشعاع','شعاع الحكم'],['سهم اللهب','رامٍ','النار','احتراق','سهم متوهج','مطر الجمر'],['حارسة الينبوع','معالج','الطبيعة','تجدد','رذاذ شفاء','ينبوع العودة'],['قارئ النجوم','معالج','الأثير','توهج','خيط نجمي','مدار الفجر']
];
export const HEROES=kits.map(([label,role,element,status,basic,ultimate],id)=>({id,label,role,element,status,rarity:id<3?'نادر':'مميز',biography:'TBD — editable content',personality:'TBD — editable content',stats:{hp:100+(id%4)*8,attack:32+(id%5)*3,range:role==='رامٍ'?2:1},abilities:[{label:basic,effect:status,power:18+id%4*3},{label:`${ultimate} — مهارة`,effect:status,power:24+id%5*3}],ultimate:{label:ultimate,effect:status,power:55+id%4*5},level:1,xp:0,ultimateCharge:0,unlocked:id<3}));
export const REGIONS=[
  {id:0,label:'السهول المضيئة',element:'النور',terrain:'سهل',color:0x6689a8,boss:'زعيم المنطقة — TBD',unlocked:true},
  {id:1,label:'وادي الرماد',element:'النار',terrain:'حمم',color:0x9b665a,boss:'زعيم المنطقة — TBD',unlocked:false},
  {id:2,label:'غابة الهمس',element:'الطبيعة',terrain:'غابة',color:0x4b936e,boss:'زعيم المنطقة — TBD',unlocked:false},
  {id:3,label:'قمة السكون',element:'الجليد',terrain:'ثلج',color:0x765d9b,boss:'زعيم المنطقة — TBD',unlocked:false},
  {id:4,label:'بحر النجوم',element:'الأثير',terrain:'ماء',color:0xbd8f54,boss:'زعيم المنطقة — TBD',unlocked:false}
];
export const BATTLES=REGIONS.flatMap(region=>Array.from({length:8},(_,stage)=>({id:region.id*8+stage,region:region.id,stage,label:`المعركة ${stage+1}`,terrain:region.terrain,element:region.element,enemyCount:5+Math.min(3,Math.floor(stage/2)),boss:stage===7,story:'TBD — editable encounter text',reward:{gold:80+stage*20,aether:stage===7?30:5}})));
export const DEFAULT_STATE={schemaVersion:2,resources:{gold:620,food:540,stone:420,aether:85},territory:1,buildings:{castle:{level:1},farm:{level:1},market:{level:1},mine:{level:1},barracks:{level:1},wall:{level:1},tower:{level:1}},troops:{infantry:5,archer:0,mage:0,level:1},heroes:HEROES,regionProgress:[0,0,0,0,0],currentView:'kingdom',lastTick:Date.now(),battle:null,history:[],settings:{sound:true,quality:'high'}};
