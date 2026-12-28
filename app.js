'use strict';
{
/* ---------- Content: edit copy, questions and topics here ----------
   Each topic has four videos, then guided practice and a topic quiz.
   A concept is [name, starting state, caption, drawing]. Starting state: ok, bu, err or '' (not covered).
   One concept = one dot = one scene of the stand-in video. Quiz question n tests video n. */
const CHAPTER='Quadrilaterals', LIVE=1; // LIVE: the topic that the quick check and ready check are about
const ln=d=>`<path class="ln" pathLength="1" d="${d}"/>`,sh=d=>`<path class="shape" d="${d}"/>`,tx=(x,y,t)=>`<text x="${x}" y="${y}">${t}</text>`;
const q4=sh('M130 160 160 50 280 40 300 160Z'),ab=tx(116,170,'A')+tx(152,42,'B')+tx(292,36,'C')+tx(316,170,'D');
const pg=sh('M110 160 160 50 320 50 270 160Z'),pt=tx(96,170,'A')+tx(150,42,'B')+tx(334,46,'C')+tx(284,172,'D');
const penta=sh('M206 38 276 88 250 164 162 164 136 88Z'),rect=sh('M110 50H310V160H110Z'),rho=sh('M206 34 286 102 206 170 126 102Z'),sq=sh('M150 46H266V162H150Z');
const ray=(x,y)=>`<path class="shape" style="fill:none" d="M${x} ${y} 190 156H320"/>`;
const TOPICS=[
{name:'Polygons and angles',done:[0,1,2,4,5],skip:[3],mastered:true,videos:[
 {t:'What is a polygon?',m:4,d:'A polygon is a closed shape made only of straight sides.',c:[['Closed shapes','ok','A polygon is closed, with straight sides',penta],['Naming polygons by sides','ok','5 sides make a pentagon',penta+tx(206,114,'5 sides')]]},
 {t:'Types of angles',m:5,d:'Angles are named by how wide they open.',c:[['Acute angles','ok','Acute: less than 90°',ray(270,60)+tx(250,140,'50°')],['Right angles','ok','Right: exactly 90°',ray(190,40)+'<path class="an" d="M190 136H210V156"/>'+tx(236,132,'90°')],['Obtuse angles','bu','Obtuse: more than 90°',ray(120,60)+tx(214,134,'125°')]]},
 {t:'Angle sum of a triangle',m:4,d:'The three angles of any triangle add up to 180°.',c:[['Three angles make 180°','ok','60° + 70° + 50° = 180°',sh('M120 160 200 44 300 160Z')+tx(152,150,'60°')+tx(202,82,'70°')+tx(268,150,'50°')]]},
 {t:'Convex and concave polygons',m:3,d:'A concave polygon has at least one corner that points inwards.',c:[['Spotting a concave polygon','','One corner points inwards',sh('M130 50 206 104 284 50 262 164 152 164Z')+ln('M130 50 206 104 284 50')]]}],
 practice:[['Two angles of a triangle are 60° and 70°. What is the third?',['40°','50°','60°','130°'],1],['How many sides does a hexagon have?',['5','6','7','8'],1],['What kind of angle is 120°?',['Acute','Right','Obtuse','Straight'],2]],
 quiz:[['Which of these is a polygon?',['Circle','Triangle','Oval','Semicircle'],1],['What kind of angle is 35°?',['Acute','Right','Obtuse','Straight'],0],['Two angles of a triangle are 90° and 40°. What is the third?',['40°','50°','60°','90°'],1],['A polygon with a corner that points inwards is called…',['regular','concave','convex','equal'],1]]},
{name:'Understanding quadrilaterals',done:[],skip:[],videos:[
 {t:'Meet the Quadrilateral',m:4,card:'Can you point out the sides, angles and diagonals of any quadrilateral?',d:'A quadrilateral is a closed shape with four sides, four corners and four angles.',
  qs:[['How many diagonals does a quadrilateral have?',['1','2','3','4'],1],['How many sides does a quadrilateral have?',['3','4','5','6'],1]],
  c:[['Sides, corners and angles','','4 sides, 4 corners, 4 angles',q4+ab],['What a diagonal is','','A diagonal joins opposite corners',q4+ln('M130 160 280 40')+ab],['Counting the diagonals','','Every quadrilateral has 2 diagonals',q4+ln('M130 160 280 40')+ln('M160 50 300 160')+ab]]},
 {t:'The 360° rule',m:6,card:'Do you know what the four angles of a quadrilateral add up to?',d:'Whatever the shape, the four angles of a quadrilateral always add up to 360°.',
  qs:[['What do the four angles of a quadrilateral add up to?',['180°','270°','360°','540°'],2],['Three angles of a quadrilateral are 90°, 80° and 100°. What is the fourth?',['70°','80°','90°','100°'],2]],
  c:[['Splitting into triangles','','One diagonal makes 2 triangles',q4+'<path class="fa" d="M130 160 160 50 280 40Z"/>'+ln('M130 160 280 40')+ab],['Angles in each triangle','','Each triangle adds up to 180°',q4+ln('M130 160 280 40')+tx(186,86,'180°')+tx(248,132,'180°')],['Sum of the four angles','','180° + 180° = 360°',q4+'<text x="216" y="112" style="font-size:28px">360°</text>'+ab]]},
 {t:'Parallelograms',m:5,card:'Can you tell a parallelogram apart from other four-sided shapes?',d:'In a parallelogram, both pairs of opposite sides are parallel and equal.',
  qs:[['In a parallelogram, opposite sides are…',['only equal','only parallel','both equal and parallel','neither'],2],['One angle of a parallelogram is 70°. What is the angle opposite to it?',['20°','70°','110°','140°'],1]],
  c:[['Parallel sides','','Opposite sides are parallel',pg+ln('M160 50 320 50')+ln('M110 160 270 160')+pt],['Equal sides','','Opposite sides are equal',pg+ln('M110 160 160 50')+ln('M270 160 320 50')+tx(118,104,'5 cm')+tx(316,116,'5 cm')],['Opposite angles','','Opposite angles are equal',pg+'<path class="an" d="M134 160A24 24 0 0 0 120 138M296 50A24 24 0 0 0 310 72"/>'+tx(158,148,'70°')+tx(276,76,'70°')+pt]]},
 {t:'Diagonals of a parallelogram',m:5,card:'Do you know how the two diagonals of a parallelogram cut each other?',d:'The two diagonals of a parallelogram cut each other exactly in half.',
  qs:[['The diagonals of a parallelogram always…',['are equal','bisect each other','are parallel','never meet'],1],['Diagonal AC of a parallelogram is 10 cm. The diagonals meet at O. How long is AO?',['2 cm','4 cm','5 cm','10 cm'],2]],
  c:[['Drawing both diagonals','','Draw both diagonals',pg+ln('M110 160 320 50')+ln('M160 50 270 160')+pt],['Where they cross','','They cross at one point, O',pg+'<path class="an" d="M110 160 320 50M160 50 270 160"/><circle cx="215" cy="105" r="6" fill="#ffcd67"/>'+tx(215,88,'O')+pt],['How they bisect','','Each one is cut in half: AO = OC',pg+ln('M110 160 215 105')+ln('M215 105 320 50')+tx(158,122,'5')+tx(262,70,'5')+tx(215,132,'O')+pt]]}],
 practice:[['One angle of a parallelogram is 110°. What is the angle next to it?',['70°','90°','110°','250°'],0],['The angles of a quadrilateral are in the ratio 1 : 2 : 3 : 4. What is the smallest angle?',['18°','36°','40°','72°'],1],['Two sides of a parallelogram that meet at a corner are 6 cm and 4 cm. What is its perimeter?',['10 cm','16 cm','20 cm','24 cm'],2]],
 quiz:[['Which of these is not a quadrilateral?',['Rhombus','Trapezium','Pentagon','Kite'],2],['Two angles of a quadrilateral are 120° each. The other two are equal. How big is each one?',['30°','60°','90°','120°'],1],['ABCD is a parallelogram and AB = 8 cm. How long is CD?',['4 cm','6 cm','8 cm','16 cm'],2],['The diagonals of a parallelogram meet at O. If OB = 4 cm, how long is BD?',['2 cm','4 cm','6 cm','8 cm'],3]]},
{name:'Types of parallelograms',done:[0,1],skip:[],videos:[
 {t:'Rectangles',m:5,d:'A rectangle is a parallelogram with four right angles.',c:[['Four right angles','ok','All four angles are 90°',rect+'<path class="an" d="M110 66H126V50M294 50V66H310M310 144H294V160M126 160V144H110"/>'],['Equal diagonals','ok','Both diagonals are the same length',rect+ln('M110 160 310 50')+ln('M110 50 310 160')],['Rectangle as a parallelogram','bu','Opposite sides are still parallel',rect+ln('M110 50H310')+ln('M110 160H310')]]},
 {t:'Rhombuses',m:6,d:'A rhombus is a parallelogram with four equal sides.',c:[['Four equal sides','bu','All four sides are equal',rho+tx(150,60,'5')+tx(264,60,'5')+tx(150,152,'5')+tx(264,152,'5')],['Diagonals at 90°','err','The diagonals cross at 90°',rho+ln('M206 34V170')+ln('M126 102H286')+'<path class="an" d="M206 90H218V102"/>'],['Opposite angles in a rhombus','bu','Opposite angles are equal',rho+tx(206,66,'80°')+tx(206,156,'80°')]]},
 {t:'Squares',m:4,d:'A square has four equal sides and four right angles.',c:[['Sides and angles of a square','','4 equal sides and 4 right angles',sq+'<path class="an" d="M150 60H164V46M252 46V60H266M266 148H252V162M164 162V148H150"/>'],['Diagonals of a square','','Equal diagonals that cross at 90°',sq+ln('M150 162 266 46')+ln('M150 46 266 162')]]},
 {t:'Telling them apart',m:5,d:'Check the angles first, then the sides.',c:[['Rectangle or rhombus?','','Right angles or equal sides?',sh('M90 70H190V140H90Z')+sh('M280 50 326 104 280 158 234 104Z')],['Where squares fit','','A square is both of them',sq+tx(208,110,'Both')]]}],
 practice:[['The diagonals of a rectangle are AC and BD. If AC = 12 cm, how long is BD?',['6 cm','10 cm','12 cm','24 cm'],2],['The perimeter of a rhombus is 20 cm. How long is each side?',['4 cm','5 cm','10 cm','20 cm'],1],['How big is each angle of a square?',['45°','60°','90°','180°'],2]],
 quiz:[['Which of these is always true for a rectangle?',['All sides are equal','The diagonals are equal','It has one right angle','The diagonals never meet'],1],['The diagonals of a rhombus cross at…',['45°','60°','90°','120°'],2],['Every square is also…',['only a rectangle','only a rhombus','a rectangle and a rhombus','a trapezium only'],2],['A parallelogram has four equal sides but no right angles. What is it?',['Rectangle','Rhombus','Square','Kite'],1]]}];
const V=TOPICS[LIVE].videos,P=4,Q=5;
const nodesOf=T=>T.nodes||[...T.videos.map(v=>({t:v.t,d:v.m+' min',i:'play-circle'})),{t:'Guided practice',d:T.practice.length+' Questions',i:'assignment'},{t:'Topic Quiz',d:T.quiz.length+' Questions',i:'quiz'}];

/* Revise and Test content. Warm-up questions: [question, options, right answer, topic, video] */
const CARDS=[['What do the four angles of a quadrilateral add up to?','360°'],['How many diagonals does a quadrilateral have?','2'],['What is special about the opposite sides of a parallelogram?','They are parallel and equal'],['How do the diagonals of a parallelogram cut each other?','Exactly in half. They bisect each other'],['Which parallelogram always has equal diagonals?','The rectangle'],['At what angle do the diagonals of a rhombus cross?','90°'],['Which shape is both a rectangle and a rhombus?','The square'],['What do the three angles of a triangle add up to?','180°']];
const WARM=[['Which of these always has exactly four sides?',['Triangle','Quadrilateral','Pentagon','Circle'],1,1,0],['Three angles of a quadrilateral add up to 290°. What is the fourth?',['60°','70°','80°','90°'],1,1,1],['PQRS is a parallelogram and angle P is 65°. What is angle R?',['25°','65°','115°','130°'],1,1,2],['In a rectangle, one diagonal is 9 cm. How long is the other?',['4.5 cm','9 cm','18 cm','It can’t be found'],1,2,0],['A shape has four equal sides and four right angles. What is it?',['Kite','Rhombus','Square','Trapezium'],2,2,2]];
const EXAM=[['Which of these is a concave polygon?',['A square','A star','A triangle','A rectangle'],1,0],['Two angles of a triangle are 45° each. What is the third?',['45°','60°','90°','120°'],2,0],['How many diagonals does a quadrilateral have?',['1','2','3','4'],1,1],['The angles of a quadrilateral are 70°, 110°, 80° and x. What is x?',['80°','90°','100°','110°'],2,1],['In a parallelogram ABCD, angle A is 75°. What is angle B?',['75°','90°','105°','115°'],2,1],['The diagonals of a parallelogram meet at O. If AO = 7 cm, how long is AC?',['3.5 cm','7 cm','14 cm','21 cm'],2,1],['Which shape always has diagonals that cross at 90°?',['Rectangle','Rhombus','Trapezium','Any parallelogram'],1,2],['The perimeter of a square is 36 cm. How long is each side?',['6 cm','9 cm','12 cm','18 cm'],1,2],['Which statement is true?',['Every rectangle is a square','Every rhombus is a square','Every square is a rhombus','Every kite is a rectangle'],2,2]];
const RECAP={t:CHAPTER+' recap',m:5,d:'The whole chapter in five minutes: angles, quadrilaterals and the special parallelograms.',c:TOPICS.flatMap(t=>[t.videos[0].c[0],t.videos[t===TOPICS[0]?2:3].c[0]])};
const NOTES=[['Polygons and angles',['A polygon is a closed shape made of straight sides.','Acute is less than 90°, right is exactly 90°, obtuse is more than 90°.','The angles of a triangle add up to 180°.'],TOPICS[0].videos[0].c[1][3]],['Quadrilaterals',['4 sides, 4 corners, 4 angles and 2 diagonals.','The four angles always add up to 360°.'],TOPICS[1].videos[0].c[2][3]],['Parallelograms',['Opposite sides are parallel and equal.','Opposite angles are equal.','The diagonals cut each other in half.'],TOPICS[1].videos[3].c[2][3]],['Rectangle, rhombus, square',['Rectangle: four right angles, equal diagonals.','Rhombus: four equal sides, diagonals cross at 90°.','Square: both of these together.'],TOPICS[2].videos[2].c[0][3]]];

/* Quick checks (CFU). CHECKS[topic][video] = two questions: [question, options, right answer, hint, [solution steps]] */
const CHECK_AT=.8,CHECK_SOON=.62; // where the check sits in a video, and when "Quick check coming up" appears
const CHECKS=[
[[['Why is a circle not a polygon?',['It is not closed','It has no straight sides','It has too many sides','It has no centre'],1,'A polygon needs two things: it must be closed, and every side must be straight. A circle is closed. So what is it missing?',['A polygon is closed and made of straight sides.','A circle is closed, but its edge is curved.','It has no straight sides, so it isn’t a polygon.']],
  ['A polygon has 5 sides. What is it called?',['Triangle','Hexagon','Pentagon','Octagon'],2,'The names come from numbers. “Tri” means 3, “hexa” means 6 and “octa” means 8. Which one is left for 5?',['“Penta” means five.','A polygon with 5 sides is a pentagon.','Check: a hexagon has 6 and an octagon has 8.']]],
 [['An angle measures 40°. What kind of angle is it?',['Right','Acute','Obtuse','Straight'],1,'Compare it with a right angle, which is 90°. Is 40° wider or narrower than that?',['A right angle is 90°.','40° is less than 90°.','Angles less than 90° are acute.']],
  ['Which of these is an obtuse angle?',['30°','90°','130°','180°'],2,'An obtuse angle is wider than a right angle, but it doesn’t open all the way to a straight line.',['Obtuse means more than 90° and less than 180°.','30° is too small, 90° is a right angle and 180° is a straight line.','So the answer is 130°.']]],
 [['Two angles of a triangle are 50° and 60°. What is the third?',['60°','70°','80°','110°'],1,'All three angles together make 180°. Add the two you know first.',['Add the two angles: 50° + 60° = 110°.','Take it away from 180°: 180° − 110° = 70°.','Check: 50° + 60° + 70° = 180°.']],
  ['All three angles of a triangle are equal. How big is each one?',['45°','60°','90°','120°'],1,'Three equal angles share 180° between them.',['The three angles add up to 180°.','Share it equally: 180° ÷ 3 = 60°.','Check: 60° + 60° + 60° = 180°.']]],
 [['What makes a polygon concave?',['A corner points inwards','All its sides are equal','It has a right angle','It has many sides'],0,'Think of a cave: part of the shape goes in. Which option describes that?',['In most shapes, every corner points outwards.','If one corner points inwards, there is a dent.','A shape with a dent like this is concave.']],
  ['Which of these is not concave?',['A star','An arrowhead','A square','A plus sign'],2,'Picture each shape. Which one has no corner pointing inwards?',['A star, an arrowhead and a plus sign all have corners that point in.','All four corners of a square point out.','So the square is not concave.']]]],
[[['ABCD is a quadrilateral. Which of these is a diagonal?',['AB','BC','AC','CD'],2,'A diagonal joins two corners that are opposite each other. Sides join corners that are next to each other.',['The corners in order are A, B, C and D.','A and C are opposite each other.','So AC is a diagonal. The others are sides.']],
  ['How many corners does a quadrilateral have?',['2','3','4','5'],2,'Every side ends where the next one starts, so there is one corner for each side.',['A quadrilateral has 4 sides.','Each side meets the next one at a corner.','So it has 4 corners.']]],
 [['One diagonal splits a quadrilateral into how many triangles?',['1','2','3','4'],1,'Imagine drawing a line from one corner to the opposite corner. How many pieces do you get?',['Draw a line from A to C.','You get triangle ABC and triangle ACD.','That makes 2 triangles.']],
  ['Three angles of a quadrilateral are 100°, 90° and 70°. What is the fourth?',['80°','90°','100°','110°'],2,'The four angles make 360° together. Add the three you know, then see what is left.',['Add the three angles: 100° + 90° + 70° = 260°.','Take it away from 360°: 360° − 260° = 100°.','Check: 260° + 100° = 360°.']]],
 [['ABCD is a parallelogram. Which side is parallel to AB?',['BC','CD','AD','AC'],1,'In a parallelogram, opposite sides are parallel. Which side doesn’t touch AB?',['Opposite sides of a parallelogram are parallel.','BC and AD both touch AB, so they can’t be parallel to it.','The side opposite AB is CD.']],
  ['ABCD is a parallelogram and angle A is 80°. What is angle C?',['40°','80°','100°','160°'],1,'Angle A and angle C are opposite each other. What do you know about opposite angles?',['A and C are opposite corners.','Opposite angles of a parallelogram are equal.','So angle C is also 80°.']]],
 [['The diagonals of a parallelogram meet at O. If AO = 6 cm, how long is OC?',['3 cm','6 cm','9 cm','12 cm'],1,'O cuts the diagonal AC exactly in half. AO is one half. What is OC?',['The diagonals cut each other in half.','So AO and OC are equal.','OC = 6 cm.']],
  ['What does “bisect” mean?',['Cross at 90°','Cut into two equal parts','Run side by side','Make equal angles'],1,'“Bi” means two, as in bicycle.',['“Bi” means two and “sect” means cut.','To bisect is to cut something into two equal parts.','The diagonals of a parallelogram do this to each other.']]]],
[[['How many right angles does a rectangle have?',['1','2','3','4'],3,'Look at the corners of a door or a phone screen. How many are square?',['A rectangle has 4 corners.','Every corner is 90°.','So it has 4 right angles.']],
  ['One diagonal of a rectangle is 13 cm. How long is the other?',['6.5 cm','13 cm','26 cm','You can’t tell'],1,'A rectangle looks the same from both sides. What does that tell you about its two diagonals?',['A rectangle has two diagonals.','They are always the same length.','So the other one is also 13 cm.']]],
 [['One side of a rhombus is 7 cm. What is its perimeter?',['14 cm','21 cm','28 cm','49 cm'],2,'All the sides of a rhombus are equal. The perimeter is all of them added together.',['A rhombus has 4 equal sides.','Perimeter = 4 × 7 cm.','So the perimeter is 28 cm.']],
  ['At what angle do the diagonals of a rhombus cross?',['45°','60°','90°','120°'],2,'The two diagonals make a perfect plus sign where they meet.',['The diagonals of a rhombus cut each other in half.','They also cross at a right angle.','A right angle is 90°.']]],
 [['A square has a side of 5 cm. Which of these is true?',['All its angles are 90°','Only two sides are 5 cm','Its diagonals are different lengths','It has no right angles'],0,'A square has equal sides, and something special about its corners too.',['All four sides are 5 cm.','All four corners are right angles.','So all its angles are 90°.']],
  ['What is true for the diagonals of a square?',['They are equal and cross at 90°','They are equal but never cross','They have different lengths','They are parallel'],0,'A square is a rectangle and a rhombus. Put together what you know about the diagonals of both.',['Like a rectangle, its diagonals are equal.','Like a rhombus, its diagonals cross at 90°.','So both are true for a square.']]],
 [['A parallelogram has four equal sides and no right angles. What is it?',['Rectangle','Rhombus','Square','Trapezium'],1,'Check the angles first. No right angles rules out two of the options.',['No right angles, so it isn’t a rectangle or a square.','Four equal sides make a parallelogram a rhombus.','So it is a rhombus.']],
  ['Why is a square also a rectangle?',['It has four right angles','It has four equal sides','It is a small shape','It has no diagonals'],0,'What does a parallelogram need to be called a rectangle?',['A rectangle is a parallelogram with four right angles.','A square has four right angles.','So every square is also a rectangle.']]]]];
/* Guided practice help. HELP[topic][question] = [video it tests, what Aina asks, [right reply, wrong reply], her tip, solution] */
const HELP=[
[[2,'Before you calculate, what do the three angles of a triangle add up to?',['180°','360°'],'The three angles always make 180°. Add the two you know, then take that away from 180°.','60° + 70° = 130°, and 180° − 130° = 50°.'],[0,'What do you think “hexa” means?',['Six','Five'],'“Hexa” means six. A polygon is named after how many sides it has.','“Hexa” means six, so a hexagon has 6 sides.'],[1,'Is 120° bigger or smaller than a right angle?',['Bigger','Smaller'],'A right angle is 90°. 120° is more than that, but less than 180°. Which name fits?','120° is between 90° and 180°, so it is obtuse.']],
[[2,'What do two angles next to each other in a parallelogram add up to?',['180°','360°'],'Two angles next to each other make 180°. You know one of them, so what is left?','180° − 110° = 70°.'],[1,'How many equal parts are there in 1 : 2 : 3 : 4?',['10 parts','4 parts'],'Add them up: 1 + 2 + 3 + 4 = 10 parts, and they share 360°. The smallest angle gets one part.','360° ÷ 10 = 36°, and the smallest angle is 1 part.'],[2,'What do you know about the opposite sides of a parallelogram?',['They are equal','They are different'],'Opposite sides are equal, so there are two sides of 6 cm and two of 4 cm. The perimeter is all four added together.','6 + 4 + 6 + 4 = 20 cm.']],
[[0,'What is special about the diagonals of a rectangle?',['They are equal','They are parallel'],'The two diagonals of a rectangle are always the same length.','The diagonals of a rectangle are equal, so BD = 12 cm.'],[1,'How many equal sides does a rhombus have?',['Four','Two'],'All four sides are the same, so the perimeter is one side, four times.','20 ÷ 4 = 5 cm.'],[2,'What kind of angles does a square have?',['Right angles','Acute angles'],'All four corners of a square are right angles.','Every angle of a square is a right angle, so it is 90°.']]];

/* ---------- State: in memory only, so every reload is a fresh participant ---------- */
const fresh=()=>({fam:{},built:false,score:null,open:null,dots:new Set,sel:{},
 rev:{k:'rev',nodes:[{t:'Chapter Recap Video',d:'5 mins',i:'videocam'},{t:'Chapter flashcards',d:CARDS.length+' cards',i:'style'},{t:'Chapter Notes',d:'4 pages',i:'description'}],done:new Set,skip:new Set,revisit:new Set,vt:{},at:null,videos:[RECAP],concepts:[],
  target:T=>[0,1,2].find(i=>!T.done.has(i))??2,line:T=>T.done.size===3?'All revised!':T.done.size?'Next up: this one':'Start here!',tap:i=>[()=>go('video',{k:'rev',i:0}),()=>go('flash'),()=>go('notes')][i]()},
 test:{k:'test',nodes:[{t:'Warm-up Test',d:WARM.length+' questions to check if you’re ready',i:'rocket-launch'},{t:'Chapter Test',d:EXAM.length+' questions  •  15 mins',i:'trophy'}],done:new Set,skip:new Set([0]),noAina:true,at:null,tap:i=>i?go('rules'):warmDrawer()},
 topics:TOPICS.map((t,k)=>({...t,k,done:new Set(t.done),skip:new Set(t.skip),revisit:new Set,vt:{},mastered:!!t.mastered,quizTried:!!t.mastered,at:null,
  concepts:t.videos.flatMap((v,i)=>v.c.map((c,n)=>({name:c[0],s:c[1],v:i,n:n+1,of:v.c.length})))}))});
let S=fresh(),timers=[],clean=null,cur='home';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const stage=$('#stage'),phone=$('#phone'),drawer=$('#drawer'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const later=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t};
const pad=n=>String(n).padStart(2,'0');
let tt;const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2200)};
const nope=()=>toast('This part isn’t in the prototype yet');

