import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// CREATE eighthSectionPol
export async function POST(req, res) {
  try {
    let reqBody = await req.json();

    const prisma = new PrismaClient();

    const result = await prisma.eighthSectionPol.create({
      data: reqBody,
    });

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// GET ALL eighthSectionPol
export async function GET(req, res) {
  try {
    const prisma = new PrismaClient();
    const result = await prisma.eighthSectionPol.findMany();
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}


// UPDATE eighthSectionPol
export async function PUT(req) {
  const prisma = new PrismaClient();

  try {
    const {
      pagepolId,
      title,
      subtitle,
      titleone,
      subtitleone,
      titletwo,
      subtitletwo,
      titlethree,
      subtitlethree,
      photo
    } = await req.json();

    const eighthSectionPol = await prisma.eighthSectionPol.findFirst({
      where: {
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!eighthSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No eighthSectionPol found for the given Page",
      });
    }

    // Update the eighthSectionPol
    const updatedeighthSectionPol = await prisma.eighthSectionPol.update({
      where: { id: eighthSectionPol.id },
      data: {
        title,
        subtitle,
        titleone,
        subtitleone,
        titletwo,
        subtitletwo,
        titlethree,
        subtitlethree,
        photo
      },
    });

    return NextResponse.json({
      status: "Success",
      data: updatedeighthSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH eighthSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}

// GET SINGLE eighthSectionPol
export async function PATCH(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId } = await req.json();
    let { searchParams } = new URL(req.url);
    let eighth_id = searchParams.get("id");

    const eighthSectionPol = await prisma.eighthSectionPol.findFirst({
      where: {
        id: parseInt(eighth_id),
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!eighthSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No eighthSectionPol found for the given Page",
      });
    }

    return NextResponse.json({
      status: "Success",
      data: eighthSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH eighthSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}
