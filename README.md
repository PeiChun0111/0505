# 垃圾分類手機Web App

這是一個使用前端網頁技術開發的垃圾分類手機應用程式，利用TensorFlow.js進行圖像辨識。

## 功能

- 手機攝影機拍攝照片
- 即時辨識垃圾類別（鞋子或塑膠）
- 響應式設計，適合手機使用

## 使用方法

1. 在支援HTTPS或localhost的環境中開啟 `index.html`
2. 點擊「開啟攝影機」允許訪問攝影機
3. 對準垃圾物品，點擊「拍攝照片」
4. 點擊「辨識」進行分類
5. 查看辨識結果和信心度

## 技術棧

- HTML5
- CSS3 (Bootstrap)
- JavaScript
- TensorFlow.js

## 模型

模型使用Teachable Machine訓練，目前支援兩類：
- shoes (鞋子)
- plastic (塑膠)

模型文件位於 `models/` 資料夾中。

## 注意事項

- 需要支援WebRTC的瀏覽器
- 建議在手機上使用，facingMode設定為後置攝影機
- 模型載入可能需要一些時間