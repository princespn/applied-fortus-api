import express from "express";
import AutoService from "./auto.service.js";
import ApiError from "../../error/ApiError.js";
import GenrateAutoQuoteService from "./get-qoute.service.js";

const router = express.Router();

const autoService = new AutoService();
/**
 * Base on the qurry parameters passed data will be returned
 *
 */
router.get("/get-vehicles-data", async (req, res) => {
  const year = req.query.year;
  const maker = req.query.maker;
  const model = req.query.model;

  if (year && maker && model) {
    const carDetails = await autoService.getSelectedVehicle(year, maker, model);
    res.status(200).json(carDetails);
    return;
  }

  if (year && maker) {
    const models = await autoService.getDistintModelForVehicleMaker(
      year,
      maker
    );
    res.status(200).json(models);
    return;
  }

  if (year) {
    const makers = await autoService.getDistintMakerForVehicles(year);
    res.status(200).json(makers);
    return;
  }

  const years = await autoService.getDistintYearForVehicles();
  res.status(200).json(years);
});

router.post("/genrate-auto-quote", async (req, res) => {
  const quoteDetails = req.body;
  const genrateAutoQuoteService = new GenrateAutoQuoteService();
  const quotesRes =
    await genrateAutoQuoteService.genrateAutoQuote(quoteDetails);
  res.status(200).json(quotesRes);
});

router.get("/verify-postal-code/:code", async (req, res) => {
  const postalCode = req.params.code;

  if (!postalCode)
    throw new ApiError(
      "Postal Code is empty",
      400,
      "/verify-postal-code/:code"
    );
  const address = await autoService.getAddressByPostCode(postalCode);
  res.status(200).json(address);
});

export default router;
