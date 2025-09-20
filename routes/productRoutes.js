const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productController');
const ensureAuth = require('../middleware/ensureAuth');

/**
 * @openapi
 * /products:
 *   get:
 *     description: Get products list
 */
router.get('/', ctrl.list);
router.get('/add', ensureAuth, ctrl.addForm);
router.post('/add', ensureAuth, ctrl.add);
router.get('/edit/:id', ensureAuth, ctrl.editForm);
router.post('/edit/:id', ensureAuth, ctrl.update);
router.get('/delete/:id', ensureAuth, ctrl.delete);

module.exports = router;