let zoom=1;
function fit(){const w=innerWidth,h=innerHeight,desk=w>600;document.body.classList.toggle('desk',desk);
 zoom=desk?Math.min(1,(h-32)/880):w/412;phone.style.setProperty('--u',zoom);phone.style.setProperty('--h',(desk?880:h/zoom)+'px');phone.style.setProperty('--sb',desk?'42px':'0px')}
addEventListener('resize',fit);fit();

function go(name,arg,back){timers.forEach(clearTimeout);timers=[];clean&&clean();clean=null;drawer.hidden=true;cur=name;
 const e=document.createElement('section');e.className='scr'+(back?' back':'');stage.replaceChildren(e);SCREENS[name](e,arg)}
const on=(r,s,f)=>$$(s,r).forEach(b=>b.addEventListener('click',ev=>f(b,ev)));

/* ---------- Pieces ---------- */
const ic=n=>`<i class="i-${n}" aria-hidden="true"></i>`;
const bar=()=>`<div class="bar"><span>9:30</span><svg viewBox="0 0 46 17" aria-hidden="true"><path d="M8.500 15 0 5a13 13 0 0 1 17 0z" opacity=".2"/><path d="M18 15 32 2v13z"/><rect x="38" y="2" width="8" height="13" rx="1.500" opacity=".35"/><rect x="38" y="8" width="8" height="7" rx="1.500"/></svg></div>`;
const backBtn=(flat='')=>`<button class="rnd ${flat}" data-back aria-label="Back">${ic('arrow-back-ios-new')}</button>`;
const ava=()=>`<div class="ava"><img class="sw" src="img/swirl.webp" alt=""><img class="fc" src="img/aina.webp" alt="Aina"></div>`;
const LV={ok:'Mastered',bu:'Building up',err:'Needs Attention',new:'Not Started'};
const mast=(k,v,big)=>`<div class="mast ${k}"><div class="ring ${big?'lg':''}" style="--v:${v}"><span>${k==='new'?'-':v+'%'}${big&&k!=='new'?'<small>Mastery</small>':''}</span></div><b>${LV[k]}</b></div>`;
const covName=p=>p===0?'No coverage yet':p<40?'Low coverage':p<75?'Medium coverage':'High coverage';
const cov=(a,b,w)=>`<div class="cov"><b>${covName(a/b*100)}${ic('info')}</b><span>${a} of ${b} ${w}</span></div><div class="meter"><u style="--v:${a/b*100}"></u></div>`;
const legend=(w,n)=>`<div class="legend">${[['all','Total '+w,n[0]],['ok','Mastered',n[1]],['bu','Building Up',n[2]],['err','Needs Attention',n[3]],['','Not Started',n[4]]].map(r=>`<div><span class="dot ${r[0]}"></span>${r[1]}<b>${r[2]}</b></div>`).join('')}</div>`;
const dots=n=>`<div class="dots">${['ok','bu','err',''].map((k,i)=>n[i]?`<span><span class="dot ${k}"></span>${n[i]}</span>`:'').join('')}</div>`;

