const express = require("express");
const { create, getAllUsers,getUserById,updateUser,deleteUser} = require("../controller/userController");
const route = express.Router();

route.post("/user", create);
route.get("/getuser",getAllUsers);
route.get("/getuser/:id",getUserById);
route.put("/updateuser/:id",updateUser);
route.delete("/deleteuser/:id",deleteUser);
module.exports = route;