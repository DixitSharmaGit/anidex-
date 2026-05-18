# 🌿 AniDex - AI Animal Detector

A web-based AI-powered animal detection app built using **Google Teachable Machine** and **TensorFlow.js**. Upload an image or use your camera to detect animals in real time — no backend required!

---

## 🚀 Live Demo

> Deploy on GitHub Pages and add your live link here:
> `https://DixitSharmaGit.github.io/anidex/`

---

## 📸 Screenshots

> *(Add screenshots of your app here after deploying)*

---

## ✨ Features

- 🤖 AI-powered animal detection using a custom Teachable Machine model
- 📂 Upload any image from your device
- 📷 Live camera capture and detection
- 📊 Shows top 3 predictions with confidence percentages
- 🌙 Sleek dark-themed glassmorphism UI
- 📱 Fully responsive — works on mobile and desktop

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling (glassmorphism, responsive) |
| JavaScript (ES6+) | Logic & interactivity |
| TensorFlow.js | AI model inference in the browser |
| Google Teachable Machine | Custom trained animal detection model |
| Google Fonts (Poppins) | Typography |

---

## 📁 Project Structure

```
anidex/
├── index.html      # Main HTML page
├── style.css       # Stylesheet (dark theme, responsive)
├── script.js       # App logic (model loading, camera, detection)
└── README.md       # Project documentation
```

---

## ⚙️ How It Works

1. The app loads a custom-trained **Teachable Machine** image classification model hosted at:
   `https://teachablemachine.withgoogle.com/models/IwGrLH0l_/`

2. The user either **uploads an image** or **captures one via camera**.

3. The model runs inference directly in the browser using **TensorFlow.js** — no server needed.

4. The top 3 predicted animal classes are displayed with their confidence scores.

---

## 🧑‍💻 Getting Started (Run Locally)

### Option 1 — Just open in browser
1. Download or clone this repository
2. Open `index.html` directly in your browser

> ⚠️ Some browsers block camera/model access when opening HTML files directly. Use Option 2 for best results.

### Option 2 — Use VS Code Live Server (Recommended)
1. Install [VS Code](https://code.visualstudio.com/)
2. Install the **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**

### Option 3 — Use a simple local server
```bash
# If you have Python installed:
python -m http.server 8000

# Then open in browser:
http://localhost:8000
```

---

## 🌐 Deploy on GitHub Pages (Free Hosting)

1. Push this project to a GitHub repository
2. Go to your repo → **Settings** → **Pages**
3. Under **Source**, select `main` branch and `/ (root)`
4. Click **Save** — your site will be live in a minute!

---

## 🧠 About the AI Model

The model was trained using [Google Teachable Machine](https://teachablemachine.withgoogle.com/) — a no-code AI training tool. It classifies images into animal categories based on visual patterns learned during training.

To use your **own custom model**, replace the model URL in `script.js`:

```javascript
const URL = "https://teachablemachine.withgoogle.com/models/YOUR_MODEL_ID/";
```

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Open an issue for bugs or feature requests
- Fork the repo and submit a pull request

---

## 📄 License

This project is open source under the [MIT License](LICENSE).

---

## 👤 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)

---

> Made with ❤️ using Google Teachable Machine & TensorFlow.js
