const express = require("express");
const router = express.Router();
const chickStock = require("../models/chickStock");
const chickRequests = require("../models/chickRequest");
const feedRequest = require("../models/feedRequest");
const feedStock = require("../models/feedStock");
const User = require("../models/User");
const {
  ensureAuthenticated,
  ensureManager,
} = require("../middleware/authMiddleware");

const farmerRoles = ["YoungFarmer", "Young farmer", "Young-farmer"];

router.get(
  "/manager-dashboard",
  ensureAuthenticated,
  ensureManager,
  async (req, res) => {
    try {
      // Individual const assignments instead of Promise.all
      const pendingRequests = await chickRequests.countDocuments({
        status: "pending",
      });
      const approvedRequests = await chickRequests.countDocuments({
        status: "approved",
      });
      const dispatchedRequests = await chickRequests.countDocuments({
        status: "dispatched",
      });
      const canceledOrders = await chickRequests.countDocuments({
        status: "canceled",
      });
      const totalFarmers = await User.countDocuments({
        role: { $in: farmerRoles },
      });
      const users = await User.find();
      const farmers = await User.find({ role: { $in: farmerRoles } });
      const stock = await chickStock.find();
      const feedStock = await feedStock.find();
      const feedOrders = await feedRequest
        .find()
        .sort({ dateRequests: -1 })
        .limit(5)
        .populate("user", "fullName");
      const chickRequests = await chickRequests
        .find()
        .sort({ dateRequests: -1 })
        .limit(5)
        .populate("user", "fullName");
        console.log(chickRequests)

      const chickSales = await chickRequests.aggregate([
        { $match: { status: { $in: ["approved", "dispatched"] } } },
        {
          $group: {
            _id: null,
            totalQuantity: { $sum: "$quantity" },
            totalChickSales: { $sum: { $multiply: ["$quantity", 1650] } },
          },
        },
      ]);

      const feedSales = feedOrders.reduce(
        (total, order) => total + (order.amountPaid || 0),
        0
      );
      const totalAmountDue = feedOrders.reduce(
        (total, order) => total + (order.amountDue || 0),
        0
      );
      const totalRevenue = feedSales + (chickSales[0]?.totalChickSales || 0);

      res.render("manager-dashboard", {
        user: req.user,
        users,
        farmers,
        stock,
        feedOrders,
        feedStock,
        feedSales,
        chickSales: chickSales[0] || {},
        pendingOrders: pendingRequests,
        approvedOrders: approvedRequests,
        recentRequest: chickRequests,
        dispatchedOrders: dispatchedRequests,
        totalNumberOfFarmers: totalFarmers,
        totalRevenue,
        totalAmountDue,
        canceledOrders,
        orders: chickRequests,
        error: null,
      });
    } catch (error) {
      console.error("Error in /manager-dashboard:", error);
      res.render("manager-dashboard", {
        user: req.user,
        users: [],
        farmers: [],
        stock: [],
        feedOrders: [],
        feedStock: [],
        feedSales: 0,
        chickSales: {},
        pendingOrders: 0,
        approvedOrders: 0,
        recentRequest: [],
        dispatchedOrders: 0,
        totalNumberOfFarmers: 0,
        totalRevenue: 0,
        totalAmountDue: 0,
        canceledOrders: 0,
        orders: [],
        error: "Failed to load manager dashboard",
      });
    }
  }
);

router.get(
  "/manager-dashboard/requests",
  ensureAuthenticated,
  ensureManager,
  async (req, res) => {
    try {
      const requests = await chickRequest.find().populate("user", "fullname");
      const pendingRequests = await chickRequest.countDocuments({
        status: "pending",
      });
      const approvedRequests = await chickRequest.countDocuments({
        status: "approved",
      });
      const dispatchedRequests = await chickRequest.countDocuments({
        status: "dispatched",
      });
      const canceledOrders = await chickRequest.countDocuments({
        status: "canceled",
      });

      res.render("requests", {
        user: req.user,
        requests,
        pendingRequests,
        approvedRequests,
        dispatchedRequests,
        canceledOrders,
        error: null,
      });
    } catch (error) {
      console.error("Error fetching chick requests:", error);
      res.render("requests", {
        user: req.user,
        requests: [],
        pendingRequests: 0,
        approvedRequests: 0,
        dispatchedRequests: 0,
        canceledOrders: 0,
        error: "Failed to load requests",
      });
    }
  }
);

