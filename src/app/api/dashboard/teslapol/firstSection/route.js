import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// CREATE firstSectionPol
export async function POST(req, res) {
  try {
    let reqBody = await req.json();

    const prisma = new PrismaClient();

    const result = await prisma.firstSectionPol.create({
      data: reqBody,
    });

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// GET ALL firstSectionPol
export async function GET(req, res) {
  try {
    const prisma = new PrismaClient();
    const result = await prisma.firstSectionPol.findMany();
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// UPDATE firstSectionPol
export async function PUT(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId, title, subtitle, video } = await req.json();

    const firstSectionPol = await prisma.firstSectionPol.findFirst({
      where: {
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!firstSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No firstSectionPol found for the given Page",
      });
    }

    // Update the firstSectionPol
    const updatedfirstSectionPol = await prisma.firstSectionPol.update({
      where: { id: firstSectionPol.id },
      data: {
        title,
        subtitle,
        video,
      },
    });

    return NextResponse.json({
      status: "Success",
      data: updatedfirstSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH firstSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}

// GET SINGLE firstSectionPol
export async function PATCH(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId } = await req.json();
    let { searchParams } = new URL(req.url);
    let first_id = searchParams.get("id");

    const firstSectionPol = await prisma.firstSectionPol.findUnique({
      where: {
        id: parseInt(first_id),
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!firstSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No firstSectionPol found for the given Page",
      });
    }

    return NextResponse.json({
      status: "Success",
      data: firstSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH firstSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}
