import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// CREATE PRODUCT
export async function POST(req) {
  const prisma = new PrismaClient();

  try {
    const { title, subTitle, photo, pagepolId } = await req.json();

    if (!title || !subTitle || !pagepolId) {
      return NextResponse.json({
        status: "Fail",
        message: "Title, Subtitle, and Page ID are required.",
      });
    }

    const newProduct = await prisma.productsPol.create({
      data: {
        title,
        subTitle,
        photo,
        pagepolId,
      },
    });

    return NextResponse.json({
      status: "Success",
      data: newProduct,
    });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "Failed to create product",
    });
  } finally {
    await prisma.$disconnect();
  }
}


// GET ALL PRODUCT
export async function GET(req, res) {
  const prisma = new PrismaClient();

  try {
    let { searchParams } = new URL(req.url);
    let product_id = searchParams.get("id");
    let page_id = searchParams.get("pagepolId"); 

    if (product_id) {
      // Fetch a single product by ID if the ID is provided
      const result = await prisma.productsPol.findUnique({
        where: {
          id: parseInt(product_id),
        },
        include: {
          orders: true,
        },
      });

      if (!result) {
        return NextResponse.json({ status: "Fail", data: "Product not found" });
      }

      return NextResponse.json({ status: "Success", data: result });
    } else if (page_id) {
      // Fetch productsPol for a specific pagepolId
      const result = await prisma.productsPol.findMany({
        where: {
          pagepolId: parseInt(page_id), // Filter by pagepolId
        },
        include: {
          orders: true,
        },
      });

      if (result.length === 0) {
        return NextResponse.json({ status: "Fail", data: "No productsPol found for the specified page" });
      }

      return NextResponse.json({ status: "Success", data: result });
    } else {
      // Fetch all productsPol if no ID or pagepolId is provided
      const result = await prisma.productsPol.findMany({
        include: {
          orders: true,
        },
      });

      return NextResponse.json({ status: "Success", data: result });
    }
  } catch (error) {
    console.error("Error fetching productsPol:", error);
    return NextResponse.json({ status: "Fail", data: "Internal server error" });
  } finally {
    await prisma.$disconnect(); // Disconnect Prisma client after the operation
  }
}


// DELETE PRODUCT
export async function DELETE(req, res) {
  try {
    let { searchParams } = new URL(req.url);
    let product_id = searchParams.get("id");
    const prisma = new PrismaClient();
    const result = await prisma.productsPol.delete({
      where: {
        id: parseInt(product_id),
      },
    });
    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    return NextResponse.json({ status: "Fail", data: "no data" });
  }
}

// UPDATE PRODUCT
export async function PUT(req) {
  const prisma = new PrismaClient();

  try {
    const { id, title, subTitle, photo } = await req.json();
    console.log("Received ID:", id); // Debugging

    const product = await prisma.productsPol.findUnique({
      where: { id: parseInt(id) }, // Ensure `id` is properly handled
    });

    if (!product) {
      return NextResponse.json({
        status: "Fail",
        message: "Product not found for the given ID",
      });
    }

    const updatedProduct = await prisma.productsPol.update({
      where: { id: product.id },
      data: { title, subTitle, photo },
    });

    return NextResponse.json({
      status: "Success",
      data: updatedProduct,
    });
  } catch (error) {
    console.error("Error in PUT productsPol:", error);
    return NextResponse.json({
      status: "Fail",
      message: error.message || "An error occurred",
    });
  } finally {
    await prisma.$disconnect();
  }
}

// GET SINGLE PRODUCT
export async function PATCH(req, res) {
  try {
    let { searchParams } = new URL(req.url);
    let product_id = searchParams.get("id");

    const prisma = new PrismaClient();
    const result = await prisma.productsPol.findUnique({
      where: {
        id: parseInt(product_id),
      },
    });

    if (!result) {
      return NextResponse.json({ status: "Fail", data: "Product not found" });
    }

    return NextResponse.json({ status: "Success", data: result });
  } catch (error) {
    console.error("Error fetching single product:", error);
    return NextResponse.json({
      status: "Fail",
      data: "Error fetching product",
    });
  }
}
