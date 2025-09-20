const Supplier = require('../models/Supplier');

exports.list = async (req,res)=>{
  const suppliers = await Supplier.find().sort({ createdAt:-1 });
  res.render('suppliers/index',{ title:'Suppliers', suppliers });
};

exports.addForm = (req,res)=> res.render('suppliers/form',{ title:'Add Supplier', supplier:{} });

exports.add = async (req,res)=>{
  await Supplier.create(req.body);
  res.redirect('/suppliers');
};

exports.editForm = async (req,res)=>{
  const supplier = await Supplier.findById(req.params.id);
  res.render('suppliers/form',{ title:'Edit Supplier', supplier });
};

exports.update = async (req,res)=>{
  await Supplier.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/suppliers');
};

exports.delete = async (req,res)=>{
  await Supplier.findByIdAndDelete(req.params.id);
  res.redirect('/suppliers');
};
