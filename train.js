// TASK B: 

// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// masalani yechimi:

function countDigits(mainString) {
    let count = 0;
    for (s of mainString) {
        if (Number(s) || s == '0') count++;
    }
    console.log(count)
    return count;
}
countDigits("ad2a54y79wet0sfgb9");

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



