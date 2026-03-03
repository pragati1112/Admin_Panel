const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.render('dashboard', { title: 'Dashboard' });
});

app.get('/profile', (req, res) => {
    const user = {
        name: 'Pragati Ahir',
        role: 'Administrator',
        email: 'pragati@example.com',
        bio: 'Passionate developer building amazing things.'
    };
    res.render('profile', { title: 'User Profile', user });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
