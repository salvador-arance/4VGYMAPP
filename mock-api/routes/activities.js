const express = require('express');
const { db, nextId } = require('../db');
const { sendError, parseId } = require('../utils');

const router = express.Router();

function toActivity(stored) {
  return {
    id: stored.id,
    activity_type: db.activityTypes.find((t) => t.id === stored.activity_type_id),
    monitors: stored.monitors_id.map((id) => db.monitors.find((m) => m.id === id)),
    date_start: stored.date_start,
    date_end: stored.date_end,
  };
}

function normalizeDay(value) {
  const ddMMyyyy = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value);
  if (ddMMyyyy) return `${ddMMyyyy[3]}-${ddMMyyyy[2]}-${ddMMyyyy[1]}`;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  return null;
}

function validateActivity(body, currentId = null) {
  if (body.activity_type_id === undefined || body.activity_type_id === null) {
    return { code: 20, description: 'The activity type is mandatory' };
  }
  const type = db.activityTypes.find((t) => t.id === body.activity_type_id);
  if (!type) {
    return { code: 21, description: `The activity type ${body.activity_type_id} does not exist` };
  }

  if (!body.date_start || !body.date_end) {
    return { code: 22, description: 'date_start and date_end are mandatory' };
  }
  const start = Date.parse(body.date_start);
  const end = Date.parse(body.date_end);
  if (Number.isNaN(start) || Number.isNaN(end)) {
    return { code: 23, description: 'Dates must use ISO 8601, e.g. 2026-12-01T09:00:00' };
  }
  if (end <= start) {
    return { code: 24, description: 'date_end must be after date_start' };
  }

  const ids = Array.isArray(body.monitors_id) ? body.monitors_id : [];
  if (new Set(ids).size !== ids.length) {
    return { code: 25, description: 'A monitor cannot appear twice in the same activity' };
  }
  const required = type['number-monitors']; // lleva guion: hay que usar corchetes
  if (ids.length !== required) {
    return { code: 26, description: `${type.name} needs exactly ${required} monitor(s)` };
  }
  const missing = ids.find((id) => !db.monitors.some((m) => m.id === id));
  if (missing !== undefined) {
    return { code: 27, description: `The monitor ${missing} does not exist` };
  }

  const busy = db.activities.find(
    (a) =>
      a.id !== currentId &&
      Date.parse(a.date_start) < end &&
      start < Date.parse(a.date_end) &&
      a.monitors_id.some((id) => ids.includes(id)),
  );
  if (busy) {
    return { code: 28, description: `A monitor is already busy in activity ${busy.id} at that time` };
  }
  return null;
}

function buildStored(id, body) {
  return {
    id,
    activity_type_id: body.activity_type_id,
    monitors_id: body.monitors_id,
    date_start: body.date_start,
    date_end: body.date_end,
  };
}

// GET /activities   y   GET /activities?date=01-12-2026
router.get('/', (req, res) => {
  let list = db.activities;

  if (req.query.date !== undefined) {
    const day = normalizeDay(String(req.query.date));
    if (!day) return sendError(res, 400, 29, 'The date filter must use the format dd-MM-yyyy');
    list = list.filter((a) => a.date_start.slice(0, 10) === day);
  }

  const sorted = [...list].sort((a, b) => Date.parse(a.date_start) - Date.parse(b.date_start));
  res.json(sorted.map(toActivity));
});

// POST /activities
router.post('/', (req, res) => {
  const body = req.body ?? {};
  const error = validateActivity(body);
  if (error) return sendError(res, 400, error.code, error.description);

  const stored = buildStored(nextId(db.activities), body);
  db.activities.push(stored);
  res.status(200).json(toActivity(stored));
});

// PUT /activities/:activityId
router.put('/:activityId', (req, res) => {
  const id = parseId(req.params.activityId);
  if (id === null) return sendError(res, 400, 1, 'The id must be a positive integer');

  const index = db.activities.findIndex((a) => a.id === id);
  if (index === -1) return sendError(res, 404, 41, `Activity ${id} not found`);

  const body = req.body ?? {};
  const error = validateActivity(body, id);
  if (error) return sendError(res, 400, error.code, error.description);

  const stored = buildStored(id, body);
  db.activities[index] = stored;
  res.json(toActivity(stored));
});

// DELETE /activities/:activityId
router.delete('/:activityId', (req, res) => {
  const id = parseId(req.params.activityId);
  if (id === null) return sendError(res, 400, 1, 'The id must be a positive integer');

  const index = db.activities.findIndex((a) => a.id === id);
  if (index === -1) return sendError(res, 404, 41, `Activity ${id} not found`);

  const [deleted] = db.activities.splice(index, 1);
  res.json(toActivity(deleted));
});

module.exports = router;