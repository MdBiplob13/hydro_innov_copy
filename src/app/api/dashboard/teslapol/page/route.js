import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// CREATE pagePol
export async function POST(req, res) {
  try {
    let reqBody = await req.json();

    const prisma = new PrismaClient();

    const result = await prisma.pagePol.create({
      data: reqBody,
    });

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// GET SINGLE pagePol DATA
export async function GET(req) {
  const prisma = new PrismaClient();

  try {
    // Extract `id` from query parameters
    const { searchParams } = new URL(req.url);
    const pagePolId = searchParams.get("id");

    // Validate `id`
    if (!pagePolId || isNaN(pagePolId)) {
      return NextResponse.json({
        status: "Fail",
        message: "Invalid or missing pagePol ID",
      });
    }

    // Fetch the pagePol and all related sections
    const result = await prisma.pagePol.findUnique({
      where: { id: parseInt(pagePolId) },
      include: {
        firstSectionPol: true,
        secondSectionPol: true,
        thirdSectionPol: true,
        fourthSectionPol: true,
        fifthSectionPol: true,
        sixthSectionPol: true,
        seventhSectionPol: true,
        eighthSectionPol: true,
        ninethSectionPol: true,
        tenthSectionPol: true,
      },
    });

    // Check if the pagePol exists
    if (!result) {
      return NextResponse.json({
        status: "Fail",
        message: "pagePol not found",
      });
    }

    // Return the fetched data
    return NextResponse.json({
      status: "Success",
      data: result,
    });
  } catch (error) {
    console.error("Error fetching pagePol:", error);
    return NextResponse.json({
      status: "Fail",
      message: "An error occurred while fetching data",
    });
  } finally {
    // Disconnect Prisma client
    await prisma.$disconnect();
  }
}

// DELETE pagePol
export async function DELETE(req, res) {
  try {
    let { searchParams } = new URL(req.url);
    let pagePol_id = searchParams.get("id");
    const prisma = new PrismaClient();
    const result = await prisma.pagePol.delete({
      where: {
        id: parseInt(pagePol_id),
      },
    });
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// UPDATE pagePol
export async function PUT(req, res) {
  try {
    let reqBody = await req.json();

    let { searchParams } = new URL(req.url);
    let pagePol_id = searchParams.get("id");

    const prisma = new PrismaClient();

    const result = await prisma.pagePol.update({
      where: {
        id: parseInt(pagePol_id),
      },
      data: reqBody,
    });

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// GET SINGLE pagePol
export async function PATCH(req, res) {
  try {
    let { searchParams } = new URL(req.url);
    let pagePol_id = searchParams.get("id");

    const prisma = new PrismaClient();
    const result = await prisma.pagePol.findUnique({
      where: {
        id: parseInt(pagePol_id),
      },
    });
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}