/* ---------- Path logic (T is a topic in the current state) ---------- */
const videosLeft=T=>[0,1,2,3].filter(i=>!T.done.has(i)&&!T.skip.has(i));
function target(T){if(T.noAina)return null;if(T.target)return T.target(T);const r=[...T.revisit].sort()[0];if(r!==undefined)return r;if(T.mastered)return Q;const v=videosLeft(T);if(v.length)return v[0];if(!T.done.has(P)&&!T.skip.has(P))return P;return Q}
function line(T,t){if(T.line)return T.line(T);if(T.revisit.size)return'Let’s revisit this';if(T.mastered)return'Topic mastered!';if(t===Q)return T.quizTried?'Try the quiz again?':'Ready for the quiz?';if(!T.done.size)return'Start here!';return t===P?'Time to practise':'Next up: this one'}
// Mastery and coverage both come from the concept dots, so the ring, the counts and the bar always agree
function status(T){const n=k=>T.concepts.filter(c=>c.s===k).length,counts=[n('ok'),n('bu'),n('err'),n('')],tot=T.concepts.length,cv=tot-counts[3];
 const v=cv?Math.max(T.floor||0,Math.round((counts[0]*100+counts[1]*55+counts[2]*30)/cv)):0;return{counts,tot,cv,v,k:!cv?'new':T.mastered?'ok':v<45?'err':'bu'}}
function chapter(){const s=S.topics.map(status),n=k=>s.filter(x=>x.k===k).length;return{counts:[n('ok'),n('bu'),n('err'),n('new')],cv:s.filter(x=>x.cv).length,v:Math.round(s.reduce((a,x)=>a+x.v,0)/3),k:n('ok')===3?'ok':'bu'}}
const learn=(T,i,s)=>T.concepts.forEach(c=>{if(c.v===i)c.s=s(c.s)});
function open(k,i){if(i<P)go('video',{k,i});else if(i===P)go('practice',{k});else go('quiz',{kind:'quiz',k})}
function tap(k,i){const T=S.topics[k],N=nodesOf(T),t=target(T),prev=videosLeft(T).concat(T.done.has(P)||T.skip.has(P)?[]:[P]).filter(x=>x<i)[0];
 if(T.done.has(i)||T.mastered||i===t||prev===undefined)return open(k,i);
 drawer.innerHTML=`<div class="dr" role="dialog" aria-modal="true" aria-label="You have a subtopic to finish"><button class="x" aria-label="Close">${ic('close')}</button>${ava()}<h2>You have a subtopic to finish</h2><p>You haven’t finished <b>${N[prev].t}</b> yet. Would you like to finish it first, or go ahead with <b>${N[i].t}</b>?</p><button class="pill b" data-a>Finish previous subtopic</button><button class="txt" data-b>Continue with this subtopic</button></div>`;
 drawer.hidden=false;on(drawer,'.x',()=>drawer.hidden=true);on(drawer,'[data-a]',()=>open(k,prev));on(drawer,'[data-b]',()=>open(k,i));$('[data-a]',drawer).focus({preventScroll:true})}
drawer.addEventListener('click',e=>{if(e.target===drawer&&!$('.pop,.faces',drawer))drawer.hidden=true});

/* ---------- After a video starts: Aina's tab, quick checks (CFU), guided practice help ---------- */
function ainaTab(bottom,label,f){const b=document.createElement('button');b.className='atab';b.style.bottom=bottom+'px';b.setAttribute('aria-label',label);b.innerHTML=`<img src="img/side.webp" alt="">`;b.onclick=f;stage.append(b);return b}
const confetti=n=>calm?'':`<div class="conf" aria-hidden="true">${Array.from({length:n},(_,i)=>`<u style="left:${(i*37+11)%100}%;top:${(i*53+7)%100}%;background:${['#ffc233','#35c759','#ee4036','#956fff'][i%4]};${i%3?'':'border-radius:50%;width:8px;height:8px;'}animation-delay:${i%7*.09}s;rotate:${i*47}deg"></u>`).join('')}</div>`;
// Opens over the video. One wrong try gives a hint; a second one gives the solution. done() resumes the video.
function quickCheck(T,i,time,thumb,done){const L=CHECKS[T.k][i],v=T.videos[i],e=document.createElement('section');let n=0,tries=0,pick=null,lock=false;e.className='cfu';stage.append(e);
 const top=`${bar()}<div class="ch"><svg viewBox="80 14 272 164" aria-hidden="true">${thumb}</svg><p><b>${v.t}</b><small>Paused at ${time} for a quick check</small></p><button aria-label="Rotate">${ic('mobile-rotate')}</button></div>`;
 e.innerHTML=top+'<div class="cs" role="dialog" aria-label="Quick check"></div>';on(e,'.ch button',nope);const s=$('.cs',e);
 const bub=h=>{$$('.cb',s).forEach(x=>x.remove());if(!h)return;const b=document.createElement('div');b.className='cb';b.setAttribute('role','status');b.innerHTML=h;s.append(b);return b};
 const sheet=(h,close)=>{const d=document.createElement('div');d.className='cd';d.innerHTML=`<div role="dialog" aria-modal="true"><button class="x" aria-label="Close">${ic('close')}</button>${h}</div>`;e.append(d);const f=()=>{d.remove();close()};on(d,'.x,.pill',f);d.addEventListener('click',x=>{if(x.target===d)f()});$('.pill',d).focus({preventScroll:true})};
 const hint=()=>sheet(`<h2>${ic('tips-and-updates')}Hint from Aina</h2><p>${L[n][3]}</p><button class="pill b">Got it, try again</button>`,again);
 const again=()=>{lock=false;pick=null;draw()};
 const next=()=>{lock=false;pick=null;tries=0;if(++n<L.length)draw();else well()};
 const tip=()=>{const b=bub(`<b>${ic('tips-and-updates')}Hint</b><p>Aina has a tip to help you solve this quickly.</p><div><button data-t>Try Again</button><button class="hl" data-h>View Hint</button></div>`);on(b,'[data-t]',again);on(b,'[data-h]',()=>{bub();hint()})};
 function draw(){const [q,o,a,,st]=L[n];
  s.innerHTML=`<i class="grab"></i><div class="ct"><b>Quick check ${n+1} of ${L.length}</b><span>${L.map((_,k)=>`<u class="${k<n?'d':k===n?'on':''}"></u>`).join('')}</span></div><h2>${q}</h2>${o.map((t,k)=>`<button class="opt" aria-pressed="false" data-o="${k}">${t}</button>`).join('')}<button class="atab" aria-label="Get a hint from Aina"><img src="img/side.webp" alt=""></button><div class="cf" hidden><button class="txt">Clear Selection</button><button class="pill b">Confirm</button></div>`;
  s.scrollTop=0;const f=$('.cf',s),sel=k=>{pick=k;$$('.opt',s).forEach((x,j)=>{x.classList.toggle('on',j===k);x.setAttribute('aria-pressed',j===k)});f.hidden=k===null};
  on(s,'.opt',b=>{if(!lock){bub();sel(+b.dataset.o)}});on(f,'.txt',()=>sel(null));on(s,'.atab',()=>{if(!lock)$('.cb',s)?bub():tip()});
  on(f,'.pill',()=>{lock=true;f.hidden=true;const c=$$('.opt',s)[pick];
   if(pick===a){c.classList.add('good');bub(`<b class="g">${ic('celebration')}Wohoooo!!</b><p>Great job! That’s spot on.</p>`);s.insertAdjacentHTML('beforeend',confetti(18));later(next,1900)}
   else{c.classList.add('bad');if(++tries<2)tip();else{const sol=()=>{bub();sheet(`<h2>${ic('tips-and-updates')}Solution</h2><span class="ans">Answer: ${o[a]}</span><ol>${st.map(x=>`<li>${x}</li>`).join('')}</ol><button class="pill b">Continue Quick Check</button>`,next)};const b=bub(`<button class="bx" aria-label="Close">${ic('close')}</button><b>${ic('tips-and-updates')}Not quite right</b><p>Don’t worry, I’ll explain how it works.</p><div><button class="hl" data-s>View Solution</button></div>`);on(b,'[data-s]',sol);on(b,'.bx',next)}}})}
 function well(){let left=4,t;const out=()=>{clearTimeout(t);e.remove();done()};
  s.classList.add('wd');s.innerHTML=`${confetti(26)}<button class="wx" aria-label="Back to video">${ic('close')}</button><div style="flex:1;max-height:150px"></div>${ava()}<h1 class="big">Well Done! 🎉</h1><p class="sub">You’ve made it through all the quick checks. Let’s get back to the video!</p><div class="fb"><p role="status">How was this quick check?</p><div><button data-y aria-label="Good" aria-pressed="false">${ic('thumb-up')}</button><button data-n aria-label="Not good" aria-pressed="false">${ic('thumb-down')}</button></div></div><p class="bk">Back to video in <b>${left}s</b></p><div class="wb"><u></u></div>`;
  const tick=()=>{if(--left<=0)return out();$('.bk b',s).textContent=left+'s';t=later(tick,1000)};t=later(tick,1000);
  on(s,'.wx',out);on(s,'.fb button',b=>{const y='y' in b.dataset;$$('.fb button',s).forEach(x=>x.setAttribute('aria-pressed',x===b));$('.fb',s).classList.add('set');$('.fb p',s).textContent=y?'Glad you enjoyed it!':'We’ve noted your feedback'})}
 draw()}
