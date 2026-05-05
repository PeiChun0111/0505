let model;
let video = document.getElementById('video');
let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');
let stream;

const labels = ['shoes', 'plastic'];

async function loadModel() {
    try {
        model = await tf.loadLayersModel('./models/model.json');
        console.log('模型載入成功');
    } catch (error) {
        console.error('模型載入失敗:', error);
        alert('模型載入失敗，請檢查模型文件');
    }
}

document.getElementById('startCamera').addEventListener('click', async () => {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        video.srcObject = stream;
        document.getElementById('startCamera').disabled = true;
        document.getElementById('capture').disabled = false;
    } catch (error) {
        console.error('無法訪問攝影機:', error);
        alert('無法訪問攝影機');
    }
});

document.getElementById('capture').addEventListener('click', () => {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);
    document.getElementById('classify').disabled = false;
    document.getElementById('result').style.display = 'none';
});

document.getElementById('classify').addEventListener('click', async () => {
    if (!model) {
        alert('模型尚未載入');
        return;
    }

    // 預處理圖像
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let tensor = tf.browser.fromPixels(imageData).resizeBilinear([224, 224]).toFloat();
    tensor = tensor.div(tf.scalar(255.0)); // 正規化到 [0,1]
    tensor = tensor.expandDims(0); // 添加批次維度

    // 預測
    const predictions = await model.predict(tensor).data();
    const maxIndex = predictions.indexOf(Math.max(...predictions));
    const result = labels[maxIndex];
    const confidence = (predictions[maxIndex] * 100).toFixed(2);

    // 顯示結果
    document.getElementById('result').innerHTML = `辨識結果: ${result}<br>信心度: ${confidence}%`;
    document.getElementById('result').style.display = 'block';
});

// 載入模型
loadModel();