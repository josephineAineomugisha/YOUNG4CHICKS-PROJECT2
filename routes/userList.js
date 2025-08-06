const express = require("express");
const router = express.Router();
const {ensureAuthenticated, ensureManager} = require("../middleware/authMiddleware")

const User = require("../models/User");

//Get list of users from the data base (add the ensureAuthenticated, ensureManager, after the coma and before asyn for protection)
router.get("/userlist", async(req, res) =>{
    try {
        let users = await User.find().sort({$natural:-1}); //.limit(1); to limit no. of people returned from db
        // let managers = await User.find({role:"brooderManager"}).sort({$natural:-1});
        res.render("userList", {users});
    } catch (error) {
        res.status(400).send("Unable to find requested users!");
    }
    
})

//Updating User
router.get("/updateUser/:id", async(req, res) =>{
    try {
        const updateUser = await User.findOne({_id: req.params.id});
        res.render("update-user", {user: updateUser});
    } catch (error) {
        res.status(400).send("Unable to find user in the database!");
        console.log(error);
    }
})

router.post("/updateUser", async(req, res) =>{
    try {
        await User.findByIdAndUpdate({_id: req.query.id}, req.body);
        res.redirect("/userList");
    } catch (error) {
        res.status(400).send("Update failed!");
        console.log(error.message);
    }
});

//Implement Delete
router.post("/deleteUser", async(req, res) =>{
    try {
        await User.deleteOne({_id:req.body.id})
        res.redirect("/userList")
    } catch (error) {
        res.status(400).send("Unable to delete user!");
        console.log(error.message);
    }
})


module.exports = router