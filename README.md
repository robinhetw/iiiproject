# 湯湯水水設計工作所

[English](#english)

> 湯湯水水，做水水的設計。

網站：https://robinhetw.github.io/iiiproject/

湯湯水水設計工作所的作品集網站，收錄影展、品牌與公共議題的視覺設計。「水」在台語裡是漂亮，所以整個網站都泡在湯裡。

![首頁](docs/04-visual-bold/png/desktop-1-hero.jpg)

## 網站特色
- **一碗可以攪動的湯**：首屏的水面會跟著滑鼠或手指流動，滴一滴水就換一件作品。
- **從水裡浮出來的字**：標語隨捲動一個字一個字浮出，水面倒影透出作品。
- **湯頭配方**：全部作品頁用一碗湯分類，挑一樣料就看那一類作品。
- **作品內頁**：每件作品有自己的顏色，主視覺會泛起漣漪。
- 系統設定「減少動態」時，會改成靜態畫面。

## 在電腦上預覽
需要 [Node.js](https://nodejs.org/) 20.11 以上，以及 Chrome 或 Edge，不用安裝其他套件。

- Windows：雙擊 `site/preview.cmd`
- 其他系統：

```sh
node site/build.mjs
node site/serve.mjs
```

然後打開 http://localhost:4321 。

## 修改內容

| 想改什麼 | 改哪裡 |
|---|---|
| 作品文字、年份、圖片 | `site/content/works/作品名/index.md` |
| 聯絡方式、社群、標語、熟客 | `site/content/site.json` |
| 版型 | `site/templates.mjs` |
| 樣式與特效 | `site/src/` |

新增作品只要加一個資料夾，列表、內頁和連結會自動產生。詳細寫法見 [site/README.md](site/README.md)。

## 上線
使用 GitHub Pages。第一次要到儲存庫的 Settings → Pages，把 Source 設為 **GitHub Actions**；之後只要推到 `master`，網站就會自動更新。

## 資料夾

| 位置 | 內容 |
|---|---|
| `site/` | 目前的網站 |
| `docs/01-architecture` ～ `docs/07-concept-inner` | 改版過程：架構圖、線框圖、視覺稿、互動原型、概念圖 |
| `docs/04-visual-bold/ideas/` | 保留給未來的點子「來喝碗湯」 |
| 根目錄的 `index.html`、`graphic*.html`、`css/`、`JS/`、`images/` | 改版前的舊網站，留作紀錄 |

## 待補資料
- [ ] Email、電話、社群連結（沒有 Email 時，「洽談合作」按鈕無法使用）
- [ ] 作品說明：王道彩虹聯名卡、飛魚愛南澳、帶我回家吧、再見瓦城
- [ ] 《帶我回家吧》的年份

## 版權
作品、圖片與文字的權利屬於湯湯水水設計工作所及各作品的權利人，未經同意請勿使用。

---

## English

This is the portfolio site of Town Tongue Design (湯湯水水設計工作所), a studio that designs for film festivals, brands and social causes. I built the site, and the studio provided the content.

**See it: <https://robinhetw.github.io/iiiproject/>** (in Chinese)

The studio's name plays on soup and water. In Taiwanese, the word for "water" also means "pretty", so the whole site is set in a bowl of soup.

### Things to try

- **Stir the soup**: the water on the homepage follows your mouse or finger. Let a drop fall and it shows another work.
- **Scroll down**: the tagline floats up one character at a time, with the works showing through the reflection.
- **Pick an ingredient**: the page with all the works sorts them as ingredients in a bowl. Choose one to see that kind of work.
- **Open a work**: each has its own color, and its main image ripples.

If your system is set to reduce motion, you get a still version.

### Run it locally

You need [Node.js](https://nodejs.org/) 20.11 or later, and Chrome or Edge. There are no packages to install.

```sh
node site/build.mjs
node site/serve.mjs
```

Then open http://localhost:4321. On Windows you can double-click `site/preview.cmd` instead.

### Where things are

| Path | What it is |
|---|---|
| `site/content/works/` | One folder per work, with its text and images |
| `site/content/site.json` | Contact details, tagline and client list |
| `site/templates.mjs`, `site/src/` | Page templates, styles and effects |
| `docs/` | Sitemap, wireframes, visual drafts and prototypes from the redesign |
| `index.html`, `graphic*.html`, `css/`, `JS/`, `images/` in the root | The old site, kept as a record |

### Copyright

The works, images and text belong to Town Tongue Design and the respective rights holders. Please don't use them without permission.
