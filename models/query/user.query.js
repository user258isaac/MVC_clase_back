export const userQuery = {
    getAll: `
        SELECT * FROM users;
    `,
    create: `
        INSERT INTO users(card_id, name, email, money)
        VALUES ($1, $2, $3, $4)
        RETURNING name;
    `
}