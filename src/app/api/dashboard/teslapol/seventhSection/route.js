import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// CREATE seventhSectionPol
export async function POST(req, res) {
  try {
    let reqBody = await req.json();

    const prisma = new PrismaClient();

    const result = await prisma.seventhSectionPol.create({
      data: reqBody,
    });

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// GET ALL seventhSectionPol
export async function GET(req, res) {
  try {
    const prisma = new PrismaClient();
    const result = await prisma.seventhSectionPol.findMany();
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}


// UPDATE seventhSectionPol
export async function PUT(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId, title, subtitle, photo } = await req.json();

    const seventhSectionPol = await prisma.seventhSectionPol.findFirst({
      where: {
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!seventhSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No seventhSectionPol found for the given Page",
      });
    }

    // Update the seventhSectionPol
    const updatedseventhSectionPol = await prisma.seventhSectionPol.update({
      where: { id: seventhSectionPol.id },
      data: {
        title,
        subtitle,
        photo,
      },
    });

    return NextResponse.json({
      status: "Success",
      data: updatedseventhSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH seventhSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}

// GET SINGLE seventhSectionPol
export async function PATCH(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId } = await req.json();
    let { searchParams } = new URL(req.url);
    let seventh_id = searchParams.get("id");

    const seventhSectionPol = await prisma.seventhSectionPol.findFirst({
      where: {
        id: parseInt(seventh_id),
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!seventhSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No seventhSectionPol found for the given Page",
      });
    }

    return NextResponse.json({
      status: "Success",
      data: seventhSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH seventhSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}
