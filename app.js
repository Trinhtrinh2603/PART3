require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const cookieParser = require('cookie-parser');
const expressLayouts = require('express-ejs-layouts');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const authRoutes = require('./routes/authRoutes');
const supplierRoutes = require('./routes/supplierRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname,'public')));

// views
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname,'views'));
app.use(expressLayouts);
app.set('layout','layout');

// session
const mongoUrl = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shopapp';
app.use(session({
  secret: process.env.SESSION_SECRET || 'secretkey',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl }),
  cookie: { maxAge: 1000*60*60*24 }
}));

// routes
app.use('/', authRoutes);
app.use('/suppliers', supplierRoutes);
app.use('/products', productRoutes);

// swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// home route
const Product = require('./models/Product');
const Supplier = require('./models/Supplier');
app.get('/', async (req,res)=>{
  const suppliers = await Supplier.find();
  const q = req.query.q || '';
  const supplierFilter = req.query.supplier || '';
  const filter = {};
  if(q) filter.name = { $regex: q, $options: 'i' };
  if(supplierFilter) filter.supplierId = supplierFilter;
  const products = await Product.find(filter).populate('supplierId');
  res.render('home',{ title:'Home', user: req.session.userId ? { id: req.session.userId, username: req.session.username } : null, suppliers, products, q, supplier: supplierFilter });
});

// connect db + start
mongoose.connect(process.env.MONGO_URI || mongoUrl)
  .then(()=> {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, ()=> console.log(`Server running at http://localhost:${PORT}`));
  })
  .catch(err=> console.error(err));
