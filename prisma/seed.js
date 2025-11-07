const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.student.createMany({
    data: [
      {
        firstName: "Do",
        lastName: "Le Dat",
        email: "ledatdo@egmail.com",
        dob: new Date("2003-10-20"),
        grade: "DKP1211",
      },
      {
        firstName: "Giang",
        lastName: "Pham Tra Truong",
        email: "giangpham@gmail.com",
        dob: new Date("2003-11-24"),
        grade: "DCT1219",
      },
      {
        firstName: "Huy",
        lastName: "Phan Quoc",
        email: "huyphan@gmail.com",
        dob: new Date("2003-02-19"),
        grade: "DCT1211",
      },
    ],
    skipDuplicates: true,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
