import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {

  const hashedPassword = await bcrypt.hash("admin123", 10);

  await prisma.employee.create({
    data: {
      name: "Admin",
      email: "admin@hospital.com",
      password: hashedPassword,
      role: "admin",
      empId: "ADMIN-001",
      department: "Administration",
      shift: "Morning",
      status: "Active",
    },
  });

  console.log("Admin created successfully");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });