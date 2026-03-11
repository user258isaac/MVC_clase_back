import bcrypt from "bcrypt"
import { DBConnection } from "../models/db.js";
import { userQuery } from "../models/query/user.query.js";

export const getUsers = async (req, res) => {
    const users = await DBConnection.query(
        userQuery.getAll
    );

    res.status(200).json({
        msg: users.rows
    })
}

export const createUser = async(req, res) => {
    const user = req.body;
    // const encryptPswd = await bcrypt.hash(user.password, 10);

    const createUser = await DBConnection.query(
        userQuery.create,
        [user.card_id, user.name, user.email, user.money]
    );

    res.status(200).json({
        msg: "Usuario creado exitosamente",
        user: createUser.rows[0].name
    });
}