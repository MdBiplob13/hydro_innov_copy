import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// CREATE sixthSectionPol
export async function POST(req, res) {
  try {
    let reqBody = await req.json();

    const prisma = new PrismaClient();

    const result = await prisma.sixthSectionPol.create({
      data: reqBody,
    });

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// GET ALL sixthSectionPol
export async function GET(req, res) {
  try {
    const prisma = new PrismaClient();
    const result = await prisma.sixthSectionPol.findMany();
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}


// UPDATE sixthSectionPol
export async function PUT(req) {
  const prisma = new PrismaClient();

  try {
    let { searchParams } = new URL(req.url);
    let sixth_id = searchParams.get("id");
    const { pagepolId, title, subtitle, photo } = await req.json();

    const sixthSectionPol = await prisma.sixthSectionPol.findFirst({
      where: {
        id: parseInt(sixth_id),
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!sixthSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No sixthSectionPol found for the given Page",
      });
    }

    // Update the sixthSectionPol
    const updatedsixthSectionPol = await prisma.sixthSectionPol.update({
      where: { id: sixthSectionPol.id },
      data: {
        title,
        subtitle,
        photo,
      },
    });

    return NextResponse.json({
      status: "Success",
      data: updatedsixthSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH sixthSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}

// GET SINGLE sixthSectionPol
export async function PATCH(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId } = await req.json();
    let { searchParams } = new URL(req.url);
    let sixth_id = searchParams.get("id");

    const sixthSectionPol = await prisma.sixthSectionPol.findUnique({
      where: {
        id: parseInt(sixth_id),
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!sixthSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No sixthSectionPol found for the given Page",
      });
    }

    return NextResponse.json({
      status: "Success",
      data: sixthSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH sixthSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}
