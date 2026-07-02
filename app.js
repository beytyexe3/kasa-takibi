class Islem {
  constructor(id, aciklama, miktar) {
    this.id = id;
    this.aciklama = aciklama;
    this.miktar = miktar;
  }
}

class Depo {
  islemleriGetir() {
    const islemler = localStorage.getItem("islemler");
    if (islemler === null) {
      return [];
    } else {
      return JSON.parse(islemler);
    }
  }

  islemEkle(islem) {
    const mevcutIslemler = this.islemleriGetir();
    mevcutIslemler.push(islem);
    localStorage.setItem("islemler", JSON.stringify(mevcutIslemler));
  }

  islemSil(id) {
    const mevcutIslemler = this.islemleriGetir();
    const yeniListe = mevcutIslemler.filter((islem) => islem.id !== id);
    localStorage.setItem("islemler", JSON.stringify(yeniListe));
  }
}

class Ekran {
  constructor() {
    this.bakiye = document.getElementById("bakiye");
    this.aciklama = document.getElementById("aciklama");
    this.miktar = document.getElementById("miktar");
    this.gelirBtn = document.getElementById("gelirBtn");
    this.giderBtn = document.getElementById("giderBtn");
    this.ekleBtn = document.getElementById("ekleBtn");
    this.islemListesi = document.getElementById("islemListesi");
    this.tur = "gelir";
    this.depo = new Depo();
    this.olaylariBagla();
    this.listeyiGoster();
    this.bakiyeyiGuncelle();
  }

  olaylariBagla() {
    this.gelirBtn.addEventListener("click", () => {
      this.tur = "gelir";
    });

    this.giderBtn.addEventListener("click", () => {
      this.tur = "gider";
    });

    this.ekleBtn.addEventListener("click", this.kaydet.bind(this));
  }

  kaydet(e) {
    e.preventDefault();

    const aciklama = this.aciklama.value;
    let miktar = Number(this.miktar.value);

    if (this.tur === "gider") {
      miktar = -miktar;
    }

    const id = Date.now();
    const yeniIslem = new Islem(id, aciklama, miktar);
    this.depo.islemEkle(yeniIslem);

    this.aciklama.value = "";
    this.miktar.value = "";

    this.listeyiGoster();
    this.bakiyeyiGuncelle();
  }

  listeyiGoster() {
    const islemler = this.depo.islemleriGetir();
    this.islemListesi.innerHTML = "";

    islemler.forEach((islem) => {
      const li = document.createElement("li");
      li.textContent = `${islem.aciklama} - ${islem.miktar} TL `;

      if (islem.miktar > 0) {
        li.style.color = "green";
      } else {
        li.style.color = "red";
      }

      const silButon = document.createElement("button");
      silButon.textContent = "Sil";
      silButon.dataset.id = islem.id;
      silButon.addEventListener("click", () => {
        this.silIslem(islem.id);
      });
      li.appendChild(silButon);

      this.islemListesi.appendChild(li);
    });
  }

  bakiyeyiGuncelle() {
    const islemler = this.depo.islemleriGetir();
    const toplam = islemler.reduce((acc, islem) => acc + islem.miktar, 0);
    this.bakiye.textContent = toplam + " TL";

    if (toplam > 0) {
      this.bakiye.style.color = "green";
    } else {
      this.bakiye.style.color = "red";
    }
  }

  silIslem(id) {
    this.depo.islemSil(id);
    this.listeyiGoster();
    this.bakiyeyiGuncelle();
  }
}

new Ekran();
