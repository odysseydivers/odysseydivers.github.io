# 小琉球丨奧之海潛水 Odyssey Divers 網站

- 網址：https://odysseydivers.github.io/
- Repo：odysseydivers/odysseydivers.github.io（main 分支根目錄由 GitHub Pages 發布，有 `.nojekyll`）
- 純 HTML／CSS，沒有建置步驟。改完 push 到 main，大約 1 分鐘上線。
- 2026-12-06 從舊 Wix 網站（maxwang68.wixsite.com/odysseydivers）搬過來，之後逐頁改版。

## 頁面

| 檔案 | 內容 |
| --- | --- |
| index.html | 首頁：關於奧之海、教練介紹、課程卡、套裝行程、進修路線 |
| about-odyssey.html | About Odyssey（英文）＋教練卡 |
| courses/try-scuba.html | 體驗潛水（方案、套裝行程、FAQ） |
| courses/open-water.html | 開放水域潛水員 OW（含 3 天 2 夜／4 天 3 夜住宿交通套裝） |
| courses/advanced-open-water.html | 進階開放水域潛水員 AOW（含 3 天 2 夜套裝） |
| courses/enriched-air.html | 高氧潛水員 |
| courses/fun-dive.html | Fun Diving（岸潛／船潛價格、複習課、裝備租借、套裝行程） |
| courses/tech-diving.html | 技術潛水 TDI（六堂課：DPV、入門、側掛、進階高氧、減壓、CCR；先修條件已依 TDI 準則 0126 版填入，時間費用暫寫 LINE 洽詢） |
| en/*.html | 英文版：Try Scuba、OW、AOW、Enriched Air、Fun Diving、Technical Diving (TDI)（en/tech-diving.html，時間費用同中文版寫 Ask on LINE） |
| gallery.html | 相簿（js/lightbox.js 放大） |
| transport.html | 交通資訊（怎麼到東港碼頭、計程車） |
| booking.html | 代訂項目：船班與票價、機車、島上活動、BBQ、住客體驗潛水優惠（選單「交通與代訂」） |
| stay.html | 住宿須知（2026-12 新版，Wi-Fi 密碼刻意不放） |
| contact.html | 聯絡／報名表單（FormSubmit 寄到店家信箱，可上傳健康聲明書） |
| thanks.html | 表單送出後的感謝頁 |
| blog/ | 部落格 4 篇 |
| files/ | 健康聲明書 PDF（中文 health-declaration-zh、英文 health-declaration-en） |

- 樣式：`css/style.css`（後段是改版新增的元件：mobile-cta、course-summary、pathway、fee-box、plan-cards、pkg-cards、faq、coach-card……）
- 圖片：`images/`（大圖最長邊 1600px；dm-*.jpg 是價目 DM，coach-*.jpg 是教練照，tech-*.jpg 是技術潛水照）

## 共用元件（新增頁面時照抄）

- 每頁 `</body>` 前有手機底部 LINE／電話列 `.mobile-cta`
- 課程頁：h1 下方 `.course-summary` 摘要條，內文後 `section.pathway` 進修路線（目前那一步加 `current`）
- 導覽列在每一頁都寫死，新增頁面要每頁都加連結

## 店裡確認過的規則（不要改回去）

- 課程名稱統一寫 **Fun Diving**，不再寫「放呆潛水」。
- 夜潛每支加 NT$300。
- OW 課程 NT$13,900、套裝另外加購；單人報名機車價差每天（24 小時）NT$200，3 天 2 夜算 2 天。
- 未滿 18 歲報名需監護人簽名同意。
- 水下攝影＝拍照＋錄影都有。
- 不寫「外潛」。Wi-Fi 密碼、個人資料不放網站。
- 技術潛水先修條件：技潛入門／DPV／側掛一律寫「開放水域＋25 次潛水、年滿 18 歲」（DPV、側掛不寫家長同意）。來源與整理見 `奧之海網站盤點\TDI先修條件整理.md`。

## 本機預覽

預覽伺服器腳本在 `claude用資料\.claude\serve.mjs`（`launch.json` 的 odysseydivers-site，port 8080）。改完先看電腦版和手機版，再 commit、push；push 後用 `gh api repos/odysseydivers/odysseydivers.github.io/pages/builds/latest` 確認部署，再逐檔和正式網站比對。

## 待辦

需要店家提供資料的項目（資料表在本機 `claude用資料\奧之海網站盤點\`）：

- 技術潛水：每堂課的時間、費用、裝備租借 → `技術潛水資料表.md`（先修條件已完成）；資料齊了中英文頁一起補
- 第二位教練介紹卡 → `新教練介紹問卷.md`
- 每日行程、信任感（數字、Google 商家、學員回饋）、FAQ 補充 → `第二批資料表.md`
- 網址：目前用免費的 odysseydivers.github.io。若之後買 `odysseydivers.tw`（約 NT$800／年，odysseydivers.com 已被他人註冊），再綁 GitHub Pages 並開 https。

不用等資料、想做時可以做：

- 英文版 OW／AOW 的住宿交通套裝（2026-12 使用者說先不用）
- 聯絡表單從沒實際送出測試過新的代訂欄位，建議用手機填一筆確認收信

2026-12-18 已完成：技術潛水英文版、全站頁尾聯絡順序改為 LINE、IG、FB、技術潛水「適合誰」DPV 移到第一項（中英文）。住宿須知最後一段「設施與其他」確認保留。

2026-12-19 店家已確認推測內容：AOW 維持 3 天 2 夜、高氧首頁卡片維持「半天起」、技術潛水六堂課的學習重點都正確；首頁 Fun Diving 卡片照片換成潛水員＋黃色魚群那張（cb8c6bd0）。技術潛水時間、費用維持「LINE 洽詢」，裝備都含在課程費用內（DPV 含課程期間 SeaCraft DPV 的使用）。