// Scripted help for one practice question. Typed messages get the same tip: there is no live AI in the prototype.
function chat(T,n,fuel,use){const [,ask,opts,tip]=HELP[T.k][n],e=document.createElement('section');e.className='chat';e.setAttribute('role','dialog');e.setAttribute('aria-label','Chat with Aina');
 e.innerHTML=`<div class="cht"><button aria-label="Close chat" data-c>${ic('remove')}</button><span>${ic('local-fire-department-f')}<b>${fuel}</b>&nbsp;fuels left</span></div><p class="cq"><span>Q${n+1}</span></p><div class="log" role="log"></div><form><input id="ask" placeholder="Type a message" autocomplete="off" aria-label="Type a message"><button type="button" aria-label="Voice" data-no>${ic('mic')}</button><button type="button" aria-label="Camera" data-no>${ic('photo-camera')}</button></form>`;
 stage.append(e);const log=$('.log',e),inp=$('input',e);let busy=false,step=0;
 const add=(me,t)=>{const d=document.createElement('div');d.className='msg'+(me?' me':'');if(!me)d.innerHTML='<span class="af"><img src="img/aina.webp" alt="Aina"></span>';const p=document.createElement('p');p.textContent=t;d.append(p);log.append(d);log.scrollTop=1e5;return d};
 const chips=(a,f)=>{const d=document.createElement('div');d.className='chs';a.forEach((t,k)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{if(!busy)f(k,t)};d.append(b)});log.append(d);log.scrollTop=1e5};
 const say=(t,then)=>{busy=true;$$('.chs',log).forEach(x=>x.remove());const d=add(false,'');$('p',d).innerHTML='<i class="ty"></i>';later(()=>{if(!e.isConnected)return;busy=false;$('p',d).textContent=t;then()},1100)};
 const mine=t=>{add(true,t);fuel=use();$('.cht b',e).textContent=fuel};
 const help=(pre)=>say(pre+tip,()=>{step=2;chips(['Got it, let me try'],()=>e.remove())});
 const start=()=>{step=1;say(ask,()=>chips([...opts,'I’m not sure'],(k,t)=>{mine(t);help(['Yes, that’s right. ','Not quite. ','No problem. '][k])}))};
 add(false,'Let’s solve this together');chips(['Start Solving'],(k,t)=>{mine(t);start()});
 on(e,'[data-c]',()=>e.remove());on(e,'[data-no]',nope);
 $('form',e).onsubmit=x=>{x.preventDefault();const t=inp.value.trim();if(!t||busy)return;inp.value='';mine(t);step?help(''):start()}}

/* ---------- Revise and Test helpers ---------- */
const toCard=k=>{S.open=k;go('path',{keep:1,k},1)};
const clock=s=>{s=Math.max(0,s);return[s/3600,s/60%60,s%60].map(x=>pad(Math.floor(x))).join(':')};
const ST=[['an','Answered'],['na','Not answered'],['nv','Not visited'],['mr','Not answered and marked for review'],['ar','Answered and marked for review']];
const legendX=c=>`<div class="lgs">${ST.map(([k,t])=>`<div class="${c?k+'b':''}"><span class="sd ${k}"></span>${t}${c?`<b>${c[k]}</b>`:''}</div>`).join('')}</div>`;
const check=b=>{const v=b.getAttribute('aria-checked')!=='true';b.setAttribute('aria-checked',v);$('i',b).className=v?'i-check-box-f':'i-check-box-outline-blank'};
function warmDrawer(){const T=S.topics[LIVE],w=videosLeft(T)[0];
 drawer.innerHTML=`<div class="dr wm" role="dialog" aria-modal="true" aria-label="Warm-up Test"><button class="x" aria-label="Close">${ic('close')}</button>${ic('rocket-launch')}<h2>Warm-up Test</h2><p>A quick 5-minute check to see if you’re ready for the chapter test. No marks, no pressure.</p>${w===undefined?'':`<div class="tip"><img src="img/aina.webp" alt="Aina"><span>Watch “<b>${T.videos[w].t}</b>” first for your best result.</span></div>`}<button class="pill b" data-a>Start warm-up</button>${w===undefined?'':'<button class="txt" data-b>Watch video</button>'}</div>`;
 drawer.hidden=false;on(drawer,'.x',()=>drawer.hidden=true);on(drawer,'[data-a]',()=>go('quiz',{kind:'warm'}));on(drawer,'[data-b]',()=>{S.open=LIVE;open(LIVE,w)});$('[data-a]',drawer).focus({preventScroll:true})}
function rate(next){const F=[['😩','Very Bad'],['🙁','Bad'],['😐','Average'],['😊','Good'],['😎','Very Good']],W=['Clear Questions','Well Balanced Difficulty','Highly Relevant Questions','No Technical Issues','Easy Questions','Others'],B=['Unclear Questions','Too Difficult','Not Relevant','Technical Issues','Too Easy','Others'];
 drawer.innerHTML=`<div class="dr lf" role="dialog" aria-modal="true" aria-label="Rate the test"><button class="x" aria-label="Skip">${ic('close')}</button><h2>How was your experience?</h2><div class="faces">${F.map((f,i)=>`<button data-r="${i}" aria-pressed="false"><b>${f[0]}</b>${f[1]}</button>`).join('')}</div><div class="why" hidden><h2>What made you choose that?</h2><div class="tags"></div></div><button class="pill b" data-s disabled style="width:145px;margin:28px 0 0 auto">Submit</button></div>`;
 drawer.hidden=false;const pick=(a,b)=>a.setAttribute('aria-pressed',b);
 on(drawer,'[data-r]',b=>{$$('[data-r]',drawer).forEach(x=>pick(x,x===b));$('.why',drawer).hidden=false;$('[data-s]',drawer).disabled=false;$('.tags',drawer).innerHTML=(+b.dataset.r<3?B:W).map(t=>`<button aria-pressed="false">${t}</button>`).join('');on($('.tags',drawer),'button',t=>pick(t,t.getAttribute('aria-pressed')!=='true'))});
 on(drawer,'.x,[data-s]',next)}

/* ---------- Screens ---------- */
const SCREENS={
home(e){e.classList.add('home');
 const subs=[['maths','Mathematics','err',41,4,16],['physics','Physics','new',0,0,15],['zoo','Zoology','bu',68,9,16],['chem','Chemistry','ok',88,18,22]];
 e.innerHTML=bar()+`<div class="head"><h1>Learn</h1><button class="rnd" data-no aria-label="Menu">${ic('menu')}</button><span class="sp"></span><button class="rnd" data-no aria-label="Course" style="color:var(--p40)">${ic('school')}</button><button class="rnd" data-no aria-label="Profile"><img src="img/user.webp" alt=""></button></div>
 <div class="score"><div class="row"><h2>Mastery Score</h2>${ic('info').replace('<i','<i style="font-size:18px;color:var(--n50)"')}<span class="sp"></span><button class="link" data-no>View all ›</button></div><p>Based on the tests and assignments done so far</p>
 <div class="over ok"><div class="ring" style="--v:99"><span>99%<small>Mastery</small></span></div><span><b>Overall Mastery</b>Weighed across every subject you’ve attempted</span></div>
 ${subs.map(s=>`<button class="subj" data-s="${s[0]}"><div class="row"><img src="img/${s[0]}.webp" alt=""><span>${s[1]}</span>${mast(s[2],s[3])}${ic('chevron-right')}</div>${cov(s[4],s[5],'chapters')}</button>`).join('')}</div>
 <div class="sheet"><div><h2>Resume Learning</h2><button class="resume" data-no>${ic('videocam')}<span><em>Chemistry</em><br>Oxoacids of Halogen<small>Halogens and their Compounds</small></span>${ic('chevron-right').replace('<i','<i style="color:var(--p50)"')}</button></div>
 <div><h2>Trending Videos<button class="link" data-no>View All</button></h2><div class="thumbs"><img data-no src="img/thumb1.webp" alt="What is Intelligence? Where does it begin?"><img data-no src="img/thumb2.webp" alt="Who is really in control of your life?"></div></div></div>`;
 const n=document.createElement('div');n.className='nav';n.innerHTML=`<div><button data-no>${ic('home')}Home</button><button class="on">${ic('auto-stories-f')}Learn</button><button data-no>${ic('calendar-month')}Planner</button></div><button data-no aria-label="Ask Aina"><img src="img/aina.webp" alt=""></button>`;stage.append(n);
 on(stage,'[data-no]',nope);on(e,'[data-s]',b=>b.dataset.s==='maths'?go('subject'):nope())},

subject(e){const q=chapter(),ch=[['Number Systems',[4,1,0,0],'ok',88,5,5],['Polynomials',[2,1,1,2],'bu',68,4,6],[CHAPTER,q.counts,q.k,q.v,q.cv,3],['Lines and Angles',[0,0,0,4],'new',0,0,4],['Triangles',[0,1,2,3],'err',38,3,6]];
 const card=(c,i)=>`<button class="card" data-c="${i}"><div class="row"><span class="num">${pad(i+1)}</span><span class="nm">${c[0]}${dots(c[1])}</span>${mast(c[2],c[3])}</div>${cov(c[4],c[5],'topics covered')}</button>`;
 e.innerHTML=bar()+`<div class="head">${backBtn()}</div><div class="pad"><div class="hero"><h2><img src="img/maths.webp" alt="">Mathematics</h2><div class="hbox"><div class="row">${mast('err',41,1)}${legend('Chapters',[16,1,2,1,12])}</div>${cov(4,16,'chapters covered')}</div></div>
 <h2 class="sec">All Chapters</h2>${ch.slice(0,3).map(card).join('')}<div id="mo"><button class="more">View More</button></div></div>`;
 on(e,'[data-back]',()=>go('home',0,1));const w=()=>on(e,'[data-c]:not([data-w])',b=>{b.dataset.c==='2'?go(S.built?'path':'intro'):nope()});w();
 on(e,'.more',()=>{$('#mo',e).innerHTML=ch.slice(3).map((c,i)=>card(c,i+3)).join('');on($('#mo',e),'[data-c]',nope)})},

intro(e){e.classList.add('aina-bg','blob');
 e.innerHTML=bar()+`<div class="head">${backBtn('flat')}</div><div style="height:66px;flex:none"></div>${ava()}<h1 class="big" style="margin-top:22px">${CHAPTER}</h1><p class="sub" style="margin-bottom:30px">Let’s work on this chapter together.</p>
 <div class="pick on" data-p><h3>Learn & Practice</h3><p>Build concept understanding through:</p><div class="chips"><span>${ic('play-circle')}Videos</span><span>${ic('edit')}Guided practice</span><span>${ic('check-circle')}Quiz</span></div><button class="pill v" data-learn>Start learning</button></div>
 <div class="pick" data-p tabindex="0" role="button"><h3>Revise & Test</h3><p>Check concept understanding through:</p><div class="chips"><span>${ic('autorenew')}Concept recap</span><span>${ic('target')}Test yourself</span></div><button class="pill v" data-rev>Start revision</button></div>`;
 on(e,'[data-back]',()=>go('subject',0,1));on(e,'.pick',b=>$$('.pick',e).forEach(x=>x.classList.toggle('on',x===b)));
 $$('.pick',e)[1].addEventListener('keydown',ev=>ev.key==='Enter'&&ev.currentTarget.click());
 on(e,'[data-learn]',()=>go('ready'));on(e,'[data-rev]',()=>{S.dots.clear();S.sel={};toCard('rev')})},

ready(e){e.classList.add('aina-bg');
 e.innerHTML=bar()+`<div style="flex:1 1 90px;max-height:110px;min-height:64px"></div>${ava()}<h1 class="big" style="margin:30px 50px 10px">Let’s first see what you already know</h1><p class="sub">${V.length} topics from ${CHAPTER}.<br>Swipe each one by how it feels.</p><div style="flex:1 1 40px;max-height:70px;min-height:30px"></div><div class="stack"><div></div><div></div><div></div><div>01</div></div><div style="flex:1;min-height:36px"></div><p class="hint">No right or wrong · about 30 sec</p><div style="height:36px;flex:none"></div>`;
 const n=()=>go('quick');e.addEventListener('click',n);later(n,5200)},

quick(e){let i=0,busy=false;S.fam={};e.classList.add('quick');
 e.innerHTML=`<div class="bg n"></div><div class="bg y" style="opacity:0"></div><div class="bg o" style="opacity:0"></div><img class="pat" src="img/pattern.webp" alt="">${bar()}<div class="head">${backBtn()}</div><div class="qtop"><span></span><div class="pips"></div></div><div class="deck"></div><img class="side" src="img/side.webp" alt="Aina"><div class="bub"></div><div class="qbtn"><button data-n>${ic('swipe-left')}Not Familiar</button><button data-y>${ic('swipe-right')}Familiar</button></div>`;
 const deck=$('.deck',e),Y=$('.bg.y',e),O=$('.bg.o',e);
 const say=h=>{const b=$('.bub',e),c=b.cloneNode();c.innerHTML=h;b.replaceWith(c)};
 const place=(c,k)=>{c.style.transform=`translateY(${k*18}px) scale(${1-k*.05})`;c.style.zIndex=9-k};
 const draw=()=>{deck.replaceChildren();V.slice(i,i+3).forEach((v,k)=>{const c=document.createElement('div');c.className='qc';c.innerHTML=`<span class="stamp y">FAMILIAR</span><span class="stamp o">NOT FAMILIAR</span><b>${pad(i+k+1)}</b><h2>${v.t}</h2><p>${v.card}</p>`;place(c,k);deck.append(c);if(!k)drag(c)});
  $('.qtop span',e).textContent=`Quick check ${i+1} of ${V.length}`;$('.pips',e).innerHTML=V.map((_,k)=>`<u class="${k<i?'d':k===i?'on':''}"></u>`).join('')};
 const tint=x=>{const a=Math.min(1,Math.abs(x)/110);Y.style.opacity=x>0?a:0;O.style.opacity=x<0?a:0};
 const mark=(c,x)=>{$('.stamp.y',c).style.opacity=x>0?Math.min(1,x/80):0;$('.stamp.o',c).style.opacity=x<0?Math.min(1,-x/80):0};
 function fling(yes){if(busy)return;busy=true;const c=deck.firstChild,s=yes?1:-1;S.fam[i]=yes;tint(s*200);mark(c,s*200);
  say(yes?`<b>${ic('celebration')}Ooh, a pro!</b>The Ready check will confirm it.`:'No worries, that’s what I’m here for!');
  c.style.transition='transform .35s ease-out';c.style.transform=`translate(${s*95}px,10px) rotate(${s*13}deg)`;
  later(()=>{c.style.transition='transform .35s ease-in';c.style.transform=`translate(${s*560}px,40px) rotate(${s*26}deg)`;[...deck.children].slice(1).forEach((x,k)=>{x.style.transition='transform .35s';place(x,k)})},850);
  later(()=>{i++;busy=false;tint(0);if(i<V.length){draw();say('Go with your feelings')}else go('collect')},1220)}
 function drag(c){let x0=null,y0,dx=0;
  c.onpointerdown=v=>{if(busy)return;x0=v.clientX;y0=v.clientY;c.setPointerCapture(v.pointerId);c.style.transition='none'};
  c.onpointermove=v=>{if(x0===null)return;dx=(v.clientX-x0)/zoom;c.style.transform=`translate(${dx}px,${(v.clientY-y0)/zoom*.25}px) rotate(${dx*.06}deg)`;tint(dx);mark(c,dx)};
  c.onpointerup=c.onpointercancel=()=>{if(x0===null)return;x0=null;if(Math.abs(dx)>80)fling(dx>0);else{c.style.transition='transform .25s';place(c,0);tint(0);mark(c,0)}dx=0}}
 const key=v=>{if(v.key==='ArrowRight')fling(true);if(v.key==='ArrowLeft')fling(false)};addEventListener('keydown',key);clean=()=>removeEventListener('keydown',key);
 on(e,'[data-y]',()=>fling(true));on(e,'[data-n]',()=>fling(false));on(e,'[data-back]',()=>go('intro',0,1));draw();say('Go with your feelings')},

collect(e){const y=V.filter((_,i)=>S.fam[i]).length;e.classList.add('aina-bg','blob');
 e.innerHTML=bar()+`<div style="flex:1;max-height:320px"></div>${ava()}<p class="sub" id="c" style="margin-top:36px;color:var(--v30);font-weight:500">Reading your answers…</p>`;
 later(()=>{$('#c',e).textContent='Sorting familiar and new…';e.insertAdjacentHTML('beforeend',`<div class="cnt"><div><b>${y}</b>Familiar</div><div><b>${V.length-y}</b>New for you</div></div>`)},1300);
 later(()=>go(y?'checkin':'together'),3600)},

together(e){e.classList.add('aina-bg','blob');S.topics[LIVE].skip=new Set;
 e.innerHTML=bar()+`<div class="head">${backBtn('flat')}</div><div style="flex:1;max-height:200px"></div>${ava()}<h1 class="big" style="margin-top:22px">Let’s learn this together</h1><p class="sub">I’ll guide you through every topic with videos and practice. Pick any topic to begin.</p><div class="foot"><button class="pill v">Build my learning path</button></div>`;
 on(e,'.pill',()=>go('gather'));on(e,'[data-back]',()=>go('quick',0,1))},

checkin(e){e.classList.add('aina-bg','blob');const f=V.map((v,i)=>i).filter(i=>S.fam[i]);
 e.innerHTML=bar()+`<div class="head">${backBtn('flat')}</div><div style="height:50px;flex:none"></div>${ava()}<h1 class="big" style="margin-top:26px">Check-in done!</h1><p class="sub">A quick Ready check on your familiar topics decides which videos you can skip.</p><div class="fam">Familiar Topics${f.map(i=>`<div><b>${pad(i+1)}</b>${V[i].t}<b>2 Qs</b></div>`).join('')}</div><div class="foot"><button class="pill v">Start ready check</button></div>`;
 on(e,'.pill',()=>go('quiz',{kind:'ready'}));on(e,'[data-back]',()=>go('quick',0,1))},

quiz(e,{kind,k=LIVE}){const T=S.topics[k],back=()=>go('path',{keep:1,k},1),f=V.map((v,i)=>i).filter(i=>S.fam[i]);
 const list=kind==='warm'?WARM.map(q=>({q,at:[q[3],q[4]]})):kind==='ready'?[0,1].flatMap(k=>f.map(i=>({q:V[i].qs[k],of:i}))):T[kind].map((q,i)=>({q,of:i}));
 const name={ready:'Ready Check',practice:'Guided Practice',quiz:'Topic Quiz',warm:'Warm-up Test'}[kind];let n=0,pick=null,shown=false;const right=[];e.classList.add('quiz');
 const end=()=>{const r=right.filter(Boolean).length,n=list.length;
  if(kind==='ready'){T.skip=new Set(f.filter(i=>list.every((l,j)=>l.of!==i||right[j])));if(T.skip.size===V.length)T.skip.add(P);go('score',{r,n})}
  else if(kind==='warm')go('warmres',{r,n,bad:list.filter((l,j)=>!right[j]).map(l=>l.at)});
  else if(kind==='practice'){T.done.add(P);back()}
  else{T.quizTried=true;const pass=r>=3,wrong=list.filter((l,j)=>!right[j]).map(l=>l.of);
   if(!T.mastered){T.floor=0;list.forEach((l,j)=>learn(T,l.of,()=>right[j]?'ok':pass?'bu':'err'));
    if(pass){T.mastered=true;T.revisit.clear();T.done.add(Q)}else{T.revisit=new Set(wrong);wrong.forEach(i=>{T.done.delete(i);T.skip.delete(i)})}}
   go('result',{r,n,k})}};
 const step=ok=>{right[n]=ok;n++;pick=null;shown=false;n<list.length?draw():end()};
 function draw(){const [q,o,a]=list[n].q;
  e.innerHTML=`<div class="qh">${bar()}<div class="head"><b>${name}</b><button class="rnd" data-x aria-label="Close">${ic('close')}</button></div><div class="prog"><div class="meter"><u style="--v:${(n+1)/list.length*100}"></u></div>${n+1}/${list.length}</div></div><div class="q"><h2>${q}</h2>${o.map((x,i)=>`<button class="opt" aria-pressed="false" data-o="${i}">${x}</button>`).join('')}<p class="note" role="status"></p></div><div class="two"><button class="pill o" data-idk>I don’t know this</button><button class="pill b" data-next disabled>${kind==='practice'?'Check':'Next'}</button></div>`;
  e.scrollTop=0;const nx=$('[data-next]',e);
  on(e,'.opt',b=>{if(shown)return;pick=+b.dataset.o;$$('.opt',e).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});nx.disabled=false});
  const reveal=()=>{shown=true;const ok=pick===a;$$('.opt',e)[a].classList.add('good');if(pick!==null&&!ok)$$('.opt',e)[pick].classList.add('bad');const t=$('.note',e);t.textContent=ok?'That’s right!':'The answer is '+o[a]+'.';t.classList.toggle('n',!ok&&pick!==null);nx.disabled=false;nx.textContent='Next';$('[data-idk]',e).style.visibility='hidden'};
  nx.onclick=()=>kind==='practice'&&!shown?reveal():step(pick===a);
  on(e,'[data-idk]',()=>{if(kind==='practice'){pick=null;$$('.opt',e).forEach(x=>x.classList.remove('on'));reveal()}else step(false)});
  on(e,'[data-x]',()=>kind==='ready'?go('checkin',0,1):kind==='warm'?toCard('test'):back())}
 draw()},

