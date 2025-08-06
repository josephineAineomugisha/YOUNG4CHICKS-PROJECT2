const express = require('express');
const router = express.Router();
const chickRequest = require('../models/chickRequest');
const feedRequest = require('../models/feedRequest');
const { ensureAuthenticated, ensureFarmer } = require('../middleware/authMiddleware');

// Young Farmer dashboard

router.get('/Young-farmer-dashboard', ensureAuthenticated, ensureFarmer, async (req, res) => {
  try {
    const farmerId = req.user._id;
    console.log('User ID:', farmerId, 'Role:', req.user.role);
    const myChickRequests = await chickRequest.find({ user: farmerId }).sort({ createdAt: -1 });
    const myFeedRequests = await feedRequest.find({ user: farmerId }).sort({ createdAt: -1 });
    console.log('Chick Requests:', myChickRequests);
    console.log('Feed Requests:', myFeedRequests);
    console.log('Rendering template: Young-farmer-Dashboard');

    res.render('Young-farmer-Dashboard', {
      user: req.user,
      myChickRequests,
      myFeedRequests
    });
  } catch (error) {
    console.error("Error in /Young-farmer-dashboard:", error);
    res.status(500).send("Failed to load Young Farmer dashboard");
  }
});

// Submit chick request
// Fix the redirect URL here to match the route URL exactly
router.post('/Young-farmer-dashboard/chick-request', ensureAuthenticated, ensureFarmer, async (req, res) => {
  try {
    const request = new chickRequest({
      user: req.user._id,
      chickType: req.body.chickType,
      quantity: req.body.quantity,
      category: req.body.category,
      pickupDate: req.body.pickupDate,
      farmerType: req.body.farmerType,
      comments: req.body.comments,
      status: 'pending',
      dateRequests: new Date()
    });

    await request.save();
    req.render('success', 'Chick request submitted successfully');

    // Redirect to the same dashboard URL
    res.redirect('/Young-farmer-dashboard');
  } catch (error) {
    console.error("Error saving chick request:", error);
    res.render('error', 'Failed to submit chick request');

    // Keep redirecting to the same dashboard URL
    res.redirect('/Young-farmer-dashboard');
  }
});

module.exports = router;