router.get(
  "/manager-dashboard/add-stock",
  ensureAuthenticated,
  ensureManager,
  (req, res) => {
    res.render("manager/stock", {
      user: req.user,
      error: null,
    });
  }
);

router.post(
  "/manager-dashboard/add-stock",
  ensureAuthenticated,
  ensureManager,
  async (req, res) => {
    try {
      const stock = new chickStock(req.body);
      await stock.save();
      res.redirect("/manager-dashboard");
    } catch (error) {
      console.error(error);
      res.render("manager/stock", {
        user: req.user,
        error: "Failed to add stock",
      });
    }
  }
);

router.post(
  "/manager-dashboard/requests/approve/:id",
  ensureAuthenticated,
  ensureManager,
  async (req, res) => {
    try {
      const order = await chickRequest
        .findById(req.params.id)
        .populate("user", "fullname");
      if (!order) {
        return res.render("requests", {
          user: req.user,
          requests: await chickRequest.find().populate("user", "fullname"),
          pendingRequests: await chickRequest.countDocuments({
            status: "pending",
          }),
          approvedRequests: await chickRequest.countDocuments({
            status: "approved",
          }),
          dispatchedRequests: await chickRequest.countDocuments({
            status: "dispatched",
          }),
          canceledOrders: await chickRequest.countDocuments({
            status: "canceled",
          }),
          error: "Order not found",
        });
      }

      const stock = await chickStock.findOne({
        category: order.category,
        type: order.chickType,
      });
      if (!stock || stock.quantity < order.quantity) {
        return res.render("requests", {
          user: req.user,
          requests: await chickRequest.find().populate("user", "fullname"),
          pendingRequests: await chickRequest.countDocuments({
            status: "pending",
          }),
          approvedRequests: await chickRequest.countDocuments({
            status: "approved",
          }),
          dispatchedRequests: await chickRequest.countDocuments({
            status: "dispatched",
          }),
          canceledOrders: await chickRequest.countDocuments({
            status: "canceled",
          }),
          error: "Insufficient stock",
        });
      }

      stock.quantity -= order.quantity;
      await stock.save();

      order.status = "approved";
      order.approvedDate = new Date();
      await order.save();

      res.redirect("/manager-dashboard/requests");
    } catch (error) {
      console.error(error.message);
      res.render("requests", {
        user: req.user,
        requests: await chickRequest.find().populate("user", "fullname"),
        pendingRequests: await chickRequest.countDocuments({
          status: "pending",
        }),
        approvedRequests: await chickRequest.countDocuments({
          status: "approved",
        }),
        dispatchedRequests: await chickRequest.countDocuments({
          status: "dispatched",
        }),
        canceledOrders: await chickRequest.countDocuments({
          status: "canceled",
        }),
        error: "Failed to approve request",
      });
    }
  }
);

router.post(
  "/manager-dashboard/requests/reject/:id",
  ensureAuthenticated,
  ensureManager,
  async (req, res) => {
    try {
      const order = await chickRequest.findById(req.params.id);
      if (!order) {
        return res.render("requests", {
          user: req.user,
          requests: await chickRequest.find().populate("user", "fullname"),
          pendingRequests: await chickRequest.countDocuments({
            status: "pending",
          }),
          approvedRequests: await chickRequest.countDocuments({
            status: "approved",
          }),
          dispatchedRequests: await chickRequest.countDocuments({
            status: "dispatched",
          }),
          canceledOrders: await chickRequest.countDocuments({
            status: "canceled",
          }),
          error: "Order not found",
        });
      }

      order.status = "canceled";
      order.canceledDate = new Date();
      order.rejectionReason = req.body.rejectionReason || "";
      await order.save();

      res.redirect("/manager-dashboard/requests");
    } catch (error) {
      console.error(error.message);
      res.render("requests", {
        user: req.user,
        requests: await chickRequest.find().populate("user", "fullname"),
        pendingRequests: await chickRequest.countDocuments({
          status: "pending",
        }),
        approvedRequests: await chickRequest.countDocuments({
          status: "approved",
        }),
        dispatchedRequests: await chickRequest.countDocuments({
          status: "dispatched",
        }),
        canceledOrders: await chickRequest.countDocuments({
          status: "canceled",
        }),
        error: "Failed to reject request",
      });
    }
  }
);

module.exports = router;
