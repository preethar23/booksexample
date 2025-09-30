const express = require('express')
const bodyparser = require('body-parser')
const path = require('path')

const app = express()
const port = 5000;

const rootDir = require('./util/path')

const bookRoute = require('./routes/books');
const userRoute = require('./routes/users');

app.use(bodyparser.urlencoded({extended : false}));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/books', bookRoute);
app.use('/users', userRoute);


app.get('/' , (req,res,next)=>
{
  res.sendFile(path.join(rootDir, 'views', 'home.html'));
});

app.use((req,res,next) =>
{
    res.sendFile(path.join(rootDir, 'views', '404.html'));
});

app.listen(port, () =>
{
    console.log(`server started on http://localhost:${port}`);
})