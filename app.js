const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3002;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

// GET /login → formulaire
app.get('/login', (req, res) => {
    res.render('login');
});

// POST /login → traitement du formulaire
app.post('/login', (req, res) => {
    try {
        const { login, password } = req.body;
        // Pour la démo, juste afficher les infos saisies
        res.render('result', { login, password });
    } catch (error) {
        res.render('login');
    }
    
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
