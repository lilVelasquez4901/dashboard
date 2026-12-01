const express = require('express')
const path = require('path')

const app = express()

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.urlencoded({ extended: true }))

app.use('/', (req,res)=>{
    res.render('dashboard')
})

app.get('/parallel', (req,res)=>{
    getCalender();
    getConfirm();
    getDues();
})

app.get('/sequential', (req,res)=>{
    Promise.all([
        getCalender(),
        getConfirm(),
        getDues()
    ])
})

app.listen(5000, ()=> console.log("Server started on http://localhost:5000"))