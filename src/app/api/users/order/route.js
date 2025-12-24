import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Initialize Prisma Client
const prisma = new PrismaClient();

// CREATE ORDER
export async function POST(req) {
  try {
    // Parse incoming request body
    const reqBody = await req.json();
    const {
      address,
      electricBill,
      roofSize,
      userFirstName,
      userLastName,
      userEmail,
      userPhone,
    } = reqBody;

    // Create transporter with custom SMTP settings
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST, // Custom SMTP host (e.g., mail.yourdomain.com)
      port: parseInt(process.env.SMTP_PORT), // Port for your SMTP server (usually 587 for TLS or 465 for SSL)
      secure: process.env.SMTP_SECURE === "true", // Set to true if using SSL (465) or false for TLS (587)
      auth: {
        user: process.env.SMTP_USER, // Your email address for SMTP authentication
        pass: process.env.SMTP_PASS, // Your email password or App Password
      },
    });

    // Send email
    await transport.sendMail({
      from: `"Hydro-Innov" <${process.env.SMTP_USER}>`, // Sender address
      to: userEmail, // Recipient address
      subject: "Confirm Your Order - Hydro-innov", // Subject line

      // HTML email design
      html: `
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Order Confirmation</title>
            <style>
              body {
                font-family: Arial, sans-serif;
                color: #333;
                background-color: #f9f9f9;
                margin: 0;
                padding: 0;
              }
              .email-container {
                max-width: 600px;
                margin: auto;
                padding: 20px;
                background-color: #ffffff;
                border-radius: 8px;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
              }
              .email-header {
                text-align: center;
                padding-bottom: 20px;
              }
              .email-header h1 {
                color: #4caf50;
                font-size: 24px;
                margin: 0;
              }
              .email-body p {
                line-height: 1.6;
                margin: 10px 0;
              }
              .email-footer {
                margin-top: 30px;
                text-align: center;
                font-size: 12px;
                color: #777;
              }
              .cta-button {
                display: inline-block;
                margin: 20px 0;
                padding: 10px 20px;
                background-color: #4caf50;
                color: #ffffff;
                text-decoration: none;
                border-radius: 4px;
                font-size: 14px;
              }
              .cta-button:hover {
                background-color: #45a049;
              }
            </style>
          </head>
          <body>
            <div class="email-container">
              <header class="email-header">
                <h1>Your Order Has Been Confirmed :)</h1>
              </header>
              <div class="email-body">
                <p>Hello,</p>
                <p>Thank you for your order with <strong>Hydro-Innov</strong>.</p>
                <p>We will contact you very soon to ensure everything goes smoothly.</p>
              </div>
              <footer class="email-footer">
                <p>&copy; 2025 Hydro-Innov. All rights reserved.</p>
                <p>Thanks again for trusting us!</p>
              </footer>
            </div>
          </body>
        </html>
      `,
    });

    // owner email
    await transport.sendMail({
      from: `"Hydro-Innov" <${process.env.SMTP_USER}>`, // Sender address
      to: process.env.OWNER_EMAIL, // Recipient address (owner)
      subject: "New Order Received - Hydro-innov", // Subject line

      // HTML email design
      html: `
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>New Order Notification</title>
            <style>
            body {
              font-family: Arial, sans-serif;
              color: #333;
              background-color: #f9f9f9;
              margin: 0;
              padding: 0;
            }
            .email-container {
              max-width: 600px;
              margin: auto;
              padding: 20px;
              background-color: #ffffff;
              border-radius: 8px;
              box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            }
            .email-header {
              text-align: center;
              padding-bottom: 20px;
            }
            .email-header h1 {
              color: #4caf50;
              font-size: 24px;
              margin: 0;
            }
            .email-body p {
              line-height: 1.6;
              margin: 10px 0;
            }
            .email-footer {
              margin-top: 30px;
              text-align: center;
              font-size: 12px;
              color: #777;
            }
            .order-details {
              margin-top: 20px;
              padding: 15px;
              background-color: #f1f1f1;
              border-radius: 4px;
            }
            .order-details h2 {
              font-size: 18px;
              margin-bottom: 10px;
            }
            .order-details p {
              margin: 5px 0;
            }
          </style>
          </head>
          <body>
            <div class="email-container">
              <header class="email-header">
                <h1>New Order Received</h1>
              </header>
               <div class="email-body">
              <p>Hello,</p>
              <p>A new order has been placed by <strong>${userFirstName} ${userLastName}</strong>.</p>
              <div class="order-details">
                <h2>Order Details</h2>
                <p><strong>Product ID:</strong> ${productId}</p>
                <p><strong>Address:</strong> ${address}</p>
                <p><strong>Electric Bill:</strong> $${electricBill}</p>
                <p><strong>Roof Size:</strong> ${roofSize} sq. ft.</p>
                <p><strong>Email:</strong> ${userEmail}</p>
                <p><strong>Phone:</strong> ${userPhone}</p>
              </div>
            </div>
            <footer class="email-footer">
              <p>&copy; 2025 Hydro-Innov. All rights reserved.</p>
            </footer>
            </div>
          </body>
        </html>
      `,
    });

    // Create order in the database using Prisma
    const result = await prisma.orders.create({
      data: reqBody,
    });

    // Return success response
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error creating order:", error);

    // Return error response with detailed message for debugging
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred while processing the order.",
    });
  } finally {
    // Close the Prisma client connection
    await prisma.$disconnect();
  }
}

// GET ALL OREDR
export async function GET(req, res) {
  try {
    const prisma = new PrismaClient();

    const result = await prisma.orders.findMany();

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// DELETE OREDR
export async function DELETE(req, res) {
  try {
    let { searchParams } = new URL(req.url);
    let product_id = searchParams.get("id");
    const prisma = new PrismaClient();
    const result = await prisma.orders.delete({
      where: {
        id: parseInt(product_id),
      },
    });
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// GET SINGLE PRODUCT
export async function PATCH(req, res) {
  try {
    // Parse the request URL and get the 'id' from search parameters
    let { searchParams } = new URL(req.url);
    let product_id = searchParams.get("id");

    // Parse the request body to get the new status
    const { status } = await req.json(); // Expecting { status: 'newStatus' } in the request body

    // Instantiate PrismaClient
    const prisma = new PrismaClient();

    // Update the order's status in the database
    const result = await prisma.orders.update({
      where: {
        id: parseInt(product_id), // Find order by product_id (converted to an integer)
      },
      data: {
        status: status, // Set the new status
      },
    });

    // Send success response
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    // Send error response if any
    return NextResponse.json({
      status: "Fail",
      data: "No data",
      message: error.message,
    });
  }
}