score(e,{r,n}){const p=r/n,skip=S.topics[LIVE].skip,[tag,c,msg]=p===1?(skip.size>V.length?['Nailed it','ok','No gaps found. Every step is optional now, but I’d still try the test.']:['Nailed it','ok','You know these well. I’ve made them optional on your path.']):p>=.7?['Almost there','ok','You know most of the concepts. Those steps are optional now, and I’ve kept a few worth a closer look.']:skip.size?['A few to revisit','','You already know some concepts. I’ve made those concepts optional.']:['I’ve got you on these','','Let’s build a personalised path around your answers.'];
 e.classList.add('aina-bg');e.innerHTML=bar()+`<div class="head">${backBtn('flat')}</div><div style="flex:1;max-height:220px"></div>${ava()}<span class="tag ${c}">${tag}</span><h1 class="big">You got ${r} of ${n} correct</h1><p class="sub">${msg}</p><div class="foot"><button class="pill v">Build my learning path</button></div>`;
 on(e,'.pill',()=>go('gather'));on(e,'[data-back]',()=>go('checkin',0,1))},

gather(e){e.classList.add('aina-bg');const c=Object.values(S.fam).some(Boolean);
 e.innerHTML=bar()+`<div style="height:290px;flex:none"></div>${ava()}<h1 class="big" style="margin:36px 40px 8px;font-size:20px;font-weight:500">Aina is going through your answers</h1><p class="sub">Looking at your chapter check-in${c?' and ready check':''}</p>`+[['Chapter check-in',28,222,0],[c?'Ready check':'New topics',262,202,.6],['What to work on',150,258,1.2],['What you know',266,332,1.8],['Your answers',14,354,2.4]].map(f=>`<span class="float" style="left:${f[1]}px;top:${f[2]}px;animation-delay:-${f[3]}s">${f[0]}</span>`).join('');
 later(()=>go('build'),3200)},

build(e){const skip=S.topics[LIVE].skip;e.classList.add('aina-bg');const L=['Picking your videos…','Marking what you can skip…','Placing practice and quiz…'];if(!skip.size)L[1]='Putting them in order…';
 const node=(i,y)=>`<div class="sk ${i%2?'r':''} ${skip.has(i)?'k':''}" style="top:${y}px;animation-delay:${.2+i*.8}s"><u></u><s></s></div>`;
 e.innerHTML=bar()+`<div style="height:84px"></div><h1 class="big" style="font-size:20px;font-weight:500">Building your learning path</h1><p class="sub" id="b">${L[0]}</p><svg width="412" height="880" style="position:absolute;left:0;top:0;pointer-events:none">${[0,1,2].map(i=>`<g transform="translate(66 ${329+170*i+(i%2?116:0)}) scale(1 ${i%2?-1:1})" style="animation:fade .5s ${.7+i*.8}s both"><path class="road" d="${ROAD}"/><path class="dash" d="${ROAD}"/></g>`).join('')}</svg>${[0,1,2,3].map(i=>node(i,250+170*i)).join('')}`;
 later(()=>$('#b',e).textContent=L[1],1500);later(()=>$('#b',e).textContent=L[2],3000);later(()=>{S.built=true;go('path')},4500)},

