
const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// GET: Retrieve all tasks
router.get('/', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                id,
                title,
                description,
                priority,
                status,
                TO_CHAR(due_date, 'YYYY-MM-DD') AS "dueDate",
                created_at AS "createdAt"
            FROM tasks
            ORDER BY created_at DESC
        `);

        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to retrieve tasks' });
    }
});

// POST: Create a task
router.post('/', async (req, res) => {
    try {
        const { title, description, priority, status, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({ message: 'Task title is required' });
        }

        const result = await pool.query(
            `INSERT INTO tasks (title, description, priority, status, due_date)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING id, title, description, priority, status,
                       TO_CHAR(due_date, 'YYYY-MM-DD') AS "dueDate", created_at AS "createdAt"`,
            [
                title.trim(),
                description || '',
                priority || 'Medium',
                status || 'To Do',
                dueDate || null
            ]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to create task' });
    }
});

// PUT: Update a task
router.put('/:id', async (req, res) => {
    try {
        const { title, description, priority, status, dueDate } = req.body;

        const result = await pool.query(
            `UPDATE tasks
             SET title = $1,
                 description = $2,
                 priority = $3,
                 status = $4,
                 due_date = $5
             WHERE id = $6
             RETURNING id, title, description, priority, status,
                       TO_CHAR(due_date, 'YYYY-MM-DD') AS "dueDate", created_at AS "createdAt"`,
            [title, description || '', priority, status, dueDate || null, req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to update task' });
    }
});

// DELETE: Delete a task
router.delete('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'DELETE FROM tasks WHERE id = $1 RETURNING id',
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to delete task' });
    }
});

module.exports = router;