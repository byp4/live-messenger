# RetroMSN — Classic MSN Messenger Experience for Android

> **Nostaljik ruh, modern Android mimarisi.** Klasik MSN Messenger'ın ikonik durum sistemini, kişisel durum mesajlarını, anlık sohbet akışını ve "dürtme (nudge)" hissiyatını Kotlin ve modern Android bileşenleriyle yeniden kurgulayan açık kaynaklı istemci.

> ⚠️ **Yasal Bilgilendirme:** Bu proje bağımsız bir geliştirme ve portfolyo çalışmasıdır; Microsoft Corporation veya resmi MSN markasıyla bağlantılı değildir.

---

## ✨ Neler Sunuyor?

* **Klasik Durum & Kişisel Mesaj Sistemi:** *Çevrimiçi*, *Meşgul*, *Uzakta* ve *Görünmez* durumları; kullanıcı adının altında canlı güncellenen özel durum mesajları.
* **Gerçek Zamanlı Mesajlaşma:** Düşük gecikmeli mesaj iletimi, okundu/iletildi durumları ve karşı taraf yazarken canlı **"yazıyor..."** göstergesi.
* **İkonik MSN Etkileşimleri:** Metin içi klasik ifade dönüşümleri (ör. `:)` / `;)` / `:D`) ve isteğe bağlı **Dürt (Nudge)** ekran sarsıntısı + bildirim deneyimi.
* **Yerel Önbellek & Çevrimdışı Dayanıklılık:** Bağlantı koptuğunda veya uygulama yeniden açıldığında mesaj geçmişinin yerel veritabanında korunması.
* **Uyarlanabilir Tema:** Retro mavi-beyaz esintiler taşıyan modern açık ve koyu tema seçenekleri.

---

## 🏗️ Teknik Mimari ve Teknoloji Yığını

Uygulama; test edilebilirlik, bakım kolaylığı ve reaktif veri akışı ön planda tutularak katmanlı mimariyle geliştirilmektedir:

| Katman | Teknoloji / Yaklaşım | Sorumluluk |
| :--- | :--- | :--- |
| **Dil & Asenkronluk** | **Kotlin**, Coroutines, StateFlow / SharedFlow | Asenkron iş parçacıkları, olay akışları ve durum yönetimi |
| **Arayüz (UI)** | **Jetpack Compose** & Material 3 | Deklaratif ekranlar, kişi listesi, sohbet baloncukları ve animasyonlar |
| **Mimari** | **MVVM + Clean Architecture** | UI katmanını iş mantığından ve veri kaynaklarından ayırma |
| **Gerçek Zamanlı İletişim** | **WebSocket / Realtime Backend** | Anlık mesajlaşma, varlık (presence) ve "yazıyor" sinyalleri |
| **Yerel Depolama** | **Room Database** & DataStore | Sohbet geçmişi, kişi önbelleği ve kullanıcı tercihleri |
| **Bağımlılık Enjeksiyonu** | **Hilt** | Modüler bağımlılık yönetimi ve kolay test edilebilirlik |

---

## 📸 Ekran Görüntüleri

| Giriş & Durum Seçimi | Kişi Listesi | Anlık Sohbet Ekranı |
| :---: | :---: | :---: |
| ![Giriş Ekranı](docs/screenshots/login.png) | ![Kişi Listesi](docs/screenshots/contacts.png) | ![Sohbet Ekranı](docs/screenshots/chat.png) |

---

## 🚀 Projeyi Yerelde Çalıştırma

### Gereksinimler
* **Android Studio** (güncel sürüm)
* **JDK 17+**
* **Android SDK** (API 24+ önerilir)

### Adımlar

1. **Depoyu klonlayın:**
   ```bash
   git clone [https://github.com/KULLANICI_ADI/retromsn-android.git](https://github.com/KULLANICI_ADI/retromsn-android.git)
   cd retromsn-android
