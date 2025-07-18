require('dotenv').config()

const PORT = process.env.PORT
const MONGO_URI = process.env.MONGO_URL_BLOGS

module.exports = {
    PORT,
    MONGO_URI
}