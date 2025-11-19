const jwt = require('jsonwebtoken');
const SECRET = "pR0V1d3R5ecR3tK3yF0rJWT5!gn!ngW!thH4shM4c512b!t5Str0ngK3y"

// middleware pour verifier le token
const auth = (req, res, next) => {
    const header = req.headers.authorization

    if (!header) {
        return res.status(401).json({ message: "Token manquant" })
    }

    const token = header.split(" ")[1]

    try {
        const decoded = jwt.verify(token, SECRET)
        req.user = decoded
        next()
    } catch {
        return res.status(401).json({ message: "Token invalide" })
    }
}

module.exports = auth