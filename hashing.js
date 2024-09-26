const express = require('express');
const path = require('path');

PORT=8080;

app = express();
app.use(express.static(path.join(__dirname, 'static')));
app.use(express.urlencoded({extended: false}));

app.set('view engine', 'ejs');

app.get('/hashword', (req,res) => {
	res.render('passwordForm');
});

app.post('/hashword', async (req,res) => {
	res.render('passwordResult', {
		password: req.body.password,
	});
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
