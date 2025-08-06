const express = require('express');
const router = express.Router();

// Import models
const User = require('../models/User');
const ChickRequest = require('../models/chickRequest');
const FeedRequest = require('../models/feedRequest');

// Import authentication middleware
const { ensureAuthenticated, ensureSalesRep } = require('../middleware/authMiddleware');

/**
 * GET Sales Rep Dashboard
 * Displays farmer list and all requests
 */
router.get('/SalesRep-dashboard', ensureAuthenticated, ensureSalesRep, async (req, res) => {
  try {
    console.log('Accessing sales rep dashboard, user:', req.user ? req.user.email : 'No user', 'Role:', req.user ? req.user.role : 'No role');
    // Get all farmers, chick requests, and feed requests
    const [farmers, chickRequests, feedRequests] = await Promise.all([
      User.find({ role: { $in: ['YoungFarmer', 'Young farmer', ' Young-farmer'] } }).select('fullName email phone'),
      ChickRequest.find().populate('user', 'fullName').sort({ createdAt: -1 }),
      FeedRequest.find().populate('user', 'fullName').sort({ createdAt: -1 })
    ]);

    console.log('Farmers:', farmers.length, 'Chick Requests:', chickRequests.length, 'Feed Requests:', feedRequests.length);
    console.log('Rendering template: SalesRep-dashboard');

    res.render('SalesRep-dashboard', {
      user: req.user,
      farmers,
      chickRequests,
      feedRequests
    });
  } catch (err) {
    console.error('Error in /SalesRep-dashboard:', err);
    res.status(500).send('Failed to load Sales Rep dashboard');
  }
});

/**
 * POST Approve/Reject Requests
 * Handles request status updates
 */
router.post('/SalesRep-dashboard/requests/:type/:id', ensureAuthenticated, ensureSalesRep, async (req, res) => {
  try {
    const { type, id } = req.params;
    const { action } = req.body;
    const validActions = ['approved', 'rejected', 'pending'];

    // Validate inputs
    if (!validActions.includes(action)) {
      console.error('Invalid action:', action);
      return res.redirect('/SalesRep-dashboard');
    }

    // Determine model
    const Model = type === 'chick' ? ChickRequest : FeedRequest;

    // Update status
    const updatedRequest = await Model.findByIdAndUpdate(
      id,
      { status: action },
      { new: true }
    );

    if (!updatedRequest) {
      console.error('Request not found, type:', type, 'id:', id);
      return res.redirect('/SalesRep-dashboard');
    }

    res.redirect('/SalesRep-dashboard');
  } catch (err) {
    console.error('Error in /SalesRep-dashboard/requests:', err);
    res.redirect('/SalesRep-dashboard');
  }
});

/**
 * GET Farmer Details
 * Shows detailed view of a farmer
 */
router.get('/SalesRep-dashboard/farmers/:id', ensureAuthenticated, ensureSalesRep, async (req, res) => {
  try {
    console.log('Accessing farmer details, user:', req.user ? req.user.email : 'No user', 'Farmer ID:', req.params.id);
    const farmer = await User.findById(req.params.id)
      .select('fullname email phone address')
      .lean();

    if (!farmer) {
      console.error('Farmer not found, id:', req.params.id);
      return res.redirect('/SalesRep-dashboard');
    }

    // Get farmer's requests
    const [chickRequests, feedRequests] = await Promise.all([
      ChickRequest.find({ user: req.params.id }).lean().sort({ createdAt: -1 }),
      FeedRequest.find({ user: req.params.id }).lean().sort({ createdAt: -1 })
    ]);

    console.log('Farmer Chick Requests:', chickRequests.length, 'Farmer Feed Requests:', feedRequests.length);
    console.log('Rendering template: farmerDetails');

    res.render('farmerDetails', {
      user: req.user,
      farmer,
      chickRequests,
      feedRequests
    });
  } catch (err) {
    console.error('Error in /SalesRep-dashboard/farmers:', err);
    res.redirect('/SalesRep-dashboard');
  }
});

module.exports = router;