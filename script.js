let model;
let stream;
let maxPredictions;

const imageUpload = document.getElementById("imageUpload");
const previewImage = document.getElementById("previewImage");
const detectBtn = document.getElementById("detectBtn");
const statusText = document.getElementById("status");
const resultsDiv = document.getElementById("results");

const openCameraBtn = document.getElementById("openCameraBtn");
const closeCameraBtn = document.getElementById("closeCameraBtn");
const captureBtn = document.getElementById("captureBtn");
const cameraBox = document.getElementById("cameraBox");
const camera = document.getElementById("camera");

/* ✅ IMPORTANT:
   Use BASE URL only (recommended by Teachable Machine)
*/
const URL = "https://teachablemachine.withgoogle.com/models/IwGrLH0l_/";

async function loadModel() {
  try {
    statusText.innerText = "⏳ Loading AI model...";

    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";

    model = await tmImage.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();

    statusText.innerText = "✅ Model Loaded! Upload or capture an image.";
  } catch (error) {
    console.error("Model Load Error:", error);
    statusText.innerText = "❌ Failed to load model. Check console (F12).";
  }
}

loadModel();


// Upload Image
imageUpload.addEventListener("change", (event) => {
  const file = event.target.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = function () {
      previewImage.src = reader.result;
      previewImage.style.display = "block";
      resultsDiv.innerHTML = "";
      statusText.innerText = "📌 Image loaded. Click Detect.";
    };
    reader.readAsDataURL(file);
  }
});


// Open Camera
openCameraBtn.addEventListener("click", async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    camera.srcObject = stream;
    cameraBox.style.display = "block";
    closeCameraBtn.style.display = "inline-block";
    statusText.innerText = "📷 Camera opened. Click Capture.";
  } catch (err) {
    statusText.innerText = "❌ Camera access denied.";
  }
});


// Close Camera
closeCameraBtn.addEventListener("click", () => {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
  }
  cameraBox.style.display = "none";
  closeCameraBtn.style.display = "none";
  statusText.innerText = "📌 Camera closed.";
});


// Capture Image
captureBtn.addEventListener("click", () => {
  const canvas = document.createElement("canvas");
  canvas.width = camera.videoWidth;
  canvas.height = camera.videoHeight;

  const ctx = canvas.getContext("2d");
  ctx.drawImage(camera, 0, 0, canvas.width, canvas.height);

  previewImage.src = canvas.toDataURL("image/png");
  previewImage.style.display = "block";
  resultsDiv.innerHTML = "";

  statusText.innerText = "📸 Image captured. Click Detect.";
});


// Detect
detectBtn.addEventListener("click", async () => {
  if (!previewImage.src) {
    statusText.innerText = "❌ Please upload or capture an image first!";
    return;
  }

  if (!model) {
    statusText.innerText = "❌ Model not loaded yet!";
    return;
  }

  try {
    statusText.innerText = "🔍 Detecting...";
    resultsDiv.innerHTML = "";

    const predictions = await model.predict(previewImage);

    predictions.sort((a, b) => b.probability - a.probability);

    predictions.slice(0, 3).forEach((p) => {
      const div = document.createElement("div");
      div.className = "result-item";

      div.innerHTML = `
        <strong>${p.className}</strong><br>
        Confidence: ${(p.probability * 100).toFixed(2)}%
      `;

      resultsDiv.appendChild(div);
    });

    statusText.innerText = "✅ Detection complete!";
  } catch (error) {
    console.error("Prediction Error:", error);
    statusText.innerText = "❌ Error during detection.";
  }
});
