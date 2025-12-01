const amountInput = document.getElementById("investment-amount")
const investBtn = document.getElementById("invest-btn")
const outputs = document.querySelector(".outputs")

investBtn.addEventListener("click", (e) => {
    e.preventDefault()
    const amount = amountInput.value
    if (!amount) {
        return
    }
    fetch("/api/purchase", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ amount })
    })
        .then(response => response.json())
        .then(data => {
            outputs.showModal()
            document.getElementById('investment-summary').textContent = data.message
        })
})
outputs.addEventListener("close", () => {
    amountInput.value = ""
})
document.getElementById("Close-btn").addEventListener("click", () => {
    outputs.close()
})
function fetchPrice() {
    const data = fetch("/api/price")
        .then(response => response.json())
        .then(data => {
            const price = data.price
            document.getElementById("price-display").textContent = price
        })
}
fetchPrice()
setInterval(fetchPrice, 2000)