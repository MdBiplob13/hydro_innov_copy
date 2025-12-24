import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// CREATE secondSectionPol
export async function POST(req, res) {
  try {
    let reqBody = await req.json();

    const prisma = new PrismaClient();

    const result = await prisma.secondSectionPol.create({
      data: reqBody,
    });

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// GET ALL secondSectionPol
export async function GET(req, res) {
  try {
    const prisma = new PrismaClient();
    const result = await prisma.secondSectionPol.findMany();
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// UPDATE secondSectionPol
export async function PUT(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId, title, subtitle, photo } = await req.json();

    const secondSectionPol = await prisma.secondSectionPol.findFirst({
      where: {
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!secondSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No secondSectionPol found for the given Page",
      });
    }

    // Update the secondSectionPol
    const updatedsecondSectionPol = await prisma.secondSectionPol.update({
      where: { id: secondSectionPol.id },
      data: { title, subtitle, photo },
    });

    return NextResponse.json({
      status: "Success",
      data: updatedsecondSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH secondSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}


// GET SINGLE secondSectionPol
export async function PATCH(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId } = await req.json();
    let { searchParams } = new URL(req.url);
    let second_id = searchParams.get("id");

    const secondSectionPol = await prisma.secondSectionPol.findFirst({
      where: {
        id: parseInt(second_id),
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!secondSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No secondSectionPol found for the given Page",
      });
    }

    return NextResponse.json({
      status: "Success",
      data: secondSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH secondSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}
