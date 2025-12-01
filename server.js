import http from "http"
import fs from "fs"
import path from "path"
import { sendResponse } from "./utlis/sendResponse.js"
import { generateRandomPrice } from "./utlis/math.js"
import { json } from "stream/consumers"

const PORT = 3000

const server = http.createServer((req, res) => {
    if (req.url === '/api/price' && req.method === 'GET') {
        const price = generateRandomPrice()
        sendResponse(res, 200, 'application/json', JSON.stringify({ price }))
        return
    } else if (req.url === '/api/purchase' && req.method === 'POST') {
        let body = ''
        req.on('data', chunk => {
            body += chunk.toString()
        })
        req.on('end', () => {
            const data = JSON.parse(body)
            const price = generateRandomPrice()
            const goldSold = (data.amount / price).toFixed(2)
            const date = new Date().toISOString()
            const log = `${date} | Amount: £${data.amount} | Price per oz: £${price.toFixed(2)} | Gold sold: ${goldSold} oz\n`
            fs.appendFile('purchase.txt', log, (err) => {
                if (err) {
                    console.log(err)
                } else {
                    sendResponse(res, 200, 'application/json', JSON.stringify({ message: 'Purchase successful' }))
                }
            })

        })
        return
    }
    const filePath = req.url === '/' ? 'public/index.html' : 'public' + req.url;
    const extname = path.extname(filePath)
    let contentType = 'text/html'
    switch (extname) {
        case '.js':
            contentType = 'text/javascript'
            break;
        case '.css':
            contentType = 'text/css'
            break;
        case '.json':
            contentType = 'application/json'
            break;
        case '.png':
            contentType = 'image/png'
            break;
        case '.jpg':
            contentType = 'image/jpg'
            break;
    }
    fs.readFile(filePath, (err, content) => {
        if (err) {
            sendResponse(res, 404, "text/plain", "File not found")
        } else {
            sendResponse(res, 200, contentType, content)
        }
    })
})

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`)
})