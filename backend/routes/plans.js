
const express = require('express');
const router = express.Router();

const db = require('../config/db');

// GET ALL PLANS
router.get('/', async (req, res, next) => {
    try {
        const result = await db.query('SELECT * FROM plans ORDER BY id');
        res.status(200).json(result.rows);
    } catch (err) {
        next(err);
    }
});

// ADD PLAN
router.post('/', async (req, res, next) => {
    try {
        const { plan_name, duration, price } = req.body;

        if (!plan_name || !Number.isInteger(duration) ||
            duration <= 0 || price === undefined ||
            !Number.isFinite(Number(price)) || Number(price) <= 0) {
            return res.status(400).json({
                message: "Enter valid plan details"
            });
        }

        const result = await db.query(
            'INSERT INTO plans (plan_name, duration, price) VALUES ($1,$2,$3) RETURNING *',
            [plan_name, duration, price]
        );

        res.status(201).json({
            message: "Plan added successfully!",
            plan: result.rows[0]
        });

    } catch (err) {
        next(err);
    }
});

// UPDATE PLAN
router.put('/:id', async (req, res, next) => {
    try {
        const { plan_name, duration, price } = req.body;
        const { id } = req.params;

        if (!plan_name || !Number.isInteger(duration) ||
            duration <= 0 || price === undefined ||
            !Number.isFinite(Number(price)) || Number(price) <= 0) {
            return res.status(400).json({
                message: "Enter valid plan details"
            });
        }

        const result = await db.query(
            'UPDATE plans SET plan_name=$1, duration=$2, price=$3 WHERE id=$4 RETURNING *',
            [plan_name, duration, price, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Plan not found"
            });
        }

        res.status(200).json({
            message: "Plan updated successfully!",
            plan: result.rows[0]
        });

    } catch (err) {
        next(err);
    }
});

// DELETE PLAN
router.delete('/:id', async (req, res, next) => {
    try {
        const result = await db.query(
            'DELETE FROM plans WHERE id=$1 RETURNING *',
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Plan not found"
            });
        }

        res.status(200).json({
            message: "Plan deleted successfully!"
        });

    } catch (err) {
        next(err);
    }
});

module.exports = router;
