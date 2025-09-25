var connection=require("../connection");
//getting the model for inserting the data
var db=require("../db.config");
const e = require("express");

var adminController={};
//to use in operator
var {Op}=require("sequelize");
var jwt=require('jsonwebtoken');
//for email sending
var nodemailer = require('nodemailer');

var secret_key='abcd#$%@12345678';

//models
var AdminModel=db.admin;
var categoryModel=db.category;
var plantModel=db.plant;
var plantCareModel=db.care_instruction;
var problemModel=db.problem;
var seedModel=db.seed;
var orderModel=db.order;
var orderdetailModel=db.order_details;


adminController.loginPage=(req,res)=>
{
    res.render('admin/login');
}
adminController.loginAdmin=async (req,res)=>
{
    try
    {
        var {email, password} = req.body;
        var result=await AdminModel.findAll({
            where:
                {
                    email:email,
                    password:password
                }
        });
        //console.log(result.length);
        if(result.length>0)
        {
            var payload={
                id:result[0].id,
                email:result[0].email,
                name:result[0].name,
                type:result[0].type
            }
            var token=jwt.sign(payload,secret_key,{expiresIn:'1D'});
            // res.cookie('AdminToken',token);
            res.json({error:false,message:"Login Successful",token:token});
        }
        else
        {
            res.json({error: true, message: "Wrong Email or Password"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.renderDashboard=(req,res)=>
{
    res.render('admin/dashboard');
}

adminController.renderManageCategory=(req,res)=>
{
    res.render("admin/manage_category");
}
adminController.addCategory=async (req,res)=>
{
    console.log("category function")
    var {name} = req.body;
    var result = await categoryModel.findAll({where: {name: name}});
    if (result.length == 0) {
        var {photo} = req.files;
        var server_path = `public/uploads/${photo.name}`;
        var db_path = `/uploads/${photo.name}`;
        photo.mv(server_path, async (error) => {
            if (error) {
                res.json({error: true, message: error.message});
            }
            else {
                try {
                    req.body.photo = db_path;
                    await categoryModel.create(req.body);
                    res.json({error: false, message: "Category Created Successfully"});
                } catch (e) {
                    res.json({error: true, message: e.message});
                }
            }
        });
    } else {
        res.json({error: true, message: "Category Already Exists"});
    }
}
adminController.viewCategory=async (req,res)=>
{
    try
    {
        var records = await categoryModel.findAll();
        //console.log(records);
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.deleteCategory=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        await categoryModel.destroy({where:{id:id}});
        res.json({error:false,message:"Data Deleted SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.renderPlantPage=(req,res)=>
{
    res.render('admin/manage_plant');
}
adminController.addPlant=async (req,res)=>
{
    try
    {
        var {name} = req.body;
        var result = await plantModel.findAll({where: {name: name}});
        if (result.length == 0)
        {
            var {photo} = req.files;
            var server_path = `public/uploads/${photo.name}`;
            var db_path = `/uploads/${photo.name}`;
            photo.mv(server_path, async (error) => {
                if (error)
                {
                    res.json({error: true, message: error.message});
                }
                else
                {
                    req.body.photo = db_path;
                    await plantModel.create(req.body);
                    res.json({error: false, message: "Plant Created Successfully"});
                }
            });
        }
        else
        {
            res.json({error: true, message: "Plant Already Exists"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.viewPlant=async (req,res)=>
{
    try
    {
        var records = await plantModel.findAll();
        //console.log(records);
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.deletePlant=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        await plantModel.destroy({where:{id:id}});
        res.json({error:false,message:"Data Deleted SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.renderCareInstruction=(req,res)=>
{
    res.render('admin/manage_care_instruction');
}
adminController.addPlantInstruction=async (req,res)=>
{
    try
    {
        var {plantId} = req.body;
        // var result = await plantCareModel.findAll({where: {plantId: plantId}});
        // if (result.length == 0)
        // {
            await plantCareModel.create(req.body);
            res.json({error: false, message: "PlantCare Added SuccessFully"});
        // }
        // else
        // {
        //     res.json({error: true, message: "PlantCare Already Exists"});
        // }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.viewInstruction=async (req,res)=>
{
    try
    {
        var records = await plantCareModel.findAll({
            include:[{
                model:plantModel,
                attributes:['name']
            }]
        });
        //console.log(records);
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.deleteCareInstruction=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        await plantCareModel.destroy({where:{id:id}});
        res.json({error:false,message:"Data Deleted SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.renderManageProblem=(req,res)=>
{
    res.render('admin/manage_problems');
}

adminController.addProblem=async (req,res)=>
{
    try
    {
        var {plantId} = req.body;
        // var result = await problemModel.findAll({where: {plantId: plantId}});
        // if (result.length == 0)
        // {
            await problemModel.create(req.body);
            res.json({error: false, message: "Problem Added SuccessFully"});
        // }
        // else
        // {
        //     res.json({error: true, message: "Problem Already Exists"});
        // }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.viewProblem=async (req,res)=>
{
    try
    {
        var records = await problemModel.findAll({
            include:[{
                model:plantModel,
                attributes:['name']
            }]
        });
        //console.log(records);
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.deleteProblem=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        await problemModel.destroy({where:{id:id}});
        res.json({error:false,message:"Data Deleted SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
//change password
adminController.changePassword=async (req,res)=>
{
    res.render('admin/changePassword');
}
adminController.updatePassword=async (req,res)=>
{
    try
    {
        var {id}=req.admin;
        var {password,new_password}=req.body;
        var records=await AdminModel.findAll({where:{id:id,password:password}});
        if(records.length>0)
        {
            await AdminModel.update({password:new_password}, {where: {id: id}});
            //console.log(records);
            res.json({error: false, message: "Password Updated SuccessFully"});
        }
        else
        {
            res.json({error:true,message:"Invalid Password"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.logout=(req,res)=>
{
    res.clearCookie('AdminToken');
    res.redirect('/admin/login');
}
adminController.ManageSeedpage=(req,res)=>
{
    res.render('admin/manage_seeds');
}
adminController.addSeed=async (req,res)=>
{
    try
    {
        var {name} = req.body;
        var result = await seedModel.findAll({where: {name: name}});
        if (result.length == 0)
        {
            var {photo} = req.files;
            var server_path = `public/uploads/${photo.name}`;
            var db_path = `/uploads/${photo.name}`;
            photo.mv(server_path, async (error) => {
                if (error)
                {
                    res.json({error: true, message: error.message});
                }
                else
                {
                    req.body.photo = db_path;
                    await seedModel.create(req.body);
                    res.json({error: false, message: "Seed Added Successfully"});
                }
            });
        }
        else
        {
            res.json({error: true, message: "Seed Already Exists"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.viewSeeds=async (req,res)=>
{
    try
    {
        var records = await seedModel.findAll();
        //console.log(records);
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.deleteSeeds=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        await seedModel.destroy({where:{id:id}});
        res.json({error:false,message:"Data Deleted SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}

adminController.renderViewPendingAppointment=(req,res)=>
{
    res.render('admin/viewpending_orders');
}
adminController.fetchPendingOrders=async (req,res)=>
{
    try
    {
        var records=await orderModel.findAll({where:{status:'Pending'}});
        res.json({error:false,records:records});
    }
    catch(e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
adminController.fetchPendingOrderDetail=async (req,res)=>
{
    try
    {
        var id=req.params.id;
        var records=await orderdetailModel.findAll({
            where:{orderId:id},
            include:[
                {
                    model:plantModel,
                    attributes:['name','photo','price']
                }
            ]
        });
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.updatePendingOrderDetail=async (req,res)=>
{
    try
    {
        var id=req.params.id;
        await orderModel.update(req.body,{where:{id:id}});
        res.json({error:false,message:"Order Status Updated SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}

//send email
adminController.sendEmail = async (req, res) => {
    try {
        var {email,status,orderId,name} = req.body;
        var transporter = nodemailer.createTransport({
            service: 'gmail', // You can use other services like Outlook, Yahoo, etc.
            auth: {
                user: 'dummymail2003s@gmail.com', // Your email address
                pass: 'uevludqlpergxtje', // uevludqlpergxtje
            },
        });
        // Email options
        const mailOptions = {
            from: 'dummymail2003s@gmail.com', // Sender's email
            to: email, // Receiver's email
            subject: 'Subject: Your Order Has Been '+status+'🚚',
            // text: 'This is a test email sent using Nodemailer.',
            html: `<h1>Dear ${name}</h1>
We are delighted to inform you that your Appointment with AppointmentId:${orderId} has been successfully ${status} If you have any questions or need further assistance, feel free to contact our support team. Thank you for shopping with us—we appreciate your trust and look forward to serving you again!
<h4>
Best regards,</h4>
<h4>
Garden Gaurdian
</h4>`, // HTML body

        };

        // Send the email
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                //console.log('Error occurred:', error);
                res.json({error: true, message: error.message});
            } else {
                //console.log('Email sent:', info.response);
                res.json({error:false, message: "E-Mail Sent Successfully"});
            }
        });
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}

adminController.renderViewApprovedAppointment=(req,res)=>
{
    res.render('admin/viewapproved_orders');
}
adminController.fetchApprovedOrders=async (req,res)=>
{
    try
    {
        var records=await orderModel.findAll({where:{status:'SHIPPED'}});
        res.json({error:false,records:records});
    }
    catch(e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
adminController.updateApprovedAppDetail=async (req,res)=>
{
    try
    {
        var id=req.params.id;
        await orderModel.update(req.body,{where:{id:id}});
        res.json({error:false,message:"Order Status Updated SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.renderViewCancelledAppointment=(req,res)=>
{
    res.render('admin/viewcancelled_orders');
}
adminController.renderViewCompletedAppointment=(req,res)=>
{
    res.render('admin/viewcompleted_orders');
}
adminController.fetchCancelledOrders=async (req,res)=>
{
    try
    {
        var records=await orderModel.findAll({where:{status:'CANCELLED'}});
        res.json({error:false,records:records});
    }
    catch(e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
adminController.fetchCompletedOrders=async (req,res)=>
{
    try
    {
        var records=await orderModel.findAll({where:{status:'COMPLETED'}});
        res.json({error:false,records:records});
    }
    catch(e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}



adminController.verifyToken = (req, res) => {
    console.log("hello");
    
    const token = req.headers.authorization.split(" ")[1]

    if (token) {
        try {
            let adminData = jwt.verify(token, secret_key); // Verify Token
            res.json({error: false, message: 'Authorized', adminData: adminData});
        } catch (error) {
            res.json({error: true, message: 'Unauthorized'});
        }
    } else 
    {
        res.json({error: true, message: 'Unauthorized'});
    }
}



module.exports = adminController;
