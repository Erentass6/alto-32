# Alto 32 · Mavi saat

[**Etkileşimli turu aç**](https://erentass6.github.io/alto-32/) · [Daireden başla](https://erentass6.github.io/alto-32/#daire) · [Banyoyu gör](https://erentass6.github.io/alto-32/#banyo)

![Los Angeles silüeti önünde Alto 32](cover.jpg)

Alto 32, Los Angeles’tan esinlenen kurgusal bir gökdelenin temelden çatı katına uzanan etkileşimli mimari turu. Kamera, yapının çevresinde tam bir tur atarken katlar ve cephe yükselir. Dairenin içinde salon, mutfak, yemek alanı, yatak odası ve banyodan geçer.

## Gezinme

Fare tekerleği veya dokunmatik ekranla ileri ve geri gidin. **Oynat** düğmesi 70 saniyelik turun tamamını başlatır. Ekrana basılı tutarak da ilerleyebilirsiniz. Sağ ve sol yön tuşları bölümler arasında geçiş yapar. Büyüteç bir kareyi durdurur. Ayrıntıları görmek için görüntüyü sürükleyin.

| Salon | Mutfak |
| --- | --- |
| ![Oturma alanı](stills/Salon.jpg) | ![Mermer ada](stills/Mutfak.jpg) |
| Yatak odası | Banyo |
| ![Mavi yatak başlığı](stills/Yatak-Odasi.jpg) | ![Çift lavabo ve ayna](stills/Banyo.jpg) |

## Video ve web oynatıcısı

Three.js sahnesinden 3840 × 2160 çözünürlükte 4.200 kare üretildi. Web oynatıcısı saniyede 60 karelik videoyu sayfadaki kaydırma konumuna bağlar. Telefonda 720p, masaüstünde 1080p ile açılır. Uyumlu cihazlarda kalite düğmesiyle 4K HLS yayınına geçilebilir. 4K oynatma hızı bağlantıya ve cihazın video çözme kapasitesine bağlıdır.

Web arayüzü `index.html`, `tour.js` ve `style.css` dosyalarından oluşur. Video dosyalarını, `uhd` klasörünü ve oynatıcı kitaplığını aynı dizin yapısında tutun. Sunucu, MP4 dosyalarında HTTP aralık isteklerini desteklemelidir.

## Sahne

[3B sahne kaynakları](scene/index.html) geometriyi, aydınlatmayı ve kamera rotasını içerir. Bu sahne Three.js ve WebGL kullanır. Kamera konumu ve yönü aynı zaman çizelgesine bağlıdır. Yumuşatılmış eğriler, özellikle kapılardan geçerken ani dönüşleri sınırlar.

3B sahneyi yerel olarak incelemek için depo kökünde aşağıdaki komutu çalıştırın.

```sh
python -m http.server 8080 --bind 127.0.0.1
```

[İnceleyiciyi açın](http://127.0.0.1:8080/scene/) ve alt çubuğu sürükleyin. Tüm dokular ve modeller yerel dosyalardan yüklenir. İnceleyici yüksek GPU belleği kullanabilir.

## Kaynaklar

- [HLS.js lisansı](HLS-LICENSE.txt)
- [Three.js lisansı](scene/THREE-LICENSE.txt)
- [Mobilya, malzeme ve görsel kaynakları](scene/ASSETS.md)

Bu çalışma, gerçek bir yapıya ait satış ilanı veya uygulama projesi niteliği taşımaz.

