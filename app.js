const express = require('express')
const path = require('path')
const { runSeq, runPara } = require('./container')

const app = express()

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.urlencoded({ extended: true }))

app.get('/', (req,res)=>{
    res.render('dashboard')
})

app.get('/run/seq', async (req, res) => {
        const result = await runSeq()
        res.render('finishLine', { mode: 'Sequential', result })
})
app.get('/run/para', async (req, res) => {
        const result = await runPara()
        res.render('finishLine', { mode: 'Parallel', result })
})

app.use((err, req, res, next)=> {
    console.log(err)
    if (res.HeadersSent) return next(err)
    res.status(500).render('error', { message: err.message })
})

app.listen(5000, ()=> console.log("Server started on http://localhost:5000"))