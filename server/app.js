const express = require('express');
const { getMenu } = require('./data');

const app = express();
app.use(express.json());

const menu = getMenu();
const orders = [];
let nextOrderId = 1;

app.get('/api/menu', (req, res) => {
  const veg = req.query.veg;
  if (veg === 'true') {
    return res.json(menu.filter((dish) => dish.isVeg));
  }
  return res.json(menu);
});

app.get('/api/orders', (req, res) => {
  return res.json(orders);
});

app.post('/api/orders', (req, res) => {
  const { dishId, quantity } = req.body;
  if(!Number.isInteger(quantity)|| quantity <1 || quantity>10){
    return res.status(400).json({error: 'Quantity must be  an dinteger between 1 and 10.'});
  }


  const dish = menu.find((item) => item.id === Number(dishId));
  if(!dish){
    return res.status(404).json({error:'Dish not found.'});
  }

  const order = {
    id: nextOrderId++,
    dishId:dish.id,
    quantity,
    total: dish.price * quantity
  };
  orders.push(order);
  return res.status(201).json(order);
});

module.exports = app;