// arg.keep: coming back from a video, practice or quiz, so leave the cards as they were. Otherwise every card starts closed.
path(e,arg){if(!arg||!arg.keep){S.open=null;S.dots.clear();S.sel={}}
 const C=chapter();e.classList.add('chap');
 e.innerHTML=bar()+`<div class="head">${backBtn()}<h1>Learn & Practice</h1></div><div class="pad"><div class="hero"><h2><img src="img/maths.webp" alt="">${CHAPTER}</h2><div class="hbox"><div class="row">${mast(C.k,C.v,1)}${legend('Topics',[3,...C.counts])}</div>${cov(C.cv,3,'topics covered')}</div></div>
 <h2 class="sec">Topics</h2>${S.topics.map(T=>`<div class="topic" data-k="${T.k}"></div>`).join('')}
 <h2 class="sec">Revise</h2><div class="topic" data-k="rev"></div><h2 class="sec">Test</h2><div class="topic" data-k="test"></div></div>`;
 on(e,'[data-no]',nope);on(e,'[data-back]',()=>go('subject',0,1));
 let stop=null;const halt=()=>{stop&&stop();stop=null};clean=halt;
 const cardOf=k=>$(`.topic[data-k="${k}"]`,e),scrollCard=(k,smooth)=>e.scrollTo({top:cardOf(k).offsetTop-88,behavior:smooth&&!calm?'smooth':'auto'});
 const shut=k=>{S.dots.delete(k);delete S.sel[k]},settle=k=>{if(cardOf(k).offsetTop-88<e.scrollTop)scrollCard(k)}; // settle: after a long card closes, keep it in view
 // The Revise and Test cards: one arrow that opens the card
 function drawX(k,focus){const T=S[k],op=S.open===k,box=cardOf(k),n=T.done.size;box.classList.toggle('open',op);
  box.innerHTML=`<div class="row xr"><button class="top" aria-expanded="${op}" aria-label="${k==='rev'?'Revise the whole chapter':'Check what you’ve learned'}"></button><span class="num">${ic(k==='rev'?'menu-book':'fact-check')}</span><span class="nm">${k==='rev'?`Revise the whole chapter<small>${n} of 3 completed</small><span class="meter"><u style="--v:${n/3*100}"></u></span>`:`Check what you’ve learned<small>${n?n+' of 2 tests done':'2 tests'}</small>`}</span>${ic(op?'expand-less':'expand-more').replace('class="','class="arw ')}</div>${op?'<div class="path"></div>':''}`;
  on(box,'.top',()=>{const was=S.open;S.open=op?null:k;halt();if(was!==null&&was!==k){shut(was);draw(was)}draw(k,'.top');op?settle(k):scrollCard(k,true)});
  if(focus)$(focus,box).focus({preventScroll:true});if(op)stop=road(e,$('.path',box),T,!!focus)}
 function draw(k,focus){if(typeof k!=='number')return drawX(k,focus);const T=S.topics[k],s=status(T),box=cardOf(k),op=S.open===k,dt=S.dots.has(k)&&s.cv>0,any=op||dt,sel=dt?S.sel[k]:undefined;
  box.classList.toggle('open',any);
  const c=sel===undefined?null:T.concepts[sel],v=c&&T.videos[c.v];
  box.innerHTML=`<div class="row"><button class="top" aria-expanded="${any}" aria-label="${T.name}, ${LV[s.k]}. ${any?'Close':'Open'} topic"></button><span class="num">${pad(k+1)}</span><span class="nm">${T.name}${s.cv?`<button class="counts" aria-expanded="${dt}" aria-label="${dt?'Hide':'Show'} concepts">${dots(s.counts)}${ic(dt?'expand-less':'expand-more')}</button>`:''}</span>${mast(s.k,s.v)}${ic(any?'expand-less':'expand-more').replace('class="','class="arw ')}</div>
  ${dt?`<div class="cm"><h3>Concept mastery · ${s.tot} concepts</h3><div class="grid">${T.concepts.map((x,i)=>`<button data-d="${i}" aria-pressed="${i===sel}" aria-label="${x.name}, ${LV[x.s||'new']}"><span class="${x.s} ${i===sel?'on':''}"></span></button>`).join('')}</div></div>`:''}
  <div class="cvr">${cov(s.cv,s.tot,'concepts covered')}</div>
  ${c?`<button class="item"><span class="vrow"><u>${ic('play-circle')}</u><span><b>${v.t}</b><small>${v.m} min</small></span>${T.done.has(c.v)?`<span class="tick">${ic('check')}</span>`:''}</span><span class="con"><span class="dot ${c.s}"></span><span><b>${c.name}</b><small>${c.s?'':'Not covered yet · '}${c.n} of ${c.of} concept${c.of>1?'s':''} in this video</small></span></span></button>`:''}
  ${op&&!c?'<div class="path"></div>':''}`;
  // The big arrow controls the whole card: if the path or the dots are open it closes everything, otherwise it opens the path
  on(box,'.top',()=>{const was=S.open;halt();if(any){shut(k);if(op)S.open=null;draw(k,'.top');settle(k)}else{S.open=k;if(was!==null){shut(was);draw(was)}draw(k,'.top');scrollCard(k,true)}});
  on(box,'.counts',()=>{dt?S.dots.delete(k):S.dots.add(k);delete S.sel[k];halt();draw(k,'.counts')});
  on(box,'[data-d]',b=>{const i=+b.dataset.d;if(i===sel)delete S.sel[k];else S.sel[k]=i;halt();draw(k,`[data-d="${i}"]`)});
  on(box,'.item',()=>open(k,c.v));
  if(focus)$(focus,box).focus({preventScroll:true});
  if(op&&!c)stop=road(e,$('.path',box),T,!!focus)}
 S.topics.forEach(T=>draw(T.k));draw('rev');draw('test');
 if(arg&&arg.keep){const k=arg.k;if(S.sel[k]!==undefined||k==='test')scrollCard(k)}},

video(e,{k:K,i,prev}){const rev=K==='rev',T=rev?S.rev:S.topics[K],v=T.videos[i],D=v.m*60,REAL=14,asked=T.cfu=T.cfu||new Set,pct=x=>Math.round((T.vt[x]||0)*100); // a 4–6 min lesson plays in 14 s so testers do not wait
 let p=T.vt[i]>=1?0:T.vt[i]||0,rate=1,play=false,lt=0,raf=0,sc=-1;
 const lst=rev?TOPICS.map((t,k)=>`<button data-seek="${k}"><i></i><span>${t.name}<small></small></span></button>`).join(''):nodesOf(T).map((n,k)=>{const part=k<P&&!T.done.has(k)&&T.vt[k]>0;return`<button data-k="${k}" class="${k===i?'on':T.done.has(k)?'dn':''}">${ic(k===i?'videocam-f':T.done.has(k)?'check':k>=P?n.i:'videocam')}<span>${n.t}<small>${n.d}${k===i?' • Now Playing':''}</small>${k===i||part?`<span class="pr"><span class="meter"><u style="--v:${pct(k)}"></u></span>${pct(k)}%</span>`:''}</span>${part&&k!==i?'<em>Resume</em>':''}</button>`}).join('');
 e.innerHTML=bar()+`<div class="vid"><svg viewBox="-70 -4 552 311"></svg><p class="cap"><span></span></p><button class="vplay" aria-label="Play or pause">${ic('play-arrow-f')}</button><div class="vbar"><span class="now">0:00</span><input type="range" min="0" max="1000" aria-label="Video position"><span>${v.m}:00</span></div>${backBtn()}${rev?'':`<div class="vt"><button data-sp aria-label="Playback speed">${ic('speed')}<b></b></button><button data-bm aria-label="Bookmark" aria-pressed="false">${ic('bookmark')}</button></div><i class="mk" ${asked.has(i)?'hidden':''}></i><p class="soon" role="status" hidden>${ic('auto-awesome-f')}Quick check coming up</p>`}</div>
 <div class="vinfo"><h1>${v.t}</h1><small>${rev?'3 topics':'4 videos &nbsp;•&nbsp; 1 practice'}</small><p>${v.d}</p><div class="like"><button data-l aria-label="Like">${ic('thumb-up-f')}</button><span>23 Likes</span><button data-l aria-label="Dislike">${ic('thumb-down')}</button></div><h2 class="sec" style="margin:24px 0 12px">Playlist</h2><div class="pl">${lst}</div></div>`;
 const vid=$('.vid',e),rg=$('input',e),pb=$('.vplay',e),tab=rev?null:ainaTab(96,'Ask Aina',nope);
 // Quick check: the video stops at the marker, even if the student drags past it, until the check is done
 const due=()=>!rev&&!asked.has(i)&&p>=CHECK_AT,ask=()=>{p=CHECK_AT;T.vt[i]=p;paint();set(false);if($('.cfu',stage))return;quickCheck(T,i,$('.now',e).textContent,$('svg',vid).innerHTML,()=>{asked.add(i);$('.mk',e).hidden=true;paint();set(true)})};
 const paint=()=>{const k=Math.min(v.c.length-1,Math.floor(p*v.c.length));if(k!==sc){sc=k;const [,,cap,svg]=v.c[k];$('svg',vid).innerHTML=svg;$('.cap span',vid).textContent=cap}rg.value=p*1000;if(!rev){const near=!asked.has(i)&&p>=CHECK_SOON&&p<=CHECK_AT;$('.soon',e).hidden=!near;vid.classList.toggle('near',near);tab.classList.toggle('glow',near);const m=$('.on .pr',e);m.firstChild.firstChild.style.setProperty('--v',p*100);m.lastChild.textContent=Math.round(p*100)+'%'}const s=Math.round(p*D);if(rev){const a=Math.min(2,Math.floor(p*3));$$('[data-seek]',e).forEach((b,k)=>{b.className=k===a?'on':k<a?'dn':'';$('i',b).className=k===a?'i-videocam-f':k<a?'i-check':'i-videocam';$('small',b).textContent=k===a?'Now Playing':k<a?'Watched':'Up next'})}$('.now',e).textContent=Math.floor(s/60)+':'+pad(s%60)};
 const set=x=>{play=x;vid.classList.toggle('playing',x);pb.innerHTML=ic(x?'pause-f':'play-arrow-f');cancelAnimationFrame(raf);lt=0;if(x)raf=requestAnimationFrame(tick)};
 const tick=n=>{if(lt)p+=(n-lt)/1000/REAL*rate;lt=n;if(due())return ask();if(p>=1)return end();T.vt[i]=p;paint();if(play)raf=requestAnimationFrame(tick)};
 function end(){p=1;T.vt[i]=1;paint();set(false);T.done.add(i);if(rev)return go('finished',{img:'recap',h:'Recap done!',p:'You revised all 3 topics in one go. Everything’s fresh for your chapter test.',again:'Watch recap again',redo:()=>go('video',{k:'rev',i:0})});T.floor=status(T).v;learn(T,i,s=>s==='ok'?s:'bu');T.revisit.delete(i);const d=document.createElement('div');d.className='vend';d.innerHTML=`<h2>Video complete</h2><button class="pill v">Back to my path</button><button class="txt">Watch again</button>`;vid.append(d);
  on(d,'.pill',()=>go('path',{keep:1,k:K},1));on(d,'.txt',()=>{d.remove();p=0;sc=-1;set(true)})}
 pb.onclick=()=>set(!play);$('svg',vid).onclick=()=>set(!play);rg.oninput=()=>{p=rg.value/1000;lt=0;if(due())ask();else if(p>=.999)end();else{T.vt[i]=p;paint()}};
 clean=()=>cancelAnimationFrame(raf);on(e,'[data-back]',()=>go('path',{keep:1,k:K},1));on(e,'[data-seek]',b=>{p=b.dataset.seek/3+.001;lt=0;paint();if(!play)set(true)});on(e,'[data-l]',()=>toast('Thanks for the feedback'));on(e,'[data-k]',b=>{const k=+b.dataset.k;if(k===i)return;const left=p>0&&p<1&&!T.done.has(i)?i:undefined;if(k<P)go('video',{k:K,i:k,prev:left});else if(k===P)go('practice',{k:K,prev:left});else open(K,k)});
 if(!rev){on(e,'[data-sp]',b=>{rate=rate===1?1.5:rate===1.5?2:1;$('b',b).textContent=rate===1?'':rate+'x'});on(e,'[data-bm]',b=>{const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);toast(v?'Saved to bookmarks':'Bookmark removed')})}
 if(prev!==undefined){paint();const b=document.createElement('div');b.className='cb vb';b.style.bottom='216px';b.innerHTML=`<b class="w">You’re almost done with the last video</b><p>Finish the previous video to get the complete picture before moving ahead.</p><div><button data-ig>Ignore</button><button class="hl" data-gb>Go Back</button></div>`;stage.append(b);on(b,'[data-ig]',()=>{b.remove();set(true)});on(b,'[data-gb]',()=>go('video',{k:K,i:prev},1));pb.addEventListener('click',()=>b.remove(),{once:true});return}
 paint();later(()=>set(true),500)},

/* ---------- Guided practice ---------- */
practice(e,{k,prev}){const T=S.topics[k],X=T.practice.map(()=>({pick:null,ok:null})),back=()=>go('path',{keep:1,k},1);let n=0,fuel=123;e.classList.add('quiz','prac');
 const end=()=>{const all=X.every(x=>x.ok!==null);if(all)T.done.add(P);go('practiced',{k,X,all})};
 const finish=()=>{if(X.every(x=>x.ok!==null))return end();drawer.innerHTML=`<div class="pop fin" role="alertdialog" aria-label="Finish session">${ic('info')}<h2>Finish session</h2><p>You still have a few questions to answer. Are you certain you want to finish this session?</p><div class="duo"><button class="txt" data-c>Continue practice</button><button class="pill b" data-f>Finish</button></div></div>`;drawer.hidden=false;on(drawer,'[data-c]',()=>drawer.hidden=true);on(drawer,'[data-f]',end)};
 function draw(){const [q,o,a]=T.practice[n],x=X[n],shown=x.ok!==null;
  e.innerHTML=`<div class="xh">${bar()}<div class="p1"><button data-back aria-label="Back">${ic('arrow-back')}</button><button class="fi">Finish</button></div><div class="p2">${X.map((y,j)=>`<button data-g="${j}" class="${j===n?'on':''} ${y.ok===null?'':y.ok?'y':'n'}" aria-label="Question ${j+1}${y.ok===null?'':y.ok?', right':', wrong'}">Q${j+1}</button>`).join('')}<button class="pi" aria-label="About this practice">${ic('info')}</button></div></div>
  <div class="q"><h2>${q}</h2>${o.map((t,j)=>`<button class="opt ${j===x.pick?'on':''} ${shown&&j===a?'good':''} ${shown&&j===x.pick&&!x.ok?'bad':''}" aria-pressed="${j===x.pick}" data-o="${j}">${t}</button>`).join('')}${shown?`<div class="sol"><b>${x.ok?'That’s right!':'Not quite. The answer is '+o[a]+'.'}</b><p>${HELP[k][n][4]}</p></div>`:''}</div>
  <div class="two"><button class="txt" data-cl ${shown?'style="visibility:hidden"':''}>Clear Selection</button><button class="pill b" data-ok ${x.pick===null?'disabled':''}>${shown?(X.some(y=>y.ok===null)?'Next':'See results'):'Confirm'}</button></div>`;
  e.scrollTop=0;const sel=j=>{x.pick=j;$$('.opt',e).forEach((b,m)=>{b.classList.toggle('on',m===j);b.setAttribute('aria-pressed',m===j)});$('[data-ok]',e).disabled=j===null};
  on(e,'.opt',b=>{if(!shown)sel(+b.dataset.o)});on(e,'[data-cl]',()=>sel(null));on(e,'[data-back]',back);on(e,'.fi',finish);on(e,'.pi',()=>toast('Answer each question, or tap Aina for help. No marks here.'));on(e,'[data-g]',b=>{n=+b.dataset.g;draw()});
  on(e,'[data-ok]',()=>{if(!shown){x.ok=x.pick===a;draw();$('.sol',e).scrollIntoView({block:'nearest'});return}const nx=[...X.keys()].map(j=>(n+1+j)%X.length).find(j=>X[j].ok===null);if(nx===undefined)end();else{n=nx;draw()}})}
 draw();ainaTab(76,'Ask Aina for help',()=>{$('.vb',stage)?.remove();chat(T,n,fuel,()=>--fuel)});
 if(prev!==undefined){const b=document.createElement('div');b.className='cb vb';b.style.bottom='196px';b.innerHTML=`<b class="w">You still have a little more to learn!</b><p>Finish the video to make the most of what you’ve learned before practising.</p>`;stage.append(b);b.onclick=()=>b.remove();later(()=>b.remove(),6000)}},

