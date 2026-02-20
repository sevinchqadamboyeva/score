let ism = "Sevinch";
let ballar = [78, 85, 90, 88];

console.log("O‘quvchi:", ism);
console.log("Ballar:", ballar);

let jami = 0;

for (let i = 0; i < ballar.length; i++) {
  jami += ballar[i];
}

let ortacha = jami / ballar.length;

console.log("Jami ball:", jami);
console.log("O‘rtacha ball:", ortacha);
console.log("Hisoblash tugadi");