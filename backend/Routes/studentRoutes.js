
const express = require("express");
const { createStudent } = require("../controllers/studentcontroller");
const router = express.Router();


router.post("/", createStudent);

module.exports = router;