practiced(e,{k,X,all}){e.classList.add('aina-bg');const n=X.filter(x=>x.ok!==null).length;
 e.innerHTML=bar()+`<div class="head">${backBtn('flat')}</div><div style="flex:1;max-height:220px"></div>${ava()}<h1 class="big" style="margin-top:26px">${all?'Practice completed':'Practice ended'}</h1><p class="sub">${all?'You’ve completed all the questions in this practice.':`You answered ${n} of ${X.length} questions.`} See how well you understood it in your practice report.</p><div class="foot"><button class="pill v">View Report</button><button class="txt">Return to path</button></div>`;
 on(e,'.pill',()=>go('preport',{k,X,all}));on(e,'.txt,[data-back]',()=>go('path',{keep:1,k},1))},

// Concepts tested in this practice are judged by the answers. The rest keep what their dots already say.
preport(e,{k,X,all}){const T=S.topics[k],G={s:[],w:[],n:[]};
 T.concepts.forEach(c=>{const t=X.filter((x,j)=>HELP[k][j][0]===c.v&&x.ok!==null);G[t.length?(t.every(x=>x.ok)?'s':'w'):c.s==='ok'?'s':c.s?'w':'n'].push(c)});
 const N=T.concepts.length,a=G.s.length/N*100,b=a+G.w.length/N*100;e.classList.add('chap','prep');
 e.innerHTML=bar()+`<div class="head">${backBtn()}<h1>Report</h1></div><div class="pad" style="padding-top:8px"><h2 class="pt">Practice Report</h2><p class="ps">${T.name} | ${new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</p><h3>Highlights</h3><div class="pc hl2"><div><b>Total Concepts (${N})</b>${[['s','Strong'],['w','Needs Work'],['n','Not Covered']].map(g=>`<p><span class="${g[0]}"></span>${g[1]}<b>${G[g[0]].length}</b></p>`).join('')}</div><div class="don" style="background:conic-gradient(#aeeabc 0 ${a}%,#ffdc92 0 ${b}%,#f9b4af 0)"><span>${N}</span></div></div>
 <div class="pc"><h3 style="margin-top:0">Detailed Performance</h3>${[['s','Strong'],['w','Needs Work'],['n','Not Covered']].filter(g=>G[g[0]].length).map(g=>`<div class="pg"><h4 class="${g[0]}">${g[1]}</h4>${G[g[0]].map(c=>g[0]==='s'?`<p>${c.name}</p>`:`<button data-v="${c.v}">${c.name}<span>Improve ${ic('arrow-forward')}</span></button>`).join('')}</div>`).join('')}</div></div>`;
 on(e,'[data-back]',()=>go('path',{keep:1,k},1));on(e,'[data-v]',b=>go('video',{k,i:+b.dataset.v}))},

/* ---------- Revise: recap done, flashcards, notes ---------- */
finished(e,{img,h,p,again,redo}){e.classList.add('aina-bg');
 e.innerHTML=bar()+`<div class="head">${backBtn('flat')}</div><div style="flex:1;max-height:150px"></div><img src="img/${img}.webp" alt="" width="240" height="180" style="margin:0 auto 20px;flex:none"><h1 class="big">${h}</h1><p class="sub">${p}</p><div class="foot"><button class="pill v">Continue learning</button><button class="txt">${again}</button></div>`;
 on(e,'.pill,[data-back]',()=>toCard('rev'));on(e,'.txt',redo)},

flash(e){let i=0,busy=false;e.classList.add('quick','flash');
 e.innerHTML=`<div class="bg f"></div><img class="pat" src="img/pattern.webp" alt="">${bar()}<div class="head"><span class="sp"></span><button class="rnd" data-x aria-label="Close">${ic('close')}</button></div><div class="qtop"><span></span><div class="pips"></div></div><div class="deck"></div><p class="swp">Swipe left or right for next card</p>`;
 const deck=$('.deck',e),place=(c,k)=>{c.style.transform=`translateY(${k*18}px) scale(${1-k*.05})`;c.style.zIndex=9-k};
 const draw=()=>{deck.replaceChildren();CARDS.slice(i,i+3).forEach((v,k)=>{const c=document.createElement('div');c.className='qc fc';c.innerHTML=`<h2>${v[0]}</h2><p>Tap to see answer</p>`;place(c,k);if(!k){c.tabIndex=0;c.setAttribute('role','button');drag(c)}deck.append(c)});
  $('.qtop span',e).textContent=`Flashcard ${i+1} of ${CARDS.length}`;$('.pips',e).innerHTML=CARDS.map((_,k)=>`<u class="${k<i?'d':k===i?'on':''}"></u>`).join('')};
 const flip=c=>{const a=c.classList.toggle('ans');c.animate([{scale:'0 1'},{scale:'1 1'}],{duration:calm?0:200});c.innerHTML=`<h2>${CARDS[i][a?1:0]}</h2><p>${a?'Tap to see question':'Tap to see answer'}</p>`};
 const next=s=>{if(busy)return;busy=true;const c=deck.firstChild;c.style.transition='transform .35s ease-in';c.style.transform=`translate(${s*560}px,30px) rotate(${s*20}deg)`;[...deck.children].slice(1).forEach((x,k)=>{x.style.transition='transform .35s';place(x,k)});
  later(()=>{busy=false;if(++i<CARDS.length)return draw();S.rev.done.add(1);go('finished',{img:'cards',h:'All cards done!',p:`You went through all ${CARDS.length} flashcards on ${CHAPTER}. That’s how ideas stick.`,again:'Review flashcards again',redo:()=>go('flash')})},360)};
 function drag(c){let x0=null,y0,dx=0;c.onpointerdown=v=>{if(busy)return;x0=v.clientX;y0=v.clientY;c.setPointerCapture(v.pointerId);c.style.transition='none'};
  c.onpointermove=v=>{if(x0===null)return;dx=(v.clientX-x0)/zoom;c.style.transform=`translate(${dx}px,${(v.clientY-y0)/zoom*.25}px) rotate(${dx*.05}deg)`};
  c.onpointerup=()=>{if(x0===null)return;x0=null;if(Math.abs(dx)>70)next(Math.sign(dx));else{const tapd=Math.abs(dx)<6;c.style.transition='transform .25s';place(c,0);if(tapd)flip(c)}dx=0};c.onpointercancel=()=>{x0=null;dx=0;place(c,0)}}
 const key=v=>{if(v.key==='ArrowRight')next(1);if(v.key==='ArrowLeft')next(-1);if((v.key==='Enter'||v.key===' ')&&v.target===deck.firstChild&&!busy)flip(deck.firstChild)};addEventListener('keydown',key);clean=()=>removeEventListener('keydown',key);
 on(e,'[data-x]',()=>toCard('rev'));draw()},

notes(e){e.classList.add('chap','notes');S.rev.done.add(2);
 e.innerHTML=bar()+`<div class="head">${backBtn()}<h1>Chapter Notes</h1></div>${NOTES.map((n,i)=>`<article><h2>${n[0]}</h2><svg viewBox="70 20 280 164" aria-hidden="true">${n[2]}</svg><ul>${n[1].map(x=>`<li>${x}</li>`).join('')}</ul><small>Page ${i+1} of ${NOTES.length}</small></article>`).join('')}`;
 on(e,'[data-back]',()=>toCard('rev'))},

/* ---------- Test: warm-up result ---------- */
warmres(e,{r,n,bad}){e.classList.add('aina-bg');const ok=!bad.length,one=bad.length===1;S.test.done.add(0);
 e.innerHTML=bar()+`<div class="head">${backBtn('flat')}</div><div style="flex:1;max-height:70px"></div><img src="img/steps.webp" alt="" width="173" height="130" style="margin:0 auto 20px;flex:none"><h1 class="big">${ok?'You’re test-ready!':'Let’s get you test-ready'}</h1><p class="sub">You got ${r} of ${n} right. ${ok?'You’re all set for the chapter test.':`${one?'This video':`These ${bad.length} videos`} could cost you marks in the chapter test. Fix ${one?'it':'them'} first, it’s quicker than it sounds.`}</p>${ok?'':`<div class="plan">${bad.map((b,k)=>`<div><b>${k+1}</b><span>${TOPICS[b[0]].videos[b[1]].t}</span></div>`).join('')}<div><b>${bad.length+1}</b><span>the chapter test · 15 min</span></div></div>`}<div class="foot"><button class="pill v">${ok?'Take the chapter test':'Start fixing'}</button><button class="txt">${ok?'Back to chapter':'Take the chapter test now'}</button></div>`;
 const fix=()=>{bad.forEach(([k,i])=>S.topics[k].revisit.add(i));const k=bad[0][0];S.open=k;delete S.sel[k];go('path',{keep:1,k})};
 on(e,'.pill',()=>ok?go('rules'):fix());on(e,'.txt',()=>ok?toCard('test'):go('rules'));on(e,'[data-back]',()=>toCard('test'))},

/* ---------- Test: chapter test ---------- */
rules(e){let left=600;e.classList.add('chap','rules');
 e.innerHTML=bar()+`<div class="head">${backBtn()}<h1>Instructions</h1></div><div class="rin"><p class="beg">${ic('timer')}Test will automatically begin in <b></b></p><h2>Instructions</h2><ol><li>You have 15 minutes to answer ${EXAM.length} questions.</li><li>Questions will be Single Option Correct Multiple Choice Questions.</li><li>You can change your answer to a question until the test is submitted.</li><li>There is no negative marking for incorrect responses or unattempted questions.</li><li>The Questions Palette shows the status of each question using these symbols:</li></ol>${legendX()}<ol start="6"><li>To see all your questions during the test, tap ${ic('grid-view')}</li><li>To see these instructions again during the test, tap ${ic('info')}</li></ol></div>
 <div class="agree"><button role="checkbox" aria-checked="false">${ic('check-box-outline-blank')}<span>I agree that I have read and understood all the instructions</span></button><button class="pill b" disabled>Proceed</button></div>`;
 const b=$('.beg b',e),c=$('[role=checkbox]',e),pr=$('.pill',e),t=()=>{b.textContent=clock(left);if(left--<=0)go('exam');else later(t,1000)};t();
 c.onclick=()=>{const v=c.getAttribute('aria-checked')!=='true';c.setAttribute('aria-checked',v);$('i',c).className=v?'i-check-box-f':'i-check-box-outline-blank';pr.disabled=!v};
 pr.onclick=()=>go('exam');on(e,'[data-back]',()=>toCard('test'))},

