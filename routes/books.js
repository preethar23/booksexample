const express = require('express')
const path = require('path')
const router = express.Router()
const bodyparser = require('body-parser')

const rootDir = require('../util/path')

router.get('/', (req,res,next) =>
{
   res.sendFile(path.join(rootDir, 'views', 'books.html'));
});

router.get('/addBooks',(req,res,next) =>
{
   res.sendFile(path.join(rootDir, 'views', 'addBooks.html'));
});

router.post('/addBooks', (req,res,next) => 
{
    console.log("Author : ", req.body.author);
    console.log("Book Title : ", req.body.bookname);
    console.log("Genre : ", req.body.genre); 

    res.redirect('/books');
});

module.exports = router;