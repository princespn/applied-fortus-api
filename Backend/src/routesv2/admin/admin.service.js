import { eq } from "drizzle-orm";
import db from "../../db/index.js";
import {
  autoPolicyTable,
  autoQuoteTable,
  usersTable,
} from "../../db/schemas/index.js";

export default class AdminService {
  /**
   * if the pageNo and noUsers is present it will send only requried no of
   * users else it will send all the users from db
   */
  async getUsers(pageSize, pageNo) {
    if (pageSize && pageNo) {
      const offset = (page - 1) * pageSize;
      const users = await db
        .select()
        .from(usersTable)
        .limit(pageSize)
        .offset(offset);
      return users;
    }

    const users = await db.select().from(usersTable);
    return users;
  }
  async getUserById(userId) {
    const user = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, userId));
    return user;
  }

  /**
   * if the pageNo and noOfQuotes is present it will send only requried no of
   * users else it will send all the users from db
   */
  async getQuotes(pageSize, pageNo) {
    if (pageSize && pageNo) {
      const offset = (page - 1) * pageSize;
      const quotes = await db.query.autoQuoteTable.findMany({
        limit: pageSize,
        offset,
        with: {
          vehicles: true,
          vehLinks: true,
          drivers: {
            with: {
              licence: true,
              insurancesCancellations: true,
              licencesSuspensions: true,
              accidents: true,
              trafficTikets: true,
            },
          },
          discounts: true,
          documents: true,
          policiesDocument: true,
          quoteResponses: true,
          user: true,
        },
      });
      return quotes;
    }

    const quotes = await db.query.quotesTable.findMany({
      with: {
        vehicles: true,
        vehLinks: true,
        drivers: {
          with: {
            licence: true,
            insurancesCancellations: true,
            licencesSuspensions: true,
            accidents: true,
            trafficTikets: true,
          },
        },
        discounts: true,
        documents: true,
        policiesDocument: true,
        quoteResponses: true,
        user: true,
      },
    });

    return quotes;
  }

  async getQuotesById(quoteId) {
    const [quote] = await db.query.autoQuoteTable.findMany({
      where: eq(autoQuoteTable.id, quoteId),
      with: {
        vehicles: {
          with: {
            vehicleData: true,
          },
        },
        vehLinks: true,
        drivers: {
          with: {
            licence: true,
            insurancesCancellations: true,
            licencesSuspensions: true,
            accidents: true,
            trafficTikets: true,
          },
        },
        discount: true,
        documents: true,
        policiesDocument: true,
        quoteResponses: true,
        user: true,
      },
    });
    return quote;
  }

  async uploadPolicy(quoteId) {
    await db.insert(autoPolicyTable).values({});
  }
}
