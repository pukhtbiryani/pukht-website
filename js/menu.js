/* Edit this file when the final menu and prices are approved. */
const PORTIONS = [
  {name:'Half', serves:'1', volume:'600 ml'}, {name:'Regular', serves:'1', volume:'750 ml'},
  {name:'Full', serves:'1–2', volume:'1,000 ml'}, {name:'Large', serves:'2–3', volume:'1,250 ml'},
  {name:'Family', serves:'3–4', volume:'2,000 ml'}
];
const MENU = [
 {id:'biryani',label:'Biryani',title:'The Art of Dum',subtitle:'Our biryani collection',icon:'dum',items:[
 ['Special Dum-e-Pukht','Boneless chicken dum biryani.','nonveg'],['Fry-Piece Biryani','Fry-piece biryani.','nonveg'],['Hyd Dum Biryani','Hyderabadi dum biryani.','nonveg'],['Anda Dum Biryani','Egg biryani.','egg'],['Classic Biryani Rice','Khushka / biryani rice.','unknown'],['Lucknowi Special Chicken Biryani','Lucknowi-style chicken biryani.','nonveg'],['Special Paneer Dum-e-Pukht','Paneer biryani.','veg'],['Veg Dum Biryani','Vegetable biryani.','veg']]},
 {id:'starters',label:'Starters',title:'The First Bite',subtitle:'Start with something bold',icon:'flame',items:[
 ['Chicken 65','Chicken 65, bone-in or boneless.','nonveg',{'Preparation':['Boneless','Bone-in'],'Pieces':['5 pcs','10 pcs']}],['Chicken Kebab','Chicken kebab.','nonveg',{'Pieces':['5–6 pcs','10 pcs']}],['Chilli Fire Chicken','Chilli chicken, bone-in or boneless.','nonveg',{'Preparation':['Boneless','Bone-in']}],['Chicken Manchurian','Bone-in or boneless.','nonveg',{'Preparation':['Boneless','Bone-in']}],['Chilli Fire Paneer','Chilli paneer.','veg'],['Paneer Manchurian','Paneer Manchurian.','veg']]},
 {id:'flame',label:'From the flame',title:'From the Flame',subtitle:'Pepper, garlic and a little heat',icon:'flame',items:[
 ['Pepper Chicken Dry','Chicken pepper dry.','nonveg'],['Garlic Toss Chicken','Garlic chicken.','nonveg'],['Lemon Chicken','Lemon chicken.','nonveg'],['Paneer Pepper Dry','Pepper paneer, dry.','veg']]},
 {id:'wok',label:'Wok & rice',title:'The Wok Counter',subtitle:'Chinese tossed rice and classic rice',icon:'wok',items:[
 ['Chicken Schezwan Fried Rice','Chicken and Schezwan fried rice.','nonveg'],['Double Anda Schezwan Fried Rice','Schezwan fried rice with double egg.','egg'],['Double Anda Chicken Schezwan Fried Rice','Schezwan fried rice with chicken and double egg.','nonveg'],['Veg Schezwan Fried Rice','Vegetable Schezwan fried rice.','veg'],['Anda Schezwan Fried Rice','Egg Schezwan fried rice.','egg'],['Veg Fried Rice','Vegetable fried rice.','veg'],['Chicken Fried Rice','Chicken fried rice.','nonveg'],['Anda Fried Rice','Egg fried rice.','egg'],['Double Anda Fried Rice','Fried rice with double egg.','egg'],['Double Anda Chicken Fried Rice','Fried rice with chicken and double egg.','nonveg'],['Paneer Fried Rice','Paneer fried rice.','veg'],['Jeera Rice','Cumin rice.','veg'],['Ghee Rice','Rice with ghee.','veg'],['Plain Rice','Plain rice.','veg']]},
 {id:'pairings',label:'Meal combos',title:'Pukht Pairings',subtitle:'Complete meals for every appetite',icon:'dum',items:[
 ['Chicken Dum Meal','Chicken biryani + 1 starter + 1 egg + raita + 1 cold drink + 1 sweet.','nonveg'],['Veg Dum Meal','Veg biryani rice + 1 veg starter + raita + 1 cold drink + 1 sweet.','veg'],['Chicken Wok Meal','Chicken fried rice + 1 chicken starter + cold drink.','nonveg'],['Veg Wok Meal','Chinese veg rice + 1 veg starter + cold drink.','veg'],['The Kebab & Dum Meal','Classic biryani rice + kebab + cold drink + egg + sweet.','nonveg']]},
 {id:'desserts',label:'Desserts',title:'A Sweet Finish',subtitle:'A little sweetness to end the meal',icon:'sweet',items:[['Gulab Jamun','2–3 pieces.','veg'],['Rasgulla','2–3 pieces.','veg']]},
 {id:'drinks',label:'Cold drinks',title:'The Cooler',subtitle:'Something refreshing',icon:'sweet',items:[['Cold Drink','Cold beverage.','veg'],['Thums Up / Pepsi','Choose your cola.','veg',{'Drink':['Thums Up','Pepsi']}],['Diet Coke','Diet cola.','veg']]}
];
