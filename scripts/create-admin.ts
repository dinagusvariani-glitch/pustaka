import bcrypt from "bcryptjs";
import db from "../lib/db";

async function main() {
  const password = await bcrypt.hash("Admin123!", 12);
  await db.execute(
    `INSERT INTO users (nama, username, email, password, role)
     VALUES (?, ?, ?, ?, ?)`,
    ["Administrator", "admin", "admin@pustaka.test", password, "admin"]
  );
  console.log("Admin berhasil dibuat");
  await db.end();
}

main().catch(console.error);
