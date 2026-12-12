const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
// Render gives the port in the PORT environment variable; locally we use 3000
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (request, response) => {

    const jsonFilePath = path.join(__dirname, 'data', 'profile.json');

    fs.readFile(jsonFilePath, (error, dataFromFile) => {
        if (error) {
            console.error('Failed to read from file', error);
            return response.status(500).send('Failed to read from file.');
        }

        const profile = JSON.parse(dataFromFile);
        response.render('index', { profile: profile });
    });

});

app.listen(PORT, () => {
    console.log('Server is running on port: ' + PORT);
});
