const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const coupons = {
  SAVE10: 10,
  SAVE20: 20,
  WELCOME: 15
};

app.post("/apply-coupon", (req, res) => {
  const { price, code } = req.body;

  if (coupons[code]) {
    const discount = coupons[code];
    const discountAmount = (price * discount) / 100;
    const finalPrice = price - discountAmount;

    res.json({
      success: true,
      discount: discount,
      finalPrice: finalPrice
    });
  } else {
    res.json({
      success: false,
      message: "Invalid Coupon"
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});