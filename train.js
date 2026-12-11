// TASK D :

// Shunday function tuzing, u 2ta string parametr ega bolsin,
// hamda agar har ikkala string bir hil harflardan iborat bolsa
// true aks holda false qaytarsin

// MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;

// masalani yechimi:
function checkContent(string1, string2) {
  const string1ForArray = string1.split("").sort();
  const string2ForArray = string2.split("").sort();
  const arraysEqual = (s1, s2) =>
    s1.length === s2.length && s1.every((val, index) => val === s2[index]);
  return arraysEqual(string1ForArray, string2ForArray);
}

const result = checkContent("mitgroup", "gmtiprou");

console.log(result);

// MITASK-C

// Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin,
// hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul.
// Har bir method ishga tushgan vaqt ham log qilinsin.
// MASALAN: const shop = new Shop(4, 5, 2);
// shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud!
// shop.sotish('non', 3) & shop.qabul('cola', 4) &
// shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!

// masalani yechimi:
// class Shop {
//     constructor(non, lagmon, cola) {
//         this.non = non;
//         this.lagmon = lagmon;
//         this.cola = cola;
//     }
//     qoldiq() {
//         const now = new Date();

//         const hour = String(now.getHours()).padStart(2, "0");
//         const minute = String(now.getMinutes()).padStart(2, "0");

//         console.log(`${hour}:${minute} da ${this.non} ta non, ${this.lagmon} ta lagmon va ${this.cola} ta cola mavjud!`)
//     };
//     qabul(product, count) {
//         switch (product) {
//             case 'non':
//                 this.non += count;
//                 break;
//             case "lagmon":
//                 this.lagmon += count;
//                 break;
//             case "cola":
//                 this.cola += count;
//                 break;
//             default:
//                 console.log("bunday mahsulot mavjud emas.")
//         }
//     };
//     sotish(product, count) {
//         switch (product) {
//             case 'non':
//                 this.non -= count;
//                 break;
//             case "lagmon":
//                 this.lagmon -= count;
//                 break;
//             case "cola":
//                 this.cola -= count;
//                 break;
//             default:
//                 console.log("bunday mahsulot mavjud emas.")
//         }
//     };
// }

// const shop = new Shop(4, 5, 2);
// shop.qoldiq();
// shop.sotish("cola", 1)
// shop.qabul("lagmon", 3)
// shop.qoldiq();

// TASK B:

// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// masalani yechimi:

// function countDigits(mainString) {
//     let count = 0;
//     for (s of mainString) {
//         if (Number(s) || s == '0') count++;
//     }
//     console.log(count)
//     return count;
// }
// countDigits("ad2a54y79wet0sfgb9");

// A-TASK:

// Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
// MASALAN countLetter("e", "engineer") 3ni return qiladi.

// masalani yechimi:
// function countLetter(shortString, mainString) {
//     let i = 0;
//     let count = -1;
//     while (i !== -1) {
//         i = mainString.indexOf(shortString)
//         mainString = mainString.slice(i + shortString.length, mainString.length);
//         count++;
//     };
//     return count;
// }
// const result = countLetter("e", "engineer");
// console.log(result);

// console.log("Jack Ma maslahatlari");
// const list = [
//     "yaxshi talaba bo'ling",//0-20
//     "tog'ri boshliq tanlang va ko'proq xato qiling",//20-30
//     "o'zinggizfa ishlashni boshlang",//30-40
//     "siz kuchli bo'lgan narsalarni qiling",//40-50
//     "yoshlarga invetsiya qiling",//50-60
//     "endi dam oling, foydasi yo'q",//60
// ]
// function maslahatBering(a, callback) {
//     if (typeof a !== "number") callback('insert a number', null);
//     else if (a <= 20) callback(null, list[0]);
//     else if (a > 20 && a <= 30) callback(null, list[1]);
//     else if (a > 30 && a <= 40) callback(null, list[2]);
//     else if (a > 40 && a <= 50) callback(null, list[3]);
//     else if (a > 50 && a <= 60) callback(null, list[4]);
//     else {
//         // callback(null, list[5]);
//         setTimeout(function(){
//             callback(null, list[5], 5000)
//         })
//     }
// }

// console.log('passed here 0')
// maslahatBering(65, (err, data) => {
//     if (err) console.log("ERROR: ", err);
//     else {
//         console.log("javob: ", data)
//     }
// })
// console.log('passed here 1')

// async function maslahatBering(a) {
//     if (typeof a !== "number") throw new Error('insert a number');
//     else if (a <= 20) return list[0];
//     else if (a > 20 && a <= 30) return list[1];
//     else if (a > 30 && a <= 40) return list[2];
//     else if (a > 40 && a <= 50) return list[3];
//     else if (a > 50 && a <= 60) return list[4];
//     else {
//         // callback(null, list[5]);

//         // setTimeout(function(){
//         //     callback(null, list[5], 5000)
//         // })
//         return new Promise((resolve, reject) => {
//             setTimeout(() => {
//                 resolve(list[5]);

//             }, 5000);
//         })
//     }
// }

// console.log('passed here 0')
// //then/catch
// maslahatBering(45)
//     .then(data => { console.log('javob: ', data) })
//     .catch((err) => { console.log("ERROR: ", err) });
// console.log('passed here 1')

//asyn/await
// async function run() {
//     let javob = await maslahatBering(20);
//     console.log(javob)
//     javob = await maslahatBering(31);
//     console.log(javob)
//     javob = await maslahatBering(2420);
//     console.log(javob)
// };
// run()
