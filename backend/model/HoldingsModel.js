const {model} = require("mongoose"); // require model from mongoose

const { HoldingsSchema} = require('../schemas/HoldingsSchema');
const HoldingsModel = new model("holding" , HoldingsSchema);
// holding --> is a collection name of holdingSchema


module.exports = {HoldingsModel};