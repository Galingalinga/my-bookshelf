# 📚 Galing's Bookshelf - GitHub 部署指南

## 🚀 快速部署步驟

### 1️⃣ 準備 GitHub Repository

1. 登入 [GitHub](https://github.com)
2. 點擊右上角的 `+` → `New repository`
3. 填寫資訊：
   - **Repository name**: `my-bookshelf` （或你喜歡的名稱）
   - **Description**: `我的數位書櫃 - 管理實體藏書的 Web 應用程式`
   - 選擇 **Public**（如果要用 GitHub Pages 免費版）
   - **不要**勾選 "Add a README file"
4. 點擊 `Create repository`

### 2️⃣ 修改 Vite 設定

打開 `vite.config.js`，確認 `base` 設定正確：

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/my-bookshelf/', // 改成你的 repository 名稱
})
```

⚠️ **重要**：如果你的 repository 名稱不是 `my-bookshelf`，請修改這裡！

### 3️⃣ 初始化 Git 並推送

在專案資料夾中打開終端機（PowerShell），執行以下指令：

```bash
# 初始化 Git
git init

# 添加所有檔案
git add .

# 提交
git commit -m "Initial commit: Digital Bookshelf App"

# 設定遠端倉庫（替換成你的 GitHub 使用者名稱和 repository 名稱）
git remote add origin https://github.com/你的使用者名稱/my-bookshelf.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

### 4️⃣ 設定 GitHub Pages

1. 進入你的 GitHub repository 頁面
2. 點擊 `Settings` 標籤
3. 在左側選單找到 `Pages`
4. 在 **Source** 下拉選單中選擇：
   - Source: `GitHub Actions`
5. 儲存設定

### 5️⃣ 觸發部署

推送程式碼後，GitHub Actions 會自動開始建置和部署：

1. 前往 repository 的 `Actions` 標籤
2. 查看部署進度
3. 等待綠色勾勾 ✅ 出現

### 6️⃣ 訪問你的網站

部署完成後，你的網站會在：

```
https://你的使用者名稱.github.io/my-bookshelf/
```

---

## 🔄 後續更新

每次修改程式碼後，只需要：

```bash
git add .
git commit -m "描述你的修改"
git push
```

GitHub Actions 會自動重新部署！

---

## 🛠️ 常見問題

### Q: 網頁顯示空白或 404？
**A**: 檢查 `vite.config.js` 中的 `base` 設定是否與 repository 名稱一致。

### Q: 圖片或資源載入失敗？
**A**: 確保所有資源路徑都是相對路徑，不要使用絕對路徑。

### Q: 如何使用自訂網域？
**A**: 在 GitHub Pages 設定中添加 Custom domain，並在 DNS 設定 CNAME 記錄。

---

## 📝 檔案說明

- `.github/workflows/deploy.yml` - GitHub Actions 自動部署設定
- `vite.config.js` - Vite 建置設定
- `.gitignore` - Git 忽略檔案清單

---

## ✨ 功能特色

- ❄️ 下雪背景動畫
- 🌓 亮色/深色主題切換
- 📱 完整 RWD 響應式設計
- 🎨 分類顏色標記
- 🐱 貓咪吉祥物隨機推薦
- 🗑️ 書籍刪除功能
- 💾 本地資料持久化

---

**享受你的數位書櫃！** 📚✨
