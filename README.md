# 文雅嗆聲翻譯機
中翻中網站：把氣話換成不帶髒字的說法。
技術：Node.js、Express、NeDB、Vue 3、GSAP ScrollTrigger、RWD。

## 本機執行
`npm install` 後 `npm start`，開 http://localhost:3000

## Render 部署
New → Web Service → 連結本 repo；Build：`npm install`；Start：`npm start`。
選填環境變數 `ANTHROPIC_API_KEY`（會產生 API 費用；不填則只顯示內建固定句子）。金鑰請勿放進 GitHub。

注意：Render 免費方案的磁碟不保留檔案，重新部署或休眠後投稿會消失；要長期保存請改用 MongoDB Atlas。
