import { eq } from "drizzle-orm";
import db from "../../db/index.js";
import { autoDocumentsTable, usersTable } from "../../db/schemas/index.js";
import bcrypt from "bcryptjs";

export default class UserService {
  async getUserById(userId) {
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, userId));

    return user;
  }

  async updateUserDetails(userId, userDetails) {
    let detailsChangedUserId;
    if (userDetails.password) {
      const hasedPassword = await bcrypt.hash(userDetails.password, 10);
      detailsChangedUserId = await db
        .update(usersTable)
        .set({ ...userDetails, role: "USER", password: hasedPassword })
        .where(eq(usersTable.id, userId));
    } else {
      detailsChangedUserId = await db
        .update(usersTable)
        .set({ ...userDetails, role: "USER" })
        .where(eq(usersTable.id, userId));
    }

    return detailsChangedUserId;
  }

  async getAllLogedInUserQuote(userId, noOfOquote, pageNo) {
    if (noOfOquote && pageNo) {
      const offset = (pageNo - 1) * noOfOquote;
      //if present use page
      return await db.query.autoQuoteTable.findMany({
        where: eq(quotesTable.userId, userId),
        limit: noOfOquote,
        offset,
        with: {
          vehicles: true,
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
    }

    const quotes = await db.query.autoQuoteTable.findMany({
      where: eq(quotesTable.userId, userId),
      with: {
        vehicles: true,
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
  async saveDocument(quoteId, userId, userRole, filepath, originalName) {
    const res = await db.insert(autoDocumentsTable).values({
      originalName: originalName,
      url: filepath,
      uploaderRole: userRole,
      uploadedBy: userId,
      quoteId: quoteId,
    });

    return res;
  }

  async getDocuments(quoteId) {
    const res = await db
      .select()
      .from(autoDocumentsTable)
      .where(eq(autoDocumentsTable.quoteId, quoteId));

    return res;
  }
}
