import { eq } from "drizzle-orm";
import db from "../../db/index.js";
import { usersTable } from "../../db/schemas/user.js";
import { issueJWT } from "./passport-conf/auth.js";
import bcrypt from "bcryptjs";

export default class AuthService {
  async signup(email, password, phone) {
    const [existingUser] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (existingUser) {
      return existingUser;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await db.insert(usersTable).values({
      email,
      phone,
      password: hashedPassword,
    });

    const [newUser] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    return newUser;
  }

  async login(user) {
    const token = issueJWT(user);
    return token;
  }
}
