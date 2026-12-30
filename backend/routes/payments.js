
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET ALL PAYMENTS
router.get('/', async (req, res, next) => {
    try {
        const result = await db.query(`
            SELECT payments.*, members.name AS member_name
            FROM payments
            JOIN memberships ON payments.membership_id = memberships.id
            JOIN members ON memberships.member_id = members.id
            ORDER BY payments.id
        `);

        res.status(200).json(result.rows);
    } catch (err) {
        next(err);
    }
});

// ADD PAYMENT
router.post('/', async (req, res, next) => {
    try {
        const { membership_id, amount, status } = req.body;

        if (!Number.isInteger(Number(membership_id)) ||
            Number(membership_id) <= 0 ||
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0) {
            return res.status(400).json({
                message: "Valid membership ID and amount are required"
            });
        }

        const paymentStatus = status || 'Pending';

        if (!['Pending', 'Paid', 'Failed'].includes(paymentStatus)) {
            return res.status(400).json({
                message: "Invalid payment status"
            });
        }

        const result = await db.query(
            `INSERT INTO payments (membership_id, amount, status)
             VALUES ($1, $2, $3) RETURNING *`,
            [membership_id, amount, paymentStatus]
        );

        res.status(201).json({
            message: "Payment added successfully!",
            payment: result.rows[0]
        });
    } catch (err) {
        next(err);
    }
});

// DELETE PAYMENT
router.delete('/:id', async (req, res, next) => {
    try {
        const result = await db.query(
            'DELETE FROM payments WHERE id = $1 RETURNING *',
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Payment not found"
            });
        }

        res.status(200).json({
            message: "Payment deleted successfully!"
        });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
