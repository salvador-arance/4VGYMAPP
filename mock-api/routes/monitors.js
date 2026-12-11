const express = require('express');
const { db, nextId } = require('../db');
const { sendError, parseId } = require('../utils');

const router = express.Router();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateMonitor(body) {
  if (!body.name || !String(body.name).trim()) {
    return { code: 10, description: 'The name is mandatory' };
  }
  if (!body.email || !String(body.email).trim()) {
    return { code: 11, description: 'The email is mandatory' };
  }
  if (!EMAIL_REGEX.test(String(body.email).trim())) {
    return { code: 12, description: 'The email format is not valid' };
  }
  return null;
}

function buildMonitor(id, body) {
  return {
    id,
    name: String(body.name).trim(),
    email: String(body.email).trim(),
    phone: body.phone ?? '',
    photo: body.photo ?? '',
  };
}

// GET /monitors
router.get('/', (req, res) => {
  res.json(db.monitors);
});

// POST /monitors
router.post('/', (req, res) => {
  const body = req.body ?? {};
  const error = validateMonitor(body);
  if (error) return sendError(res, 400, error.code, error.description);

  const monitor = buildMonitor(nextId(db.monitors), body);
  db.monitors.push(monitor);
  res.status(200).json(monitor); // el contrato dice 200, no 201
});

// PUT /monitors/:monitorId
router.put('/:monitorId', (req, res) => {
  const id = parseId(req.params.monitorId);
  if (id === null) return sendError(res, 400, 1, 'The id must be a positive integer');

  const index = db.monitors.findIndex((m) => m.id === id);
  if (index === -1) return sendError(res, 404, 40, `Monitor ${id} not found`);

  const body = req.body ?? {};
  const error = validateMonitor(body);
  if (error) return sendError(res, 400, error.code, error.description);

  const updated = buildMonitor(id, body); // manda el id de la URL, no el del body
  db.monitors[index] = updated;
  res.json(updated);
});

// DELETE /monitors/:monitorId
router.delete('/:monitorId', (req, res) => {
  const id = parseId(req.params.monitorId);
  if (id === null) return sendError(res, 400, 1, 'The id must be a positive integer');

  const index = db.monitors.findIndex((m) => m.id === id);
  if (index === -1) return sendError(res, 404, 40, `Monitor ${id} not found`);

  const inUse = db.activities.some((a) => a.monitors_id.includes(id));
  if (inUse) return sendError(res, 400, 13, 'The monitor has activities assigned');

  const [deleted] = db.monitors.splice(index, 1);
  res.json(deleted);
});

module.exports = router;
