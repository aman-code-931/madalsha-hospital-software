import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import * as bcrypt from "bcrypt";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      password,
      phone,
    } = body;

    // CHECK EXISTING EMPLOYEE
    const existingEmployee = await prisma.employee.findUnique({
      where: {
        email,
      },
    });

    if (existingEmployee) {
      return NextResponse.json(
        { error: "Employee already exists" },
        { status: 400 }
      );
    }

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // CREATE EMPLOYEE
    const employee = await prisma.employee.create({
      data: {
        name,
        email,
        password: hashedPassword,

        // TEMP VALUES
        empId: `EMP-${Date.now()}`,
        role: "employee",
        department: "Staff",
        shift: "Morning",
        status: "Active",
      },
    });

    return NextResponse.json(employee);

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { error: "Failed to register employee" },
      { status: 500 }
    );
  }
}