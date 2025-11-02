const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Routen
app.get('/', (req, res) => {
    res.send(`
        <h1>Lateinlernapp</h1>
        <p>Willkommen bei der Lateinlernapp!</p>
        <ul>
            <li><a href="/vokabeln">Vokabeltraining</a></li>
            <li><a href="/grammatik">Grammatikübungen</a></li>
        </ul>
    `);
});

app.get('/vokabeln', (req, res) => {
    res.send('<h1>Vokabeltraining</h1><p>Hier kannst du lateinische Vokabeln lernen.</p>');
});

app.get('/grammatik', (req, res) => {
    res.send('<h1>Grammatikübungen</h1><p>Hier kannst du lateinische Grammatik üben.</p>');
});

app.listen(port, () => {
    console.log(`Lateinlernapp läuft auf http://localhost:${port}`);
});