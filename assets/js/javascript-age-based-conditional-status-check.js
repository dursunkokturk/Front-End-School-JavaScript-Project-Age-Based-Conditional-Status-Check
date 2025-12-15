/*
Kullanıcıdan prompt ile yaş bilgisini alınız.

    Yaş 18’den küçükse → "Reşit değil"
    Yaş 18 ile 65 arasındaysa (18 ve 65 dahil) → "Çalışma çağında"
    Yaş 65’ten büyükse → "Emekli"

Sonucu console.log() ile yazdırınız.
*/

let userAge = prompt("Lütfen Yaşınızı Giriniz")

if (userAge < 18) {
  console.log("Reşit Değil");
} else if ((userAge >= 18) && (userAge <= 65)) {
  console.log("Çalışma Çağında");
} else if (userAge > 65) {
  console.log("Emekli");
} else {
  console.log("Lütfen Geçerli Bir Değer Giriniz")
}