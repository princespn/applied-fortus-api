import { v4 as uuidv4 } from "uuid";
import AuthService from "../auth/auth.service.js";
import db from "../../db/index.js";
import ApiError from "../../error/ApiError.js";
import AdminService from "../admin/admin.service.js";
import getAvivaQuote from "./carriers/aviva.js";
import getIntactQuote from "./carriers/intact.js";
import {
  autoAccidentsTable,
  autoDiscountsTable,
  autoDriverLicencesTable,
  autoDriverTable,
  autoInsuranceCancellationsTable,
  autoLicenceSuspensionsTable,
  autoQuoteResponseTable,
  autoQuoteTable,
  autoTrafficsTicketsTable,
  vehicleTable,
  vehLinkTable,
} from "../../db/schemas/auto-quote.js";
import getSgiQuote from "./carriers/sgi.js";
import { parseQuoteResponse } from "../../utils/quote-response-process.js";

export default class GenrateAutoQuoteService {
  async genrateAutoQuote(quote) {
    console.log({ quote });

    //create user from the quote data(email,password,phone)
    //generate password;
    const password = this.genratePassword();
    const authService = new AuthService();
    const user = await authService.signup(quote.email, password, quote.phone);

    //save top level quote
    //add user id to the quote
    quote.userId = user.id;
    const [quoteId] = await db
      .insert(autoQuoteTable)
      .values(quote)
      .$returningId();

    if (!quoteId.id)
      throw new ApiError(
        "Something wrong in saving quote.",
        500,
        "/save-quote"
      );

    //save rest of the quote with relations

    //save vehicle related the quote
    //add quote id to all the vehicels
    if (!quote.vehicles || quote.vehicles.length == 0)
      throw new ApiError("You need atleast one vehicle.", 400, "/save-quote");

    for (const [vIndex, vehicle] of quote.vehicles.entries()) {
      vehicle.quoteId = quoteId.id;
    }

    const vehiclesIds = await db
      .insert(vehicleTable)
      .values(quote.vehicles)
      .$returningId();

    if (!vehiclesIds[0].id)
      throw new ApiError(
        "Something wrong in saving vehicle.",
        500,
        "/save-quote"
      );

    //save drivers
    if (!quote.drivers || quote.drivers.length == 0)
      throw new ApiError("You need atleast one driver.", 400, "/save-quote");

    //add quote id to all the drivers
    quote.drivers.forEach((driver) => (driver.quoteId = quoteId.id));

    const driversIds = await db
      .insert(autoDriverTable)
      .values(quote.drivers)
      .$returningId();

    if (!driversIds[0].id)
      throw new ApiError(
        "Something wrong in saving drivers.",
        500,
        "/save-quote"
      );

    //insert driver related stuff
    for (const [index, driver] of quote.drivers.entries()) {
      const driverId = driversIds[index].id;

      driver.licence.driverId = driverId;

      // always insert licence first
      await db.insert(autoDriverLicencesTable).values(driver.licence);

      const dbTransactions = [];

      if (driver.insurancesCancellations?.length) {
        driver.insurancesCancellations.forEach((c) => (c.driverId = driverId));
        dbTransactions.push(
          db
            .insert(autoInsuranceCancellationsTable)
            .values(driver.insurancesCancellations)
        );
      }

      if (driver.licencesSuspensions?.length) {
        driver.licencesSuspensions.forEach((s) => (s.driverId = driverId));
        dbTransactions.push(
          db
            .insert(autoLicenceSuspensionsTable)
            .values(driver.licencesSuspensions)
        );
      }

      if (driver.accidents?.length) {
        driver.accidents.forEach((a) => (a.driverId = driverId));
        dbTransactions.push(
          db.insert(autoAccidentsTable).values(driver.accidents)
        );
      }

      if (driver.trafficTickets?.length) {
        driver.trafficTickets.forEach((t) => (t.driverId = driverId));
        dbTransactions.push(
          db.insert(autoTrafficsTicketsTable).values(driver.trafficTickets)
        );
      }

      if (dbTransactions.length) {
        await Promise.all(dbTransactions);
      }
    }

    //insert discount table
    quote.discounts.quoteId = quoteId.id;
    await db.insert(autoDiscountsTable).values(quote.discounts);

    //insert vehLink table
    for (const [vIndex, vehicle] of quote.vehicles.entries()) {
      //find related drivers
      const vehLinks = [];
      const fId = vehicle.fId;

      for (const [dIndex, driver] of quote.drivers.entries()) {
        if (driver.fVehId === fId) {
          vehLinks.push({
            link: driver.link,
            quoteId: quoteId.id,
            driverId: driversIds[dIndex].id,
            vehicleId: vehiclesIds[vIndex].id,
          });
        }
      }

      if (vehLinks.length > 0) {
        await db.insert(vehLinkTable).values(vehLinks);
      }
    }

    //get the inserted quote
    const adminService = new AdminService();

    const insertedQuote = await adminService.getQuotesById(quoteId.id);

    //fetch the quote from various providers
    const aviaQuote = await getAvivaQuote(insertedQuote);
    const halQuote = await getIntactQuote(insertedQuote);
    // const sgiquote = await getSgiQuote(insertedQuote);

    const avivResponse = parseQuoteResponse(quoteId.id, aviaQuote);
    const halResponse = parseQuoteResponse(quoteId.id, halQuote);

    await db.insert(autoQuoteResponseTable).values([avivResponse, halResponse]);

    //send email including the quotes

    //save the result from various providers with relation to quote
    //return the from various providers

    return [avivResponse, halResponse];
  }

  genratePassword(length = 6) {
    return uuidv4().replace(/-/g, "").slice(0, length);
  }
}
