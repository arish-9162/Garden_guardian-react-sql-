var indexController = {};
var db = require("../db.config");
const jwt = require("jsonwebtoken");

var nodemailer = require('nodemailer');
var plantModel=db.plant;
var categoryModel=db.category;
var plantCareModel=db.care_instruction;
var problemModel=db.problem;
var seedModel=db.seed;

indexController.renderIndexPage=(req,res)=>
{
    res.render("index")
}
indexController.renderAboutPage= (req,res)=>
{
    res.render('about');
}
indexController.renderContactPage= (req,res)=>
{
    res.render('contact');
}
indexController.fetchPlants=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        var records;
        if(id=='all')
        {
            records=await plantModel.findAll();
            res.json({records:records});
        }
        else {
            records=await plantModel.findAll({where:{categoryId:id}});
            res.json({records:records});
        }

    }
    catch (e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
indexController.fetchCategory=async (req,res)=>
{
    try
    {
        records=await categoryModel.findAll();
        res.json({error:false,records:records});
    }
    catch (e) {
        res.json({error:true,message:e.message,records:[]});
    }
}
indexController.fetchPlantDetail=async (req,res)=>
{
    var {id}=req.params;
    var records=await plantModel.findAll({where:{id:id}});
    res.json({records:records});
}
indexController.viewInstruction=async (req,res)=>
{
    try
    {
        var{id}=req.params;
        var records = await plantCareModel.findAll({
            where:{plantId:id},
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
indexController.viewProblem=async (req,res)=>
{
    try
    {
        var{id}=req.params;
        var records = await problemModel.findAll({
            where:{plantId:id},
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
indexController.rendershopseeds = (req, res) => {
    res.render('shopseeds');
}
indexController.viewSeeds=async (req,res)=>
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
indexController.searchPlant=async(req,res)=>
{
    try
    {
        var {name}=req.body;
        var records = await plantModel.findAll({where:{name:name}});

        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
indexController.searchProblem=async(req,res)=>
{
    try
    {
        var {issue}=req.body;
        var records = await problemModel.findAll({where:{issue:issue},
        include:[
            {
                model:plantModel,
                attributes:['name','description','price','photo','categoryId','createdAt']
            }
        ]});

        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
indexController.renderProblemPage = (req, res) => {
    res.render('problemPage');
}
indexController.viewAllProblem=async (req,res)=>
{
    try
    {
        var{id}=req.params;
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
module.exports = indexController;