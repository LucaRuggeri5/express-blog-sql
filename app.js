// dichiaro il framework di express
const express = require('express')
// dichiaro l'istanza di express per utilizzare express stesso
const app = express()
// porta del localhost
const port = 3000

// importo errorServer e notFound
const errorServer = require('./middlewares/errorServer');
const notFound = require('./middlewares/notFound');

// chiamata di posts.js
const postsRouter = require('./routers/posts')

// rendo statica la cartella public
app.use(express.static('public'));

// registro il body-parser per "application/json"
app.use(express.json());

app.get('/', (req, res) => {
    res.send('<h1>Ricette della nonna!</h1>')
})

// rotte dei posts
app.use('/posts', postsRouter)

// richiamo middleware gestione errori server
app.use(errorServer);

// richiamo middleware gestione errore 404 rotta non esistente
app.use(notFound);

app.listen(port, () => {
    console.log(`Potrai trovare ciò che cerchi alla porta: ${port}`)
})