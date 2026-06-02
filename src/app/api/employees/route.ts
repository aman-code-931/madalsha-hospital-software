import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

// GET ALL EMPLOYEES
export async function GET() {

  try {

    const employees = await prisma.employee.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(employees);

  } catch (error) {

    return NextResponse.json(
      { error: "Failed to fetch employees" },
      { status: 500 }
    );
  }
}

// CREATE EMPLOYEE
export async function POST(request: Request) {

  try {

    const body = await request.json();

    const employee = await prisma.employee.create({
  data: {
    name: body.name,
    empId: body.empId,

    email: body.email || `${Date.now()}@test.com`,
    password: body.password || "123456",

    role: "employee",

    department: body.department,
    shift: body.shift,
    status: body.status,
  },
});

    return NextResponse.json(employee);

  } catch (error) {

    return NextResponse.json(
      { error: "Failed to create employee" },
      { status: 500 }
    );
  }
}
// DELETE EMPLOYEE
export async function DELETE(
  request: Request
) {

  try {

    const { id } =
      await request.json();

    await prisma.employee.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      message:
        "Employee deleted successfully",
    });

  } catch (error) {

    return NextResponse.json(
      {
        error:
          "Failed to delete employee",
      },
      {
        status: 500,
      }
    );
  }
}
// UPDATE EMPLOYEE
export async function PUT(
  request: Request
) {

  try {

    const body =
      await request.json();

    const employee =
      await prisma.employee.update({
        where: {
          id: body.id,
        },

        data: {
          name: body.name,

          empId: body.empId,

          department:
            body.department,

          shift: body.shift,

          status: body.status,
        },
      });

    return NextResponse.json(
      employee
    );

  } catch (error) {

    return NextResponse.json(
      {
        error:
          "Failed to update employee",
      },
      {
        status: 500,
      }
    );
  }
}