let yoshi = prompt("Yoshingizni kiriting")
let tajriba = prompt("Ish tajribangiz necha yil?")

if (yoshi > 21 && tajriba >= 2) {
    alert("Siz ishga qabul qilindingiz")
} else {
    alert("Siz ishga qabul qilinmadingiz")
}



let bal = prompt("Imtihon balini kiriting")
let davom = prompt("Davomat foizini kiriting")

if (bal > 60 && davom > 80) {
    alert("Talaba fandan otdi")
} else {
    alert("Talaba fandan yiqildi")
}


let yosh = prompt("Yoshingizni kiriting")
let otaona = prompt("Ota-onangiz bilan keldingizmi? ha yoki yoq")

if (yosh > 18 || otaona == "ha") {
    alert("Kinoga kirish mumkin")
} else {
    alert("Kinoga kirish mumkin emas")
}


let summa = prompt("Xarid summasi:")
let vip = prompt("VIP mijozmi? ha yoki yoq")

if (summa > 300000 || vip == "ha") {
  alert("Bepul yetkazib berish mavjud")
} else {
  alert("Yetkazib berish pullik")
}