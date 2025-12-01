# GoldDigger - Node.js Learning Project

A vanilla Node.js web application built to understand the core concepts of backend development without frameworks.

![alt text](image.png)

## 🎯 Learning Goals
This project was built to master:
- **Raw Node.js HTTP Server**: Creating a server without Express.
- **Static File Serving**: Manually handling file reads and MIME types.
- **API Development**: Building RESTful endpoints (`GET` and `POST`).
- **Streams & Buffers**: Parsing request bodies from raw data streams.
- **File System (fs)**: Logging data persistently to disk.

## 🚀 Features
- **Live Gold Price**: Simulates real-time price updates via a polling API.
- **Investment Portfolio**: Allows users to "buy" gold and calculates holdings.
- **Transaction Logging**: Records every purchase in a `purchase.txt` file.
- **Dynamic Frontend**: Vanilla JavaScript frontend with live updates and modal interactions.

## 🛠️ Tech Stack
- **Runtime**: Node.js
- **Backend**: Native `http`, `fs`, `path` modules (No frameworks!)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript

## 📦 How to Run

1. **Clone the repository**
2. **Start the server**
   ```bash
   npm start
   ```
   *Or manually:* `node server.js`
3. **Open in browser**
   Visit `http://localhost:3000`

## 📂 Project Structure
```
├── public/             # Static assets (HTML, CSS, JS, Images)
├── utils/              # Helper functions (Math, Response formatting)
├── server.js           # Main server logic
├── purchase.txt        # Transaction log (Auto-generated)
└── package.json
```
