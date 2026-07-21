# 第一次把 Travel Atlas Globe 公開到 GitHub

## 會放到哪裡？

如果使用目前的 GitHub 帳號 `andytsui330` 與專案名稱 `travel-atlas-globe`，原始碼頁面預計會是：

`https://github.com/andytsui330/travel-atlas-globe`

這是「專案原始碼頁面」，大家會看到 README、程式碼、範例資料、授權與版本紀錄。它不等於可直接玩的網站。

之後若另外開啟 GitHub Pages，才會多一個可用瀏覽器開啟的公開網站，網址通常是：

`https://andytsui330.github.io/travel-atlas-globe/`

第一版建議先只公開原始碼，不急著開 Pages 或做 Release。先確認別人能看懂 README、能成功建置，再逐步增加展示頁與下載版。

## 公開版的 `↗` 箭頭會去哪裡？

- GitHub 原始碼頁面本身不會顯示可互動地球儀，因此也沒有可按的箭頭。
- 使用者下載／clone 並建置後，如果尚未設定 Obsidian，箭頭會在新分頁開啟專案內的 Markdown 遊記。
- 使用者設定自己的 vault 名稱並重新建置後，箭頭才會透過 `obsidian://` 開啟他自己電腦上的 Obsidian；不會跳到 Andy 的 vault。
- 未來若開 GitHub Pages，預設展示版的箭頭會開網站內公開的 Markdown 範例。公開網站無法直接讀取訪客電腦裡未公開的 Obsidian 筆記。

## 「公開」代表什麼？

- 任何人都能看、下載、複製（clone）與 fork 公開內容。
- 即使日後刪除檔案，舊版本仍可能存在於 Git 歷史、別人的 fork 或下載副本。
- MIT 授權允許他人使用、修改與再發布，但必須保留授權聲明。
- GitHub 專案公開後，不應把「之後刪掉」當成隱私補救方式。

## 公開前一定檢查

- 沒有真實旅行清單、私人照片、同行者、花費與相簿連結。
- 沒有私人 Obsidian vault 名稱或電腦絕對路徑。
- 沒有密碼、API key、token、Cookie 或其他登入資料。
- `trips/` 只放虛構範例，產出檔 `globe.html`、`trips.js` 與本機設定仍由 `.gitignore` 排除。
- 第三方程式、國旗、材質的來源與授權已寫在 `THIRD_PARTY_NOTICES.md`。
- 準備上傳的檔案清單與差異已逐一確認，不使用一次全加的方式。

## 第一次公開的安全流程

1. 先讓 Andy 驗收本機畫面與功能。
2. 再跑一次隱私、授權、建置與檔案清單檢查。
3. 說明預計建立的帳號、repo 名稱、公開／私人狀態，取得 Andy 當次明確同意。
4. 才在這個獨立專案資料夾初始化 Git，建立第一個本機版本。
5. 再建立 GitHub 公開 repo，推送前再次確認實際要上傳的檔案。
6. 推送後打開 GitHub 頁面，確認 README、License 與檔案內容正確。
7. 等原始碼版穩定後，再決定是否做 Release 或 GitHub Pages。

目前仍停在第 1 步；尚未初始化 Git、尚未建立 GitHub repo，也沒有任何檔案被上傳。
