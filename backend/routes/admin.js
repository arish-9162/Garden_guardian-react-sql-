var express = require('express');
var adminRouter = express.Router();

var jwt=require('jsonwebtoken');
var secret_key='abcd#$%@12345678';

//json get krne ke liye
adminRouter.use(express.urlencoded({extended:true}));
adminRouter.use(express.json());

var cookieParser=require('cookie-parser');
adminRouter.use(cookieParser());

var connection=require("../connection");
var adminController = require("../controllers/adminController");
const indexcontroller = require("../controllers/indexController");

function AuthorizeAdmin(req,res,next)
{

    //console.log(req.cookies);
    var token=req.cookies.AdminToken;
    if(!token) //agar token nahi hai toh seedha login page pe lae jao
    {
        res.redirect('/login');
    }
    else {
        try //token manually change hua hai yaa nahi verify krna hai
        {
            req.admin=jwt.verify(token,secret_key); //data nikalo payload wala
            next();
        }
        catch(e)
        {
            res.redirect('/login');
        }
    }
}
//json value k liye middleware
function AuthorizeAdmin_HTTP(req,res,next)
{
        const token = req.headers.authorization.split(" ")[1]
        //console.log(req.cookies);
    // var token=req.cookies.AdminToken;
    if(!token) //agar token nahi hai toh seedha login page pe lae jao
    {
        res.json({error:true,message:'Unautherized Access'});
    }
    else {
        try //token manually change hua hai yaa nahi verify krna hai
        {
            req.admin=jwt.verify(token,secret_key); //data nikalo payload wala
            next();
        }
        catch(e)
        {
            res.json({error:true,message:'Unautherized Access'});
        }
    }
}
//login admin
adminRouter.get('/login',adminController.loginPage);
adminRouter.post('/login',adminController.loginAdmin);

//render dashboard
adminRouter.get('/dashboard',AuthorizeAdmin,adminController.renderDashboard);

//manage category
adminRouter.get('/manage_category',AuthorizeAdmin,adminController.renderManageCategory);
adminRouter.post('/add_category',AuthorizeAdmin_HTTP,adminController.addCategory);
adminRouter.get('/viewcategory',AuthorizeAdmin_HTTP,adminController.viewCategory);
adminRouter.delete('/delete_category/:id',AuthorizeAdmin_HTTP,adminController.deleteCategory);
//manage plant
adminRouter.get('/manage_plant',AuthorizeAdmin,adminController.renderPlantPage)
adminRouter.post('/addplant',AuthorizeAdmin_HTTP,adminController.addPlant);
adminRouter.get('/viewplant',AuthorizeAdmin_HTTP,adminController.viewPlant);
adminRouter.delete('/delete_plant/:id',AuthorizeAdmin_HTTP,adminController.deletePlant);

//manage care_instruction
adminRouter.get('/manage_care_instruction',AuthorizeAdmin,adminController.renderCareInstruction);
adminRouter.post('/addPlantInstruction',AuthorizeAdmin_HTTP,adminController.addPlantInstruction);
adminRouter.get('/viewInstruction',AuthorizeAdmin_HTTP,adminController.viewInstruction);
adminRouter.delete('/delete_care_instruction/:id',AuthorizeAdmin_HTTP,adminController.deleteCareInstruction);

//manage problems
adminRouter.get('/manage_problem',AuthorizeAdmin,adminController.renderManageProblem);
adminRouter.post('/addProblem',AuthorizeAdmin_HTTP,adminController.addProblem);
adminRouter.get('/viewProblem',AuthorizeAdmin_HTTP,adminController.viewProblem);
adminRouter.delete('/delete_problem/:id',AuthorizeAdmin_HTTP,adminController.deleteProblem);

//change password and logout
adminRouter.get('/changePassword',AuthorizeAdmin_HTTP,adminController.changePassword);
adminRouter.put('/changePassword',AuthorizeAdmin_HTTP,adminController.updatePassword);
adminRouter.get('/logout',AuthorizeAdmin_HTTP,adminController.logout);

//manage seeds
adminRouter.get('/seeds',AuthorizeAdmin,adminController.ManageSeedpage);
adminRouter.post('/addSeed',AuthorizeAdmin_HTTP,adminController.addSeed);
adminRouter.get('/viewSeeds',AuthorizeAdmin_HTTP,adminController.viewSeeds);
adminRouter.delete('/deleteSeed/:id',AuthorizeAdmin_HTTP,adminController.deleteSeeds);

//viewpending Appointment
adminRouter.get('/viewpendingorder',AuthorizeAdmin_HTTP,adminController.renderViewPendingAppointment);
adminRouter.get('/viewPendingOrders',AuthorizeAdmin_HTTP,adminController.fetchPendingOrders);
adminRouter.get('/fetchOrderDetail/:id',AuthorizeAdmin_HTTP,adminController.fetchPendingOrderDetail);

//update pending status
adminRouter.post('/updatePendingStatus/:id',AuthorizeAdmin_HTTP,adminController.updatePendingOrderDetail);
//send email
adminRouter.post('/send-email',AuthorizeAdmin_HTTP, adminController.sendEmail);

//view approved
adminRouter.get('/viewapprovedapp',AuthorizeAdmin_HTTP,adminController.renderViewApprovedAppointment);
adminRouter.get('/viewapprovedOrders',AuthorizeAdmin_HTTP,adminController.fetchApprovedOrders);
adminRouter.post('/updateApprovedStatus/:id',AuthorizeAdmin_HTTP,adminController.updateApprovedAppDetail);

//view cancelled orders
adminRouter.get('/viewCancelledOrders',AuthorizeAdmin_HTTP,adminController.renderViewCancelledAppointment);
adminRouter.get('/viewcancelOrders',AuthorizeAdmin_HTTP,adminController.fetchCancelledOrders);
//view completed orders
adminRouter.get('/viewCompletedOrders',AuthorizeAdmin_HTTP,adminController.renderViewCompletedAppointment);
adminRouter.get('/viewcompleteOrders',AuthorizeAdmin_HTTP,adminController.fetchCompletedOrders);



adminRouter.get('/verifytoken', adminController.verifyToken);


module.exports = adminRouter;