import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// CREATE fifthSectionPol
export async function POST(req, res) {
  try {
    let reqBody = await req.json();

    const prisma = new PrismaClient();

    const result = await prisma.fifthSectionPol.create({
      data: reqBody,
    });

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// GET ALL fifthSectionPol
export async function GET(req, res) {
  try {
    const prisma = new PrismaClient();
    const result = await prisma.fifthSectionPol.findMany();
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}


// UPDATE fifthSectionPol
export async function PUT(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId, title, subtitle, photo } = await req.json();

    const fifthSectionPol = await prisma.fifthSectionPol.findFirst({
      where: {
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!fifthSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No fifthSectionPol found for the given Page",
      });
    }

    // Update the fifthSectionPol
    const updatedfifthSectionPol = await prisma.fifthSectionPol.update({
      where: { id: fifthSectionPol.id },
      data: { title, subtitle, photo },
    });

    return NextResponse.json({
      status: "Success",
      data: updatedfifthSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH fifthSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}

// GET SINGLE fifthSectionPol
export async function PATCH(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId } = await req.json();
    let { searchParams } = new URL(req.url);
    let fifth_id = searchParams.get("id");

    const fifthSectionPol = await prisma.fifthSectionPol.findFirst({
      where: {
        id: parseInt(fifth_id),
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!fifthSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No fifthSectionPol found for the given Page",
      });
    }

    return NextResponse.json({
      status: "Success",
      data: fifthSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH fifthSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}
