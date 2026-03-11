export function insertMiddleware(req, res, next) {
    const {card_id, name, email} = req.body;

    if(!card_id || !name || !email) {
        res.status(400).json({
            msg: "Faltan datos por completar"
        })
    }

    // if(card_id.trim() === "" || name.trim() === "" || email.trim() === "") {
    //     res.status(400).json({
    //         msg: "No deben haber campos vacios"
    //     })
    // }

    next();
}
