const User = require("../models/User");

exports.addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({
        message: "Product ID is required",
      });
    }

    const user = await User.findById(req.user._id);

    const alreadyExists = user.wishlist.some(
      (item) => item.toString() === productId
    );

    if (alreadyExists) {
      return res.status(400).json({
        message: "Product already in wishlist",
      });
    }

    user.wishlist.push(productId);
    await user.save();

    const updatedUser = await User.findById(req.user._id).populate("wishlist");

    res.status(200).json({
      message: "Added to wishlist",
      wishlist: updatedUser.wishlist,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding to wishlist",
      error: error.message,
    });
  }
};

exports.getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("wishlist");

    res.status(200).json({
      wishlist: user.wishlist || [],
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching wishlist",
      error: error.message,
    });
  }
};

exports.removeWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    user.wishlist = user.wishlist.filter(
      (item) => item.toString() !== req.params.id
    );

    await user.save();

    const updatedUser = await User.findById(req.user._id).populate("wishlist");

    res.status(200).json({
      message: "Removed from wishlist",
      wishlist: updatedUser.wishlist,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error removing wishlist",
      error: error.message,
    });
  }
};