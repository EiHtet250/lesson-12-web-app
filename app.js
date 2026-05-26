const express = require('express'); 
const path = require('path'); 
const app = express(); 
app.set('view engine', 'ejs'); 
app.set('views', path.join(__dirname, 'views')); 
app.use(express.urlencoded({ extended: true })); 


app.get('/', (req, res) => { 
  res.render('home'); 
});

app.get('/about', (req, res) => { 
  res.render('about'); 
});

app.get('contact', (req, res) => { 
  res.render('contact'); 
});

app.get('/add', (req, res) => { 
  res.render('add-film'); 
});
 
 

const PORT = 3000; 
app.listen(PORT, () => { 
  console.log(`Little Film List running at http://localhost:${PORT}`); 
}); 

 
 