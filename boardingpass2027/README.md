# 2027 輕盈登機證

跨年互動小遊戲。純靜態網頁，沒有後端，玩家寫下的文字只留在自己的瀏覽器裡，不會上傳。

## 常改的地方

| 想改什麼 | 檔案 |
| --- | --- |
| 14 張機長廣播、機長名字 | `js/broadcasts.js` |
| 四種天氣的特質、指引 | `js/content.js` |
| 每個畫面的旁白、按鈕文字 | `index.html` |
| 顏色、字級、版面 | `css/style.css` |
| 登機證圖片的排版 | `js/pass.js` |

## 在自己電腦上看

直接點開 `index.html` 會無法產生登機證圖片（瀏覽器限制），請在這個資料夾執行 `python3 -m http.server`，再打開 http://localhost:8000 。

## 插圖與字型

- 插圖由 `tools/` 裡的程式畫出，角色與場景皆為原創。修改 `tools/scenes.js` 後執行 `node tools/bake.js` 重新輸出（需要 playwright）；也可以直接用同名的圖換掉 `assets/` 裡的檔案。
- 白光的標誌和「白光 White Light」字形取自 LOGO 原檔的向量路徑（`tools/logo-paths.js`），不重畫、不變形。店內場景（`tools/shop.js`）參考店內照片手繪，照片本身不放在這裡。
- 手寫字改作自「辰宇落雁體」，內文字改作自「芫荽 Iansui」，皆為 SIL OFL 1.1 授權，見 `fonts/LICENSE.txt`。字型已切成小塊，只會下載用得到的字。改文案不需要重新產生字型。
