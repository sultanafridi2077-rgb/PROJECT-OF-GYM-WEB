
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET ALL MEMBERSHIPS
router.get('/', async (req, res, next) => {
    try {
        const result = await db.query(`
            SELECT memberships.*, members.name AS member_name,
            plans.plan_name
            FROM memberships
            JOIN members ON memberships.member_id = members.id
            JOIN plans ON memberships.plan_id = plans.id
            ORDER BY memberships.id
        `);

        res.status(200).json(result.rows);
    } catch (err) {
        next(err);
    }
});

// ADD MEMBERSHIP
router.post('/', async (req, res, next) => {
    try {
        const { member_id, plan_id, start_date, end_date } = req.body;

        if (!Number.isInteger(Number(member_id)) || Number(member_id) <= 0 ||
            !Number.isInteger(Number(plan_id)) || Number(plan_id) <= 0) {
            return res.status(400).json({
                message: "Valid member ID and plan ID are required"
            });
        }

        const result = await db.query(
            `INSERT INTO memberships
            (member_id, plan_id, start_date, end_date)
            VALUES ($1, $2, COALESCE($3, CURRENT_DATE), $4)
            RETURNING *`,
            [member_id, plan_id, start_date || null, end_date || null]
        );

        res.status(201).json({
            message: "Membership added successfully!",
            membership: result.rows[0]
        });
    } catch (err) {
        next(err);
    }
});

// DELETE MEMBERSHIP
router.delete('/:id', async (req, res, next) => {
    try {
        const result = await db.query(
            'DELETE FROM memberships WHERE id = $1 RETURNING *',
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Membership not found"
            });
        }

        res.status(200).json({
            message: "Membership deleted successfully!"
        });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
