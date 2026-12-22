# CHIENNI — Design & Stories

林怡茜（LIN YI CHIEN／임이천）的靜態作品集網站。首頁以使用者原本提供的 18 頁 PDF 製作；專案詳細頁依 2026-12-23 提供的 12 頁新版 PDF 重新拆圖編排。保留亮藍色視覺方向，以韓文為主要內容語言。

## 網站內容

- 四組可分類、可展開的專案為 Helpbuykr、주한대만유학생회、CHIENNI HAM、看見家鄉。HAPPY BIRTHDAY TO ME 收錄於 CHIENNI HAM 第 03 節。
- 專案介紹、實際角色與交付內容、圖片原尺寸檢視。
- 首頁主視覺下方的 About：新版自介、照片、聯絡資訊、技能、學歷與經歷；Instagram 聯絡連結、原 PDF 下載。
- 響應式版面、鍵盤可操作的導覽與原生 dialog、減少動態偏好。

原版 PDF 第 3–7 頁是空白頁；目錄中的影片沒有相應影片素材，因此沒有為它們補造案例。新版 PDF 保留相同五個專案，沒有新增醫美或影片作品。個展日期是 2025.02.14–2025.02.16，營隊以 2023 標示。其餘專案未推測任職日期、成果數字或工作年資。About 內容依使用者 2026-12-20 提供的新自介截圖更新，包含本人提供的照片、Email、電話、生日、學經歷與軟體技能；各任職日期依截圖保留。Skills 清單依後續指示調整為 Illustrator、Photoshop、MiriCanvas、Procreate、CapCut、Figma、After Effects、Premiere Pro，並移除程度評分。依後續要求，設計使用全站一致的暖白、亮藍、粗體標題與相框元素；截圖僅作為內容來源。

## 檔案

所有可部署內容都在 `dist/`。`index.html` 是頁面結構與首頁文案，`styles.css` 是視覺樣式，`projects.js` 是專案內容與各段版型資料，`app.js` 是分類、選單與專案視窗互動，`assets/` 是作品圖片、字體與原 PDF。`assets/projects/` 存放新版 PDF 中獨立取出的 24 張原始作品素材。

不需要套件安裝、資料庫或建置步驟。將 `dist/` 作為靜態網站根目錄即可。所有資產路徑採相對路徑，可部署在 GitHub Pages 專案子路徑。

## 本機預覽

在專案根目錄執行 `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist`，再開啟 http://127.0.0.1:8000/ 。

此版本保留原網站的完整 `dist/`，未加入自動部署流程或 Sites 專案設定。
