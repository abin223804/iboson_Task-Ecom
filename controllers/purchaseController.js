import Purchase from "../models/Purchase.js";
import User from "../models/User.js";
import Product from "../models/Product.js";

export const createPurchase = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ error: "Product not found" });

    if (product.stock < quantity) {
      return res.status(400).json({ error: "Insufficient stock" });
    }

    product.stock -= quantity;
    await product.save();

    const purchase = new Purchase({ userId, productId, quantity });
    await purchase.save();

    res.status(201).json(purchase);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getPurchases = async (req, res) => {
  const purchases = await Purchase.find()
    .populate("userId", "name email")
    .populate("productId", "name price");

  res.json(purchases);
};

export const getPurchaseById = async (req, res) => {
  try {
    const purchase = await Purchase.findById(req.params.id)
      .populate("userId", "name email")
      .populate("productId", "name price");

    if (!purchase) {
      return res.status(404).json({ error: "Purchase not found" });
    }

    res.json(purchase);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const updatePurchase = async (req, res) => {
  try {
    const purchase = await Purchase.findById(req.params.id);
    if (!purchase) {
      return res.status(404).json({ error: "Purchase not found" });
    }

    const { quantity } = req.body;

    if (quantity !== undefined) {
      const product = await Product.findById(purchase.productId);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      const stockChange = quantity - purchase.quantity;

      if (product.stock < stockChange) {
        return res.status(400).json({
          error: "Insufficient stock for update",
        });
      }

      product.stock -= stockChange;
      await product.save();

      purchase.quantity = quantity;
    }

    await purchase.save();
    res.json(purchase);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const deletePurchase = async (req, res) => {
  try {
    const purchase = await Purchase.findByIdAndDelete(req.params.id);
    if (!purchase) {
      return res.status(404).json({ error: "Purchase not found" });
    }

    const product = await Product.findById(purchase.productId);

    if (product) {
      product.stock += purchase.quantity;
      await product.save();
    }

    res.json({ message: "Purchase deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
