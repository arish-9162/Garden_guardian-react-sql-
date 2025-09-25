var jwt = require('jsonwebtoken');
var secret_key = 'abcd#$%@12345678';
var db = require('../db.config');

var {Op}=require("sequelize");


var userController = {};
//model

var usermodel=db.user;
var cartModel=db.cart;
var seedModel=db.seed;
var orderModel=db.order;
var plantModel=db.plant;
var orderDetailModel=db.order_details;

userController.renderSignUpPage=(req,res)=>
{
    res.render('user/signup');
}
userController.registerUser = async (req, res) => {
    var {email} = req.body;
    var result = await usermodel.findAll({where: {email: email}});
    if (result.length == 0) {
        var {photo} = req.files;
        var server_path = `public/uploads/${photo.name}`;
        var db_path = `/uploads/${photo.name}`;
        photo.mv(server_path, async (error) => {
            if (error) {
                res.json({error: true, message: error.message});
            } else {
                try {
                    req.body.photo = db_path;
                    await usermodel.create(req.body);
                    res.json({error: false, message: "User added Successfully"});
                } catch (e) {
                    res.json({error: true, message: e.message});
                }
            }
        });
    } else {
        res.json({error: true, message: "User Already Exists"});
    }
}
userController.renderLoginPage=(req,res)=>
{
    res.render('user/login');
}
userController.loginUser = async (req, res) => {
    try {
        var {email, password} = req.body;
        var result = await usermodel.findAll({
            where:
                {
                    email: email,
                    password: password
                }
        });
        //console.log(result.length);
        if (result.length == 1) {
            //agar status active hai toh hi usersPic login  kr skta hai
            var result2 = await usermodel.findAll({where: {email: email, status: 'Active'}});
            //seedha result se status bhi nikal skte hai result[0].status krke
            if (result2.length > 0) {
                //console.log(result[0].email);
                var payload = {
                    id: result[0].id,
                    email: result[0].email,
                    name: result[0].first_name
                }
                var token = jwt.sign(payload, secret_key, {expiresIn: '1D'});
                // res.cookie('UserToken', token);
                res.json({error: false, message: "Login Successfull",token:token});
            } else {
                res.json({error: true, message: "User Blocked By Admin , Please Contact Admin To Unblock"});
            }
        } else {
            res.json({error: true, message: "Invalid Cridentails"});
        }
        // res.json({error:true,message:""});
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
userController.renderDashboard=(req,res)=>
{
    res.render('user/dashboard',{name:req.user.name});
}
userController.checkToken= (req,res)=>
{
    if(req.cookies.UserToken)
    {
        res.json({error:false});
    }
    else
    {
        res.json({error:true});
    }
}
userController.logoutUser = (req, res) => {
    res.clearCookie('UserToken');
    res.redirect('/user/login');
}
userController.renderProfile = (req, res) => {
    res.render('user/profile');
}
userController.showProfile = async (req, res) => {
    var {id} = req.user;
    var records = await usermodel.findAll({where: {id: id}});
    if (records.length > 0) {
        res.json({error: false, records: records});
    } else {
        res.json({error: true, records: []});
    }
}
userController.updateProfile = async (req, res) => {
    try {
        var {id} = req.params;

        var {photo} = req.files;
        var server_path = `public/uploads/${photo.name}`;
        var db_path = `/uploads/${photo.name}`;
        photo.mv(server_path, async (error) => {
            if (error) {
                res.json({error: true, message: error.message});
            } else {
                try {
                    req.body.photo = db_path;
                    await usermodel.update(req.body, {where: {id: id}});
                    res.json({error: false, message: "Details Updated Successfully"});
                } catch (e) {
                    res.json({error: true, message: e.message});
                }
            }
        });
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
userController.updateProfile2 = async (req, res) => {
    try {
        var {id} = req.params;
        await usermodel.update(req.body, {where: {id: id}});
        res.json({error: false, message: "Details Updated SuccessFully"});
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
userController.changePassword = async (req, res) => {
    res.render('user/changePassword');
}

userController.updatePassword = async (req, res) => {
    try {
        var {id} = req.user;
        var {password, new_password} = req.body;
        var records = await usermodel.findAll({where: {id: id, password: password}});
        if (records.length > 0) {
            await usermodel.update({password: new_password}, {where: {id: id}});
            //console.log(records);
            res.json({error: false, message: "Password Updated SuccessFully"});
        } else {
            res.json({error: true, message: "Invalid Password"});
        }
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}

userController.AddToCart = async (req, res) => {

    var userId = req.user.id;
    var plantId = req.body.plantId;
    try {
        var result = await cartModel.findAll({
            where: {
                userId: userId,
                plantId: plantId
            }
        });
        req.body.userId = userId;

        if (result.length == 0)
        {
            req.body.quantity = 1;
            await cartModel.create(req.body);
            res.json({error: false, message: "Item Added Successfully"})
        }
        else
        {
            res.json({error: true, message: "Item Already Present"})
        }
    }
    catch (e)
    {
        res.json({error: true, message: e.message});
    }

}
userController.renderViewCart = (req, res) => {
    res.render('user/cart');
}
userController.readCartData = async (req, res) => {
    try {
        var result = await cartModel.findAll({
            where: {userId: req.user.id},
            include: [
                {
                    model: plantModel,
                    attributes: ['name', 'photo', 'price'] //konse course ke column chahiye
                }
            ]
        });
        res.json({error: false, result: result});
    } catch (e) {
        res.json({error: true, message: e.message,result:[]});
    }
}
userController.deleteCartItem = async (req, res) => {
    try {
        var {id} = req.params; //dynamic parameter hai usko get krne ke liye req.params
        var userId = req.user.id;
        var record = await cartModel.destroy({where: {plantId: id, userId: userId}});
        res.json({error: false, message: "Data Deleted SuccessFully"});
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
userController.updateQuantity = async (req, res) => {
    try {
        var {id} = req.params;
        await cartModel.update(req.body, {where: {id: id}});
        res.json({error: false, message: "Details Updated SuccessFully"});
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}

userController.renderCheckout=(req,res)=>
{
    res.render("user/checkout");
}

userController.placeOrder=async (req,res)=>
{
    try {
        var id = req.user.id;
        req.body.userId = id;
        await orderModel.create(req.body);
        res.json({error:false,message:"Order Placed"});
    }
    catch (e) {
        res.json({error:true,message:e.message});
    }
}
userController.renderViewOrder=(req,res)=>
{
    res.render('user/vieworder');
}
userController.fetchOrders=async (req,res)=>
{
    try
    {
        var {id}=req.user;
        var records=await orderModel.findAll({where:{userId:id}});
        res.json({error:false,records:records});
    }
    catch(e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
userController.addOrderDetails=async (req,res)=>
{
    try {
        await orderDetailModel.create(req.body);
        res.json({error:false,message:"Order Placed"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
userController.emptyCart=async (req,res)=>
{
    try
    {
        var {id}=req.user;
        await cartModel.destroy({where:{userId:id}});
        res.json({error:false,message:"success"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
userController.thankyou= (req,res)=>
{
    res.render('user/thankyou');
}

userController.RenderMyOrderPage= (req,res)=>
{
    res.render('user/myorders');
}

userController.fetchOrderDetail=async (req,res)=>
{
    try
    {
        var {id}=req.params;

        var records=await orderDetailModel.findAll({where:{orderId:id},
            include:[
                {
                    model:plantModel,
                    attributes:['id','name','photo','price']
                }
            ]
        });
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,message:e.message,records:[]})
    }
}
userController.verifyToken = (req, res) => {
    const token = req.headers.authorization.split(" ")[1]

    if (token) {
        try {
            let userData = jwt.verify(token, secret_key); // Verify Token
            res.json({error: false, message: 'Authorized', userData: userData});
        } catch (error) {
            res.json({error: true, message: 'Unauthorized'});
        }
    } else 
    {
        res.json({error: true, message: 'Unauthorized'});
    }
}
module.exports = userController;