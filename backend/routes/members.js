
const express = require('express');
const router = express.Router();

const db = require('../config/db');

// GET ALL MEMBERS
router.get('/', async (req, res, next) => {
    try {
        const result = await db.query('SELECT * FROM members ORDER BY id');

        res.status(200).json(result.rows);

    } catch (err) {
        next(err);
    }
});

// ADD NEW MEMBER
router.post('/', async (req, res, next) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const result = await db.query(
            'INSERT INTO members (name, email, phone) VALUES ($1, $2, $3) RETURNING *',
            [name, email, phone]
        );

        res.status(201).json({
            message: "Member added successfully!",
            member: result.rows[0]
        });

    } catch (err) {
        next(err);
    }
});

// UPDATE MEMBER
router.put('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, email, phone } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const result = await db.query(
            'UPDATE members SET name=$1, email=$2, phone=$3 WHERE id=$4 RETURNING *',
            [name, email, phone, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Member not found"
            });
        }

        res.status(200).json({
            message: "Member updated successfully!",
            member: result.rows[0]
        });

    } catch (err) {
        next(err);
    }
});

// DELETE MEMBER
router.delete('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        const result = await db.query(
            'DELETE FROM members WHERE id=$1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Member not found"
            });
        }

        res.status(200).json({
            message: "Member deleted successfully!"
        });

    } catch (err) {
        next(err);
    }
});

module.exports = router;
