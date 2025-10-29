const ricette = require('../data/ricette');

function index(req, res) {
    res.json(ricette);
}

function show(req, res) {
    // recupero l'id e lo trasformo in numero
    const id = parseInt(req.params.id)
    // cerchiamo la ricetta tramite id
    const ricetta = ricette.find((a) => a.id === id);
    if (!ricetta) {
        res.status(404)
        return res.json({
            error: "Post non trovato",
            message: `La ricetta con non esiste`
        });
    }

    res.json(ricetta);
}

function store(req, res) {
    // creiamo nuovo id aumentando quello già esistente
    const newId = ricette[ricette.length - 1].id + 1;

    // creo con questo un nuovo oggetto ricetta
    const newRicetta = {
        id: newId,
        title: req.body.title,
        content: req.body.content,
        image: req.body.image,
        tags: req.body.tags
    }

    // aggiungo la nuova ricetta al mio array
    ricette.push(newRicetta);

    // controllo
    console.log(newRicetta);

    // restituisco lo status corretto e la nuova ricetta creata
    res.status(201);
    res.json(newRicetta);
}

function update(req, res) {
    // recupero l'id e lo trasformo in numero
    const id = parseInt(req.params.id);

    // utilizziamo il .find per trovare la ricetta tramite id
    const ricetta = ricette.find(a => a.id === id);
    
    // vado a controllare la gestione dell'errore
    if (!ricetta) {
        res.status(404);
        return res.json({
            status: 404,
            error: "Post non trovato",
            message: "La ricetta non esiste"
        })

    }
    // aggiorno la ricetta
    ricetta.title = req.body.title;
    ricetta.content = req.body.content;
    ricetta.image = req.body.image;
    ricetta.tags = req.body.tags;

    console.log(ricette);

    res.json(ricetta);
}

function modify(req, res) {
    res.send('Modifica parziale della ricetta' + req.params.id);
}

function destroy(req, res) {
    // recupero l'id e lo trasformo in numero
    const id = parseInt(req.params.id)
    // cerchiamo le ricette tramite id
    const ricetta = ricette.find(a => a.id === id);
    if (!ricetta) {
        res.status(404);
        return res.json({
            status: 404,
            error: "Post non trovato",
            message: `La ricetta non esiste`
        })
    }
    ricette.splice(ricette.indexOf(ricetta), 1);
    console.log(ricette);
    res.sendStatus(204);
}

module.exports = { index, show, store, update, modify, destroy }