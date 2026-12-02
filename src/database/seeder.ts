import "dotenv/config";

import { drizzle } from "drizzle-orm/node-postgres";
import { reset } from "drizzle-seed";
import { Pool } from "pg";

import { loadDatabaseConfig } from "@/configs/database.config";
import { studentsData } from "@/database/fixtures/initial.fixture";
import * as schemas from "@/database/schema";
import { createSslOptions } from "@/utils/database.util";

const configDatabase = () => {
  const config = loadDatabaseConfig();

  const pool = new Pool({
    host: config.host,
    port: config.port,
    user: config.username,
    password: config.password,
    database: config.database,
    ssl: createSslOptions(config),
  });

  return { db: drizzle({ client: pool }), pool };
};

const main = async () => {
  const { db, pool } = configDatabase();

  try {
    await reset(db, schemas);

    for (let index = 0; index < studentsData.length; index++) {
      const student = studentsData[index];
      const [user] = await db
        .insert(schemas.students)
        .values(student.data)
        .returning();

      const course = student.courses;
      await db
        .insert(schemas.courses)
        .values(
          course.map(({ name }) => ({
            name,
            studentId: user.id,
          })),
        )
        .returning();
    }
  } finally {
    await pool.end();
  }
};

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
