const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function test() {
  try {
    await prisma.$connect();
    console.log("✅ Kết nối database thành công!");
  } catch (err) {
    console.error("❌ Lỗi kết nối database:", err);
  } finally {
    await prisma.$disconnect();
  }
}

test();
