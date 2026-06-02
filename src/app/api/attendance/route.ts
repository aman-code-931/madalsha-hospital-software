import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// MARK ATTENDANCE
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validation
    if (!body.employeeId || !body.date || !body.checkInTime) {
      return NextResponse.json(
        { error: "employeeId, date and checkInTime are required" },
        { status: 400 }
      );
    }

    // Check employee exists
    const employee = await prisma.employee.findUnique({
      where: { id: body.employeeId },
    });

    if (!employee) {
      return NextResponse.json(
        { error: "Employee not found" },
        { status: 404 }
      );
    }

    const attendance = await prisma.attendance.create({
      data: {
        employeeId: body.employeeId,
        date: new Date(body.date),
        checkInTime: new Date(body.checkInTime),
        checkOutTime: body.checkOutTime ? new Date(body.checkOutTime) : null,
        status: body.status || "Present",
      },
    });

    return NextResponse.json(attendance, { status: 201 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Failed to mark attendance" },
      { status: 500 }
    );
  }
}

// GET ALL ATTENDANCE
export async function GET() {
  try {
    const attendance = await prisma.attendance.findMany({
      include: {
        employee: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(attendance);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch attendance" },
      { status: 500 }
    );
  }
}