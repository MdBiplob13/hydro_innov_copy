import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// CREATE ninethSectionPol
export async function POST(req, res) {
  try {
    let reqBody = await req.json();

    const prisma = new PrismaClient();

    const result = await prisma.ninethSectionPol.create({
      data: reqBody,
    });

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// GET ALL ninethSectionPol
export async function GET(req, res) {
  try {
    const prisma = new PrismaClient();
    const result = await prisma.ninethSectionPol.findMany();
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}


// UPDATE ninethSectionPol
export async function PUT(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId, title, subtitle, photo } = await req.json();

    const ninethSectionPol = await prisma.ninethSectionPol.findFirst({
      where: {
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!ninethSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No ninethSectionPol found for the given Page",
      });
    }

    // Update the ninethSectionPol
    const updatedninethSectionPol = await prisma.ninethSectionPol.update({
      where: { id: ninethSectionPol.id },
      data: {
        title,
        subtitle,
        photo,
      },
    });

    return NextResponse.json({
      status: "Success",
      data: updatedninethSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH ninethSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}

// GET SINGLE ninethSectionPol
export async function PATCH(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId } = await req.json();
    let { searchParams } = new URL(req.url);
    let nineth_id = searchParams.get("id");

    const ninethSectionPol = await prisma.ninethSectionPol.findFirst({
      where: {
        id: parseInt(nineth_id),
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!ninethSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No ninethSectionPol found for the given Page",
      });
    }

    return NextResponse.json({
      status: "Success",
      data: ninethSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH ninethSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}
