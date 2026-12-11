const DAY_MS=86400000, DAYS=30, WINDOW=2;
function dayKey(d=new Date()){return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY_MS;}
function newDemo(){return {name:'Spend 15 minutes on my tech job search',current:3,logs:{0:'done',1:'done',2:'missed'}};}
function stats(logs,current,fill,finished=false){
 let episode=null,returned=0,late=0;
 for(let i=0;i<=current;i++){
  const result=logs[i]||(fill&&(i<current||finished)?'missed':null);
  if(result==='done'){
   if(episode!==null){if(i-episode<=WINDOW)returned++;else late++;episode=null;}
  }else if(result==='missed'&&episode===null){episode=i;}
 }
 const open=episode!==null && current-episode<WINDOW+((logs[current]||finished)?0:1);
 if(episode!==null&&!open)late++;
 return {returned,late,open,episode,rate:returned+late?Math.round(100*returned/(returned+late)):null};
}
const AWARDS=Object.freeze([
 {id:'comeback',title:'Comeback',stamp:'BACK',hint:'Show up within two days after a miss.',line:'Back after a missed day'},
 {id:'streak3',title:'3-Day Streak',stamp:'03',hint:'Show up 3 days in a row.',line:'Three days of showing up',days:3},
 {id:'streak7',title:'7-Day Streak',stamp:'07',hint:'Show up 7 days in a row.',line:'One week of showing up',days:7},
 {id:'streak14',title:'14-Day Streak',stamp:'14',hint:'Show up 14 days in a row.',line:'Two weeks of showing up',days:14},
 {id:'streak30',title:'30-Day Streak',stamp:'30',hint:'Show up 30 days in a row.',line:'Thirty days of showing up',days:30}
]);
function streaks(logs,current){
 let run=0,best=0;
 // Leave yesterday's streak intact until today is marked or rolls over.
 const end=current-(logs[current]?0:1);
 for(let i=0;i<=end;i++){run=logs[i]==='done'?run+1:0;best=Math.max(best,run);}
 return {run,best};
}

export {DAYS, DAY_MS, WINDOW, dayKey, newDemo, stats, AWARDS, streaks};
