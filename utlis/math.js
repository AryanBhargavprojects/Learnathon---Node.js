export function generateRandomPrice() {
    const min = 2000
    const max = 2100
    return Math.floor(Math.random() * (max - min + 1)) + min
}