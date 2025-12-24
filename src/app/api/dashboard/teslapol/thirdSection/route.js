import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// CREATE thirdSectionPol
export async function POST(req, res) {
  try {
    let reqBody = await req.json();

    const prisma = new PrismaClient();

    const result = await prisma.thirdSectionPol.create({
      data: reqBody,
    });

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// GET ALL thirdSectionPol
export async function GET(req, res) {
  try {
    let { searchParams } = new URL(req.url);
    let third_id = searchParams.get("id");

    const prisma = new PrismaClient();

    const result = await prisma.thirdSectionPol.findMany({
      where:{
        id : parseInt(third_id)
      }
    });

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}



// UPDATE thirdSectionPol
export async function PUT(req) {
  const prisma = new PrismaClient();

  try {
    const {
      pagepolId,
      titleone,
      subtitleone,

      titletwo,
      subtitletwo,

      titlthree,
      subtitlthree,
    } = await req.json();

    const thirdSectionPol = await prisma.thirdSectionPol.findFirst({
      where: {
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!thirdSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No thirdSectionPol found for the given Page",
      });
    }

    // Update the thirdSectionPol
    const updatedthirdSectionPol = await prisma.thirdSectionPol.update({
      where: { id: thirdSectionPol.id },
      data: {
        titleone,
        subtitleone,

        titletwo,
        subtitletwo,

        titlthree,
        subtitlthree,
      },
    });

    return NextResponse.json({
      status: "Success",
      data: {
        titleone,
        subtitleone,
        titletwo,
        subtitletwo,
        titlthree,
        subtitlthree,
      },
    });
  } catch (error) {
    console.error("Error in PATCH thirdSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}

// GET SINGLE thirdSectionPol
export async function PATCH(req) {
  const prisma = new PrismaClient();

  try {
    const { pagepolId } = await req.json();
    let { searchParams } = new URL(req.url);
    let second_id = searchParams.get("id");

    const thirdSectionPol = await prisma.thirdSectionPol.findFirst({
      where: {
        id: parseInt(second_id),
        pagepolId: parseInt(pagepolId),
      },
    });

    if (!thirdSectionPol) {
      return NextResponse.json({
        status: "Fail",
        message: "No thirdSectionPol found for the given Page",
      });
    }

    return NextResponse.json({
      status: "Success",
      data: thirdSectionPol,
    });
  } catch (error) {
    console.error("Error in PATCH thirdSectionPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}
