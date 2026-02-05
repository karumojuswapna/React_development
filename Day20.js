const fs= require('fs');

const path= require('path');

const express= require("express");


const app= express();

app.set('views', path.join(__dirname, 'views'));
// app.set('views', path.join(__dirname, 'src', 'views'));

app.set('view engine', 'ejs');


app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({extended: false}))

app.get('/', (req, res) =>{
    res.render('index')
})

app.get('/res', (req,res) =>{
    // const pathfile= path.join(__dirname, 'views', 'restaurants.html');
    // res.sendFile(pathfile);
    const filepath= path.join(__dirname, 'data', 'restaurants.json');
    const data= fs.readFileSync(filepath);

    const stored= JSON.parse(data);
    res.render('restaurants', {numberOfRestaurants : stored.length });
})

app.get('/recommend', (req,res) =>{
    // const pathfile= path.join(__dirname, 'views', 'recommend.html');
    // res.sendFile(pathfile);
     res.render('recommend')
})

app.post('/recommend', (req, res) =>{
    const restaurants= req.body;

    const filepath= path.join(__dirname, 'data', 'restaurants.json');
    const data= fs.readFileSync(filepath);

    const stored= JSON.parse(data);

    stored.push(restaurants);

    fs.writeFileSync(filepath, JSON.stringify(stored, null, 2));

    res.redirect('/confirm')
});

app.get('/confirm', (req,res) =>{
    // const pathfile= path.join(__dirname, 'views', 'confirm.html');
    // res.sendFile(pathfile);
     res.render('confirm')
})

app.get('/about', (req,res) =>{
    // const pathfile= path.join(__dirname, 'views', 'about.html');
    // res.sendFile(pathfile);
     res.render('about')
})

app.get('/index', (req,res) =>{
    const pathfile= path.join(__dirname, 'views', 'index.html');
    res.sendFile(pathfile);
})

app.listen(3000, () =>{
    console.log("server is running at http://localhost:3000");
})