exam(e){const X=EXAM.map(()=>({a:null,seen:false,rev:false}));let n=0,left=900,view='q',show=null;e.classList.add('quiz','exam');
 const st=x=>x.rev?(x.a===null?'mr':'ar'):x.a!==null?'an':x.seen?'na':'nv',count=()=>Object.fromEntries(ST.map(([k])=>[k,X.filter(x=>st(x)===k).length]));
 const sheet=(h,cls='')=>{drawer.innerHTML=`<div class="dr lf ${cls}" role="dialog" aria-modal="true"><button class="x" aria-label="Close">${ic('close')}</button>${h}</div>`;drawer.hidden=false;on(drawer,'.x',()=>drawer.hidden=true)};
 const tm=()=>{const t=$('.clk',e);if(t)t.textContent=clock(left);if(left--<=0)send();else later(tm,1000)};
 const goTo=i=>{n=i;view='q';drawer.hidden=true;draw()};
 const submit=()=>{sheet(`<h2>Are you sure you want to submit for final marking?</h2><p>No changes will be allowed after submission. You still have ${Math.ceil(left/60)} min remaining.</p>${legendX(count())}<div class="duo"><button class="pill g" data-s>Submit</button><button class="pill b" data-c>Back to Test</button></div>`);on(drawer,'[data-c]',()=>drawer.hidden=true);on(drawer,'[data-s]',send)};
 function send(){timers.forEach(clearTimeout);const res={right:X.map((x,i)=>x.a===EXAM[i][2]),blank:X.filter(x=>x.a===null).length};S.test.done.add(1);drawer.innerHTML=`<div class="pop" role="alert">${ic('info')}<h2>Exam Submission</h2><p>Exam submission is in process. Please do not close the App.</p></div>`;drawer.hidden=false;later(()=>rate(()=>go('calc',res)),2000)}
 const palette=()=>{sheet(`<h2>Mathematics</h2><div class="pal">${X.map((x,i)=>`<button class="${st(x)}" data-g="${i}" aria-label="Question ${i+1}">${i+1}</button>`).join('')}</div>${legendX(count())}`);on(drawer,'[data-g]',b=>goTo(+b.dataset.g))};
 const report=()=>{sheet(`<h2>Report an error</h2><p class="hd">Select the issue(s) you faced</p>${['Incorrect answer options','Incorrect question','Question not clear'].map(x=>`<button class="ck" role="checkbox" aria-checked="false">${ic('check-box-outline-blank')}${x}</button>`).join('')}<label class="fld">Add other issue if any<input id="issue" placeholder="Type here"></label><div class="duo"><button class="txt" data-c>Cancel</button><button class="pill b" data-s>Submit</button></div>`);
  on(drawer,'.ck',b=>check(b));on(drawer,'[data-c]',()=>drawer.hidden=true);on(drawer,'[data-s]',()=>{drawer.hidden=true;toast('Thanks, we’ll look at this question')})};
 const filter=()=>{const f=new Set(show||ST.map(s=>s[0]));sheet(`<h2>Questions</h2><div style="margin:8px 0 32px">${ST.map(s=>`<button class="ck rt" data-f="${s[0]}" role="checkbox" aria-checked="${f.has(s[0])}"><span class="sd ${s[0]}"></span>${s[1]}${ic(f.has(s[0])?'check-box-f':'check-box-outline-blank')}</button>`).join('')}</div><button class="pill b" data-s style="width:190px;margin-left:auto">Apply</button>`);on(drawer,'.ck',b=>{check(b);b.getAttribute('aria-checked')==='true'?f.add(b.dataset.f):f.delete(b.dataset.f)});on(drawer,'[data-s]',()=>{show=f;drawer.hidden=true;draw()})};
 const info=()=>{sheet(`<h2>Instructions</h2><p>You have 15 minutes for ${EXAM.length} questions. You can change an answer until you submit, and wrong answers don’t lose marks.</p>${legendX()}`)};
 function draw(){if(view==='list'){const L=X.map((x,i)=>i).filter(i=>!show||show.has(st(X[i])));
   e.innerHTML=bar()+`<div class="head"><button class="rnd" data-q aria-label="Back to question">${ic('arrow-back-ios-new')}</button><h1>Questions</h1><span class="sp"></span><button class="rnd" data-f aria-label="Filter">${ic('filter-alt')}</button></div><div class="qlist">${L.map(i=>`<div><span class="sd ${st(X[i])}"></span><p>Q ${i+1}. ${EXAM[i][0]}<button data-g="${i}">Go to Question</button></p></div>`).join('')||'<p class="sub">No questions match this filter.</p>'}</div>`;
   on(e,'[data-q]',()=>goTo(n));on(e,'[data-f]',filter);on(e,'[data-g]',b=>goTo(+b.dataset.g));return}
  const [q,o]=EXAM[n],x=X[n];x.seen=true;
  e.innerHTML=`<div class="xh">${bar()}<div class="x1"><span><img src="img/maths.webp" alt="">Mathematics • Section 1</span><button class="pill g" data-sub>Submit</button></div><div class="x2"><b class="clk">${clock(left+1)}</b><button data-p aria-label="Previous question" ${n?'':'disabled'}>${ic('chevron-left')}</button><span>Q ${n+1}</span><button data-n aria-label="Next question" ${n<X.length-1?'':'disabled'}>${ic('chevron-right')}</button><button data-pal aria-label="Question palette">${ic('grid-view')}</button><button data-inf aria-label="Instructions">${ic('info')}</button></div></div>
  <div class="q"><div class="x3"><b>Q ${n+1}</b><button data-cl>Clear Selection</button><button data-list aria-label="All questions">${ic('description')}</button><button data-rep aria-label="Report an error">${ic('flag')}</button></div><h2>${q}</h2>${o.map((t,i)=>`<button class="opt ${x.a===i?'on':''}" aria-pressed="${x.a===i}" data-o="${i}">${t}</button>`).join('')}</div><div class="two"><button class="txt" data-mark>Mark for Review</button><button class="pill b" data-save>Save & Next</button></div>`;
  e.scrollTop=0;const fwd=()=>n<X.length-1?goTo(n+1):submit();
  on(e,'.opt',b=>{x.a=+b.dataset.o;$$('.opt',e).forEach(y=>{y.classList.toggle('on',y===b);y.setAttribute('aria-pressed',y===b)})});
  on(e,'[data-cl]',()=>{x.a=null;$$('.opt',e).forEach(y=>{y.classList.remove('on');y.setAttribute('aria-pressed',false)})});
  on(e,'[data-save]',()=>{x.rev=false;fwd()});on(e,'[data-mark]',()=>{x.rev=true;fwd()});on(e,'[data-p]',()=>goTo(n-1));on(e,'[data-n]',()=>goTo(n+1));on(e,'[data-pal]',palette);on(e,'[data-inf]',info);on(e,'[data-rep]',report);on(e,'[data-list]',()=>{view='list';draw()});on(e,'[data-sub]',submit)}
 draw();tm()},

calc(e,res){e.classList.add('calc');e.innerHTML=bar()+`<div class="spin"></div><h1>Calculating score!</h1><p class="sub">Test has been submitted successfully.<br>Calculating your score and report.</p>`;later(()=>go('report',res),2600)},

report(e,{right,blank}){const r=right.filter(Boolean).length,n=right.length,p=Math.round(r/n*100),k=p>=75?'ok':p>=45?'bu':'err';e.classList.add('chap');
 e.innerHTML=bar()+`<div class="head">${backBtn()}<h1>Report</h1></div><div class="pad"><div class="hero"><h2>Chapter Test</h2><div class="hbox"><div class="row" style="margin:0"><div class="mast ${k}"><div class="ring lg" style="--v:${p}"><span>${r}/${n}<small>Score</small></span></div></div><div class="legend">${[['ok','Correct',r],['err','Incorrect',n-r-blank],['','Not answered',blank]].map(x=>`<div><span class="dot ${x[0]}"></span>${x[1]}<b>${x[2]}</b></div>`).join('')}</div></div></div></div><h2 class="sec">How you did by topic</h2>${TOPICS.map((t,j)=>{const m=EXAM.map((q,i)=>q[3]===j?i:-1).filter(i=>i>=0),g=m.filter(i=>right[i]).length;return`<div class="card"><div class="cov"><b style="font-size:14px">${t.name}</b><span>${g} of ${m.length} correct</span></div><div class="meter"><u style="--v:${g/m.length*100}"></u></div></div>`}).join('')}<button class="pill b" style="margin-top:24px">Back to chapter</button></div>`;
 on(e,'[data-back],.pill',()=>toCard('test'))},

result(e,{r,n,k}){const T=S.topics[k],pass=r>=3;e.classList.add('aina-bg');const rv=(pass?[]:[...T.revisit]).sort();
 e.innerHTML=bar()+`<div class="head">${backBtn('flat')}</div><div style="flex:1;max-height:110px"></div><img src="img/steps.webp" alt="" width="173" height="130" style="margin:0 auto 24px;flex:none"><h1 class="big">${pass?'Topic mastered!':'Let’s build this up'}</h1><p class="sub"><b style="font-weight:600">${r} of ${n}</b> right${pass?'. You’re ready for the next topic.':r?' is a start. Here’s your plan to get there.':' this time. Here’s your plan to get there.'}</p>${pass?'':`<div class="plan">${rv.map((i,k)=>`<div><b>${k+1}</b><span><small>Revisit</small>${T.videos[i].t}</span></div>`).join('')}<div><b>${rv.length+1}</b><span><small>Retake</small>the topic quiz · ~5 min</span></div></div>`}
 <div class="foot"><button class="pill v">${pass?'Back to my path':'Start fixing'}</button>${pass?'':'<button class="txt">Take the chapter test now</button>'}</div>`;
 on(e,'.pill,[data-back]',()=>{S.open=k;delete S.sel[k];go('path',{keep:1,k})});on(e,'.txt',()=>go('rules'))}
};
const ROAD='M0 0C23.860 95.140 243.940 12.720 280 116';

/* ---------- The road, its nodes and Aina. Returns a function that stops her ---------- */
function road(e,box,T,quiet){const N=nodesOf(T),t=target(T),from=T.at,last=Math.max(-1,...T.done),H=72+170*(N.length-1)+86+16,move=from!==null&&from!==t;T.at=t;
 box.style.height=H+'px';
 box.innerHTML=`<svg height="${H}" aria-hidden="true">${N.slice(1).map((_,i)=>`<g transform="translate(34 ${151+170*i+(i%2?116:0)}) scale(1 ${i%2?-1:1})"><path class="road ${last>=i+1?'on':''}" d="${ROAD}"/><path class="dash" d="${ROAD}"/></g>`).join('')}</svg>
 ${N.map((n,i)=>{const k=T.skip.has(i),d=T.done.has(i);return`<button class="node ${i%2?'r':''} ${k?'k':''} ${d?'d':''}" data-i="${i}" style="top:${72+170*i}px"><u>${ic(n.i)}</u><span>${k&&!d?'<em>'+(T.noAina?'':'Aina says you can skip this')+'</em>':'<em class="sg" hidden>Aina’s suggestion</em>'}<b>${n.t}</b><small>${n.d}</small></span>${d?`<div class="tick">${ic('check')}</div>`:''}</button>`}).join('')}
 <div class="guide"><img src="img/stand.webp" alt="Aina is here"></div>`;
 on(box,'.node',b=>T.tap?T.tap(+b.dataset.i):tap(T.k,+b.dataset.i));if(t===null){$('.guide',box).remove();box.classList.add('noa');return()=>{}}
 const g=$('.guide',box),im=$('img',g);
 const rest=i=>[i%2?287:31,1+170*i],put=([x,y])=>{g.style.transform=`translate(${x}px,${y}px)`};
 const scrollFor=y=>Math.max(0,box.offsetTop+box.offsetParent.offsetTop*(box.offsetParent!==e)+y-e.clientHeight*.42);
 let raf=0,stopped=false;const stop=()=>{stopped=true;cancelAnimationFrame(raf)};
 function land(quick){if(stopped)return;stop();im.src='img/stand.webp';im.style.transform='';put(rest(t));if(!quick)im.classList.add('hop');
  const n=$$('.node',box)[t];n.classList.add('t');const sg=$('.sg',n);if(sg&&(!T.mastered||T.revisit.size)&&!(T.line&&T.done.size===3))sg.hidden=false;
  const s=document.createElement('div');s.className='say'+(t%2?' r':'');s.textContent=line(T,t);s.style.top=170*t+5+'px';if(t%2)s.style.right=348-272+'px';else s.style.left='76px';box.append(s)}
 if(!move){land(true);if(!quiet)e.scrollTop=scrollFor(170*t);return stop}
 put(rest(from));e.scrollTop=scrollFor(170*from);
 if(calm){e.scrollTop=scrollFor(170*t);land(true);return stop}
 // Walk the road for a move of 1 to 3 nodes; otherwise hop out and drop in (rule from the Figma notes)
 const pts=[],d=t-from;
 if(d>0&&d<=3){const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',ROAD);const len=p.getTotalLength();pts.push(rest(from));
  for(let i=from;i<t;i++){for(let k=0;k<=30;k++){const q=p.getPointAtLength(len*k/30),x=i%2?314-q.x:34+q.x;pts.push([x-15,151+170*i+q.y-92])}pts.push(rest(i+1))}}
 if(!pts.length){g.animate([{opacity:1},{opacity:0,transform:g.style.transform+' translateY(-40px)'}],{duration:350,fill:'forwards'}).onfinish=a=>{if(stopped)return;e.scrollTo({top:scrollFor(170*t),behavior:'smooth'});later(()=>{a.target.cancel();land()},650)};return stop}
 const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
 const L=cum.at(-1),dur=[0,1900,3000,4000][d];let t0=0,held=false,y0=e.scrollTop;im.src='img/walk.webp';
 box.addEventListener('pointerdown',v=>{if(!stopped&&!v.target.closest('.node')){e.scrollTop=scrollFor(170*t);land(true)}});for(const w of['wheel','touchmove'])e.addEventListener(w,()=>land(true),{passive:true,once:true});
 const tick=now=>{if(stopped)return;t0=t0||now+700;const u=Math.max(0,Math.min(1,(now-t0)/dur)),s=L*(u<.5?2*u*u:1-2*(1-u)**2);let i=1;while(i<cum.length-1&&cum[i]<s)i++;
  const f=(s-cum[i-1])/((cum[i]-cum[i-1])||1),A=pts[i-1],B=pts[i];put([A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f]);
  if(Math.abs(B[0]-A[0])>.3)held=B[0]<A[0];im.style.transform=`scaleX(${held?-1:1}) translateY(${-Math.abs(Math.sin(s/9))*2.5}px) rotate(${Math.sin(s/9)*1.5}deg)`;
  e.scrollTop=y0+(scrollFor(170*t)-y0)*(s/L);u<1?raf=requestAnimationFrame(tick):land()};
 raf=requestAnimationFrame(tick);return stop}

$('#restart').onclick=()=>{S=fresh();go('home')};
go('home');
// Facilitator/testing helper: LearnLite.go('path') etc. in the console
window.LearnLite={go,get state(){return S}};
}
