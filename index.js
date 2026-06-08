import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;


app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));



app.get("/", (req, res) => {

  res.render("index.ejs");

});



app.get("/create", (req, res) => {

  const randomInvoiceNumber =
    "INV-" + Math.floor(Math.random() * 1000000);

  res.render("create.ejs", {

    randomInvoiceNumber: randomInvoiceNumber

  });

});

app.post("/create", (req, res) => {

  let items = [];

  for (let i = 0; i < req.body.description.length; i++) {

    const qty = Number(req.body.qty[i]);
    const price = Number(req.body.price[i]);

    items.push({

      description: req.body.description[i],

      qty: qty,

      price: price,

      amount: qty * price

    });

  }


  let subtotal = 0;

  items.forEach((item) => {

    subtotal += item.amount;

  });

  const discount = Number(req.body.percentage) || 0;

  const discountAmount = subtotal * (discount / 100);

  const total = subtotal - discountAmount;


  const invoice = {

    customer: req.body.customer,

    phone: req.body.phone,

    address: req.body.address,

    email: req.body.email,

    invoiceNumber: "INV-" + Math.floor(Math.random() * 1000000),

    date: req.body.date,

    status: req.body.status,

    notes: req.body.notes,

    items: items,

    subtotal: subtotal,

    discount: discount,

    total: total

  };


  res.render("invoice.ejs", {

    invoice: invoice

  });

});


app.listen(port, () => {

  console.log(`Server running on port ${port}`);

});