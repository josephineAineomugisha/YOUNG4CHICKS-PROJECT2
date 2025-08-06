exports.ensureAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect("/login");
};

exports.ensureManager = (req, res, next) => {
  if (req.isAuthenticated() && req.user.role === "BrooderManager") {
    return next();
  }
  res.redirect("/");
};

exports.ensureSalesRep = (req, res, next) => {
  console.log("User in ensureSalesRep:", req.user);
  if (
    req.isAuthenticated() &&
    req.user.role &&
    req.user.role.toLowerCase() === "salesrep"
  ) {
    return next();
  }
  console.log("Redirecting to / due to SalesRep-dashboard role mismatch");
  res.redirect("/");
};

exports.ensureFarmer = (req, res, next) => {
  if (
    req.isAuthenticated() &&
    (req.user.role === "Young farmer" ||
      req.user.role === " Young-farmer" ||
      req.user.role === "YoungFarmer")
  ) {
    return next();
  }
  res.redirect("/");
};
