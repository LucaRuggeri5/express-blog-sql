const ricette = require('../data/ricette');

// importo il file di connessione al database
const connection = require('../data/db');

function index(req, res) {

    // prepariamo la query
    const sql = 'SELECT * FROM posts';

    // eseguiamo la query
    connection.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: 'Database query failed' });
        res.json(results);
    });
}

function show(req, res) {

    // recuperiamo l'id 
    const id = req.params.id

    // prima query di rireca di singolo post
    const postSql = 'SELECT * FROM posts WHERE id = ?';

    // Prepariamo la query per i tags con join e where
    const tagsSql = `
    SELECT T.*
    FROM tags AS T
    JOIN post_tag AS PT ON T.id = PT.tag_id
    WHERE PT.post_id = ? `;

    // Eseguiamo la prima query per il post
    connection.query(postSql, [id], (err, postResults) => {
        if (err) return res.status(500).json({ error: 'Database query failed' });
        if (postResults.length === 0) return res.status(404).json({ error: 'Post not found' });

        // Recuperiamo il post
        const post = postResults[0];

        // eseguiamo la seconda query per i tags
        connection.query(tagsSql, [id], (err, tagsResults) => {
            if (err) return res.status(500).json({ error: 'Database query failed' });

            // Aggoiungiamo i tag ai post
            post.tags = tagsResults;
            res.json(post);
        });
    });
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
    // recuperiamo l'id 
    const { id } = req.params;
    const sql = 'DELETE FROM posts WHERE id = ?'

    //Eliminiamo il post dal blog                      
    connection.query(sql, [id], (err) => {
        if (err) return res.status(500).json({ error: 'Failed to delete post' });
        res.sendStatus(204)
    });
}

module.exports = { index, show, store, update, modify, destroy }