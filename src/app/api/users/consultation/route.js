import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const reqBody = await req.json();
    const { userEmail, userFirstName, userLastName } = reqBody;

    const result = await prisma.consultations.create({
      data: reqBody,
    });

    // Ensure environment variables exist
    if (
      !process.env.SMTP_HOST ||
      !process.env.SMTP_PORT ||
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS
    ) {
      throw new Error(
        "SMTP configuration is missing in environment variables."
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: +process.env.SMTP_PORT,
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const customerMailOptions = {
      from: `"Hydro-Innov" <${process.env.SMTP_USER}>`,
      to: userEmail,
      subject: "Consultation Request Received",
      html: `
        <h1>Thank You for Requesting a Consultation, ${userFirstName} ${userLastName}!</h1>
        <p>We have received your consultation request and will get back to you shortly.</p>
        <pre>${JSON.stringify(reqBody, null, 2)}</pre>
        <p>Best regards,<br>Your Company Team</p>
      `,
    };

    const ownerMailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.OWNER_EMAIL,
      subject: "New Consultation Request",
      html: `
        <h1>New Consultation Request Received</h1>
        <p><strong>Customer Name:</strong> ${userFirstName} ${userLastName}</p>
        <p><strong>Email:</strong> ${userEmail}</p>
        <pre>${JSON.stringify(reqBody, null, 2)}</pre>
      `,
    };

    await Promise.all([
      transporter.sendMail(customerMailOptions),
      transporter.sendMail(ownerMailOptions),
    ]);

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error creating consultation:", error);
    return NextResponse.json({ status: "Fail", message: error.message });
  } finally {
    await prisma.$disconnect();
  }
}

// GET ALL consultations
export async function GET(req, res) {
  try {
    const prisma = new PrismaClient();
    const result = await prisma.consultations.findMany();
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// DELETE consultations
export async function DELETE(req, res) {
  try {
    const { pageId } = await req.json();
    let { searchParams } = new URL(req.url);
    let consultations_id = searchParams.get("id");
    const prisma = new PrismaClient();
    const result = await prisma.consultations.delete({
      where: {
        id: parseInt(consultations_id),
        pageId: parseInt(pageId),
      },
    });
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// UPDATE consultations
export async function PUT(req) {
  const prisma = new PrismaClient();

  try {
    const { pageId, title, subtitle, photo } = await req.json();

    const consultations = await prisma.consultations.findFirst({
      where: {
        pageId: parseInt(pageId),
      },
    });

    if (!consultations) {
      return NextResponse.json({
        status: "Fail",
        message: "No consultations found for the given Page",
      });
    }

    // Update the consultations
    const updatedconsultations = await prisma.consultations.update({
      where: { id: consultations.id },
      data: { title, subtitle, photo },
    });

    return NextResponse.json({
      status: "Success",
      data: updatedconsultations,
    });
  } catch (error) {
    console.error("Error in PATCH consultations:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}

// GET SINGLE consultations
export async function PATCH(req) {
  const prisma = new PrismaClient();

  try {
    const { pageId } = await req.json();
    let { searchParams } = new URL(req.url);
    let second_id = searchParams.get("id");

    const consultations = await prisma.consultations.findFirst({
      where: {
        id: parseInt(second_id),
        pageId: parseInt(pageId),
      },
    });

    if (!consultations) {
      return NextResponse.json({
        status: "Fail",
        message: "No consultations found for the given Page",
      });
    }

    return NextResponse.json({
      status: "Success",
      data: consultations,
    });
  } catch (error) {
    console.error("Error in PATCH consultations:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}
