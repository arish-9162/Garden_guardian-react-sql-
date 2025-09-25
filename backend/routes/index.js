var express = require('express');
var router = express.Router();
router.use(express.json());
//post method wala object get krne ke liye
router.use(express.urlencoded({extended: true}));


var indexcontroller = require('../controllers/indexController');
const userController = require("../controllers/userController");
const adminController = require("../controllers/adminController");

router.get('/',indexcontroller.renderIndexPage);
router.get('/about',indexcontroller.renderAboutPage);
router.get('/contact',indexcontroller.renderContactPage);

//fetch Categories
router.get('/fetchcategories',indexcontroller.fetchCategory);

//fetch plants
router.get('/fetchplants/:id',indexcontroller.fetchPlants);
router.get('/fetchplantDetail/:id',indexcontroller.fetchPlantDetail);
router.get('/viewInstruction/:id',indexcontroller.viewInstruction);
router.get('/viewProblem/:id',indexcontroller.viewProblem);

//shop seeds
router.get('/shopseeds', indexcontroller.rendershopseeds);
router.get('/viewSeeds',indexcontroller.viewSeeds);

//search plants
router.post('/searchPlant',indexcontroller.searchPlant);
router.post('/searchProblem',indexcontroller.searchProblem);

//problem page
router.get('/problem',indexcontroller.renderProblemPage);
router.get('/viewProblem',indexcontroller.viewAllProblem);
module.exports = router;