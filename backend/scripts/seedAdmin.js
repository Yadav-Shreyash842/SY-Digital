require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });
const mongoose = require("mongoose");
const connectDB = require("../src/database/connection");
const User = require("../src/models/User");
const hashPassword = require("../src/utils/hashPassword");

/**
 * Upsert the configured admin user so seeding is idempotent and sets the
 * configured password and verified admin role.
 */
async function seedAdmin() {
  const email = (process.env.SEED_ADMIN_EMAIL || "").trim().toLowerCase();
  const password = (process.env.SEED_ADMIN_PASSWORD || "").trim();
  const firstName = process.env.SEED_ADMIN_FIRST_NAME || "SY";
  const lastName = process.env.SEED_ADMIN_LAST_NAME || "Admin";

  if (!email || !password) {
    throw new Error("SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD environment variables are required.");
  }

  const hashedPassword = await hashPassword(password);

  const admin = await User.findOneAndUpdate(
    { email },
    {
      $set: {
        firstName,
        lastName,
        email,
        password: hashedPassword,
        role: "admin",
        isVerified: true,
      },
    },
    { upsert: true, returnDocument: "after", runValidators: true }
  );

  console.log(`Admin ready: ${admin.email} (id: ${admin._id}, role: ${admin.role})`);
  return admin;
}

if (require.main === module) {
  (async () => {
    try {
      await connectDB();
      await seedAdmin();
    } catch (err) {
      console.error("Admin seed failed:", err.message);
      process.exitCode = 1;
    } finally {
      await mongoose.disconnect();
    }
  })();
}

module.exports = seedAdmin;
