const express = require('express');
const path = require('path');

PORT=8080;

app = express();
app.use(express.static(path.join(__dirname, 'static')));
app.use(express.urlencoded({extended: false}));

app.set('view engine', 'ejs');

app.get('/name', (req,res) => {
	res.render('nameForm');
});

app.post('/namePost', (req,res) => {
	// get name from POST body (enabled by use of express.urlencoded middleware)
	res.render('nameConfirm', {
		nameFromBody: req.body.myName
	});
});

app.get('/nameContinue', (req,res) => {
	res.render('nameContinue', {
		nameFromBody: req.body.myName
	});
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
