# MATRIX

MITRE ATT&CK Enterprise matrisini tarayıcıda gezmek ve teknikleri işaretleyerek öğrenmek için küçük bir arayüz.

Örnek veri `src/data/attack-data.json` içindedir. Güncel Enterprise setini çekmek için:

```bash
npm install
npm run sync
npm run dev
```

`npm run sync`, [attack-stix-data](https://github.com/mitre-attack/attack-stix-data) deposundaki Enterprise paketini indirir ve JSON dosyasını yeniden yazar. Öğrenme işaretleri tarayıcının `localStorage` alanında durur.

## Komutlar

- `npm run dev` — geliştirme sunucusu
- `npm run build` — tip kontrolü ve üretim derlemesi
- `npm run sync` — ATT&CK verisini güncelle
