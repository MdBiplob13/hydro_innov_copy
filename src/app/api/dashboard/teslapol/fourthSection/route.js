import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// CREATE fourthSectionPol
export async function POST(req, res) {
  try {
    let reqBody = await req.json();

    const prisma = new PrismaClient();

    const result = await prisma.fourthSectionPol.create({
      data: reqBody,
    });

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// GET ALL fourthSectionPol
export async function GET(req, res) {
  try {
    const prisma = new PrismaClient();
    const result = await prisma.fourthSectionPol.findMany();
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}


// UPDATE fourthSectionPol
export async function PUT(req) {
  const prisma = new PrismaClient();

  try {
    let { searchParams } = new URL(req.url);
    let fourth_id = searchParams.get("id");
    const { pagepolId, tag, desc, video } = await req.json();

    const fourthSectionPol = await prisma.fourthSectionPol.findFirst({
      where: {
        id: parseInt(fourth_id),
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!fourthSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No fourthSectionPol found for the given Page",
      });
    }

    // Update the fourthSectionPol
    const updatedfourthSectionPol = await prisma.fourthSectionPol.update({
      where: { id: fourthSectionPol.id },
      data: {
        tag,
        desc,
        video,
      },
    });

    return NextResponse.json({
      status: "Success",
      data: updatedfourthSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH fourthSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}

// GET SINGLE fourthSectionPol
export async function PATCH(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId } = await req.json();
    let { searchParams } = new URL(req.url);
    let fourth_id = searchParams.get("id");

    const fourthSectionPol = await prisma.fourthSectionPol.findFirst({
      where: {
        id: parseInt(fourth_id),
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!fourthSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No fourthSectionPol found for the given Page",
      });
    }

    return NextResponse.json({
      status: "Success",
      data: fourthSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH fourthSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}
