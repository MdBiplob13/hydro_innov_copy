import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// CREATE tenthSectionPol
export async function POST(req, res) {
  try {
    let reqBody = await req.json();

    const prisma = new PrismaClient();

    const result = await prisma.tenthSectionPol.create({
      data: reqBody,
    });

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// GET ALL tenthSectionPol
export async function GET(req, res) {
  try {
    const prisma = new PrismaClient();
    const result = await prisma.tenthSectionPol.findMany();
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}



// UPDATE tenthSectionPol
export async function PUT(req) {
  let { searchParams } = new URL(req.url);
  let tenth_id = searchParams.get("id");
  const prisma = new PrismaClient();

  try {
    const { pagepolId, title, subtitle, photo } = await req.json();

    const tenthSectionPol = await prisma.tenthSectionPol.findFirst({
      where: {
        id: parseInt(tenth_id),
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!tenthSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No tenthSectionPol found for the given Page",
      });
    }

    // Update the tenthSectionPol
    const updatedtenthSectionPol = await prisma.tenthSectionPol.update({
      where: { id: tenthSectionPol.id },
      data: {
        title, subtitle, photo
      },
    });

    return NextResponse.json({
      status: "Success",
      data: updatedtenthSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH tenthSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}

// GET SINGLE tenthSectionPol
export async function PATCH(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId } = await req.json();
    let { searchParams } = new URL(req.url);
    let tenth_id = searchParams.get("id");

    const tenthSectionPol = await prisma.tenthSectionPol.findFirst({
      where: {
        id: parseInt(tenth_id),
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!tenthSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No tenthSectionPol found for the given Page",
      });
    }

    return NextResponse.json({
      status: "Success",
      data: tenthSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH tenthSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}
