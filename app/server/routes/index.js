const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.render('app', { section: 'app' }));
router.get('/connect', (req, res) => res.render('app', { section: 'app' }));
router.get('/faq', (req, res) => res.render('app', { section: 'faq' }));
router.get('/terms-and-conditions', (req, res) => res.render('app', { section: 'terms' }));

module.exports = router;
