const express = require('express');
const Request = require('../models/Request');
const router = express.Router();

router.get('/new', (req, res) => res.render('request-form'));
router.post('/new', async (req, res) => {
  await Request.create({ user: req.session.userId, ...req.body });
  res.redirect('/dashboard');
});

module.exports = router;
