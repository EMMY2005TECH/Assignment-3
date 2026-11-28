
const express = require('express');
const router = express.Router();
const Listing = require('../models/Listing');

// - Render the  landing page with  live count of directory entries
router.get('/', async (req, res) => {
  try {
    const totalListings = await Listing.countDocuments();
    res.render('index', {
      title: 'Home',
      activePage: 'home',
      totalListings
    });
  } catch (error) {
    res.render('index', {
      title: 'Home',
      activePage: 'home',
      totalListings: 0
    });
  }
});

module.exports = router;