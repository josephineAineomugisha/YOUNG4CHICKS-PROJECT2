const express = require("express");
const router = express.Router();

const User = require("../models/User");
const passport = require("passport");

router.get("/signup", (req, res) => {
  res.render('signup');
});

router.post("/signup", async (req, res) => {
  try {
    console.log(req.body);
    const { email, password } = req.body;
    if (!email) {
      return res.status(400).send("Email is required");
    }
    if (!password) {
      return res.status(400).send("Password is required");
    }
    const user = new User(req.body);
    console.log(user);
    let existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).send("Email already exists!");
    } else {
      await User.register(user, req.body.password, (err) => {
        if (err) {
          throw err;
        }
        res.redirect("/login");
      });
    }
  } catch (error) {
    res.status(400).send("Sorry, something went wrong!");
    console.log(error);
  }
});

// Login route
router.get("/login", (req, res) => {
  console.log("Accessing GET /login");
  res.render("login");
});
router.post(
  "/login",
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureMessage: true,
  }),
  (req, res) => {
    console.log("Login - req.user:", req.user);
    console.log("Login - session:", req.session);

    // Redirect based on the actual role in req.user
    if (req.user.role === "YoungFarmer") {
      console.log("Redirecting YoungFarmer to Young-farmer-dashboard");
      return res.redirect("/Young-farmer-dashboard");
    } else if (req.user.role === "SalesRep") {
      console.log("Redirecting SalesRep to /SaleRep-dashboard");
      return res.redirect("/SalesRep-dashboard");
    } else if (req.user.role === "BrooderManager") {
      console.log("Redirecting BrooderManager to /manager-dashboard");
      return res.redirect("/manager-dashboard");
    } else {
      console.log("Invalid role or no user:", req.user ? req.user.role : "No user");
      return res.send("You do not have a role in the system!");
    }
  }
);


// Dashboard route
router.get("/dashboard", (req, res) => {
  if (!req.user) {
    return res.redirect("/login");
  }
  if (req.user.role == "YoungFarmer") {
    res.redirect("/Young-farmer-dashboard");
  } else if (req.user.role == "SalesRep") {
    res.redirect("/SalesRep-dashboard");
  } else if (req.user.role == "BrooderManager") {
    res.redirect("/manager-dashboard");
  } else {
    res.send("You do not have a role in the system!");
  }
});

// Logout button
router.get("/logout", (req, res) => {
  req.logout((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.status(500).send("Error logging out!");
    }
    if (req.session) {
      req.session.destroy((error) => {
        if (error) {
          return res.status(500).send("Error logging out!");
        }
        res.redirect("/login"); 
      });
    } else {
      res.redirect("/login");
    }
  });
});

module.exports = router;