# Alto 32 · Mavi saat

![Los Angeles silüeti önünde Alto 32](cover.jpg)

Alto 32, Los Angeles’tan esinlenen kurgusal bir gökdelenin temelden çatı katına uzanan etkileşimli mimari turu. Kamera, yapının çevresinde tam bir tur atarken katlar ve cephe yükselir. Dairenin içinde salon, mutfak, yemek alanı, yatak odası ve banyodan geçer.

## Sahne

[3B sahne kaynakları](scene/index.html) geometriyi, aydınlatmayı ve kamera rotasını içerir. Bu sahne Three.js ve WebGL kullanır. Kamera konumu ve yönü aynı zaman çizelgesine bağlıdır. Yumuşatılmış eğriler, özellikle kapılardan geçerken ani dönüşleri sınırlar.

Sahneyi yerel olarak incelemek için depo kökünde aşağıdaki komutu çalıştırın.

```sh
python -m http.server 8080 --bind 127.0.0.1
```

[İnceleyiciyi açın](http://127.0.0.1:8080/scene/) ve alt çubuğu sürükleyin. Tüm dokular ve modeller yerel dosyalardan yüklenir. İnceleyici yüksek GPU belleği kullanabilir.

## Kaynaklar

- [Three.js lisansı](scene/THREE-LICENSE.txt)
- [Mobilya, malzeme ve görsel kaynakları](scene/ASSETS.md)

Bu çalışma, gerçek bir yapıya ait satış ilanı veya uygulama projesi niteliği taşımaz.

