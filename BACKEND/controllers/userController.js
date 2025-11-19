const supabase = require("../config/supabase");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const SECRET = "pR0V1d3R5ecR3tK3yF0rJWT5!gn!ngW!thH4shM4c512b!t5Str0ngK3y"

// inscription
async function createUser(req, res) {
    try {
        const { email, password, pseudo, confirmPassword } = req.body

        if (!email || !password || !pseudo || !confirmPassword) {
            return res.status(400).json({ message: "tous les champs sont requis" })
        }
        if(pseudo.length < 4) {
            return res.status(400).json({ message: "Le pseudo doit avoir au moins 4 caractères" })
        }
        if(password.length < 8) {
            return res.status(400).json({ message: "Le mot de passe doit avoir au moins 8 caractères" })
        }
        if(password !== confirmPassword) {
            return res.status(400).json({ message: "Les mots de passe ne correspondent pas" })
        }

        // Vérifier si l'utilisateur existe déjà
        const { data: existing } = await supabase
            .from("Users")
            .select("id")
            .eq("email", email)
            .single()

        if (existing) {
            return res.status(400).json({ message: "Email déjà utilisé" })
        }

        // Hash du mot de passe
        const hashedPassword = await bcrypt.hash(password, 10)

        // Insertion dans Supabase
        const { data, error } = await supabase
            .from("Users")
            .insert([
            { 
                email: email, 
                password: hashedPassword, 
                pseudo: pseudo 
            }
            ])
            .select()
            .single()

        if (error) return res.status(400).json({ message: error.message })

        // Création du token JWT
        const token = jwt.sign({ id: data.id, email: data.email, pseudo: data.pseudo },SECRET,{ expiresIn: "7d" })

        res.status(201).json({ message: "Utilisateur créé", token: token, user: data })

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// connexion
async function Login(req, res) {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ message: "Email et mot de passe requis" })
        }

        // Vérifier si l'utilisateur existe
        const { data: user, error } = await supabase
            .from("Users")
            .select("*")
            .eq("email", email)
            .single()

        if (error || !user) {
            return res.status(400).json({ message: "Email incorrect" })
        }

        // Vérification du mot de passe
        const valid = await bcrypt.compare(password, user.password)

        if (!valid) {
            return res.status(400).json({ message: "Mot de passe incorrect" })
        }

        // Création du token JWT
        const token = jwt.sign({ id: user.id, email: user.email, pseudo: user.pseudo },SECRET,{ expiresIn: "7d" })

        res.json({
            message: "Connexion réussie",
            token,
            user: {
                id: user.id,
                email: user.email,
                username: user.pseudo
            }
        })

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}


// retourne l'utilisateur connecté
async function getUser(req, res) {
    try {
        const user = req.user
        res.json(user)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

module.exports = {
    createUser,
    Login,
    getUser
}