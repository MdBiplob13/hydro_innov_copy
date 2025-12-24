"use client";
import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { PropagateLoader } from "react-spinners";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Loader } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const Orders = () => {
  const [productData, setProductData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProductData, setNewProductData] = useState({
    title: "",
    subTitle: "",
    photo: "",
    pageId: "3",
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [deleteProductId, setDeleteProductId] = useState(null);
  const [editProductData, setEditProductData] = useState(null); // To manage the edit form

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`/api/dashboard/productpol?pagepolId=3`);
        const jsonData = await res.json();

        if (jsonData.status === "Success") {
          setProductData(jsonData.data);
        } else {
          throw new Error("Failed to fetch products");
        }
      } catch (err) {
        setError("Failed to fetch products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      setCreating(true);

      let photoUrl = "";
      if (photoFile) {
        const formData = new FormData();
        formData.append("file", photoFile);
        formData.append("upload_preset", "estate");

        const uploadRes = await fetch(
          "https://api.cloudinary.com/v1_1/dgupi3gce/image/upload",
          {
            method: "POST",
            body: formData,
          }
        );

        const uploadData = await uploadRes.json();
        photoUrl = uploadData?.secure_url;
      }

      const newProduct = {
        title: newProductData.title,
        subTitle: newProductData.subTitle,
        photo: photoUrl,
        pageId: parseInt(newProductData.pageId),
      };

      const res = await fetch(`/api/dashboard/productpol`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });

      const json = await res.json();

      if (json.status === "Success") {
        toast.success("Product created successfully.");
        setIsModalOpen(false);
        setNewProductData({ title: "", subTitle: "", photo: "", pageId: "3" });
        setPhotoFile(null);
        setProductData((prev) => [...prev, json.data]);
      } else {
        throw new Error(json.message || "Failed to create product");
      }
    } catch (error) {
      console.error("Error creating product:", error);
      toast.error("Failed to create the product.");
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteProduct = async () => {
    try {
      if (!deleteProductId) return;

      const res = await fetch(`/api/dashboard/productpol?id=${deleteProductId}`, {
        method: "DELETE",
      });

      const json = await res.json();
      if (json.status === "Success") {
        toast.success("Product deleted successfully.");
        setProductData(
          productData.filter((product) => product.id !== deleteProductId)
        );
        setDeleteProductId(null);
      } else {
        toast.error("Failed to delete product.");
      }
    } catch (error) {
      toast.error("Failed to delete product.");
    }
  };

  const handleEditProduct = async (e) => {
    e.preventDefault();
    try {
      setCreating(true);

      let photoUrl = editProductData.photo;
      if (photoFile) {
        const formData = new FormData();
        formData.append("file", photoFile);
        formData.append("upload_preset", "estate");

        const uploadRes = await fetch(
          "https://api.cloudinary.com/v1_1/dgupi3gce/image/upload",
          {
            method: "POST",
            body: formData,
          }
        );

        const uploadData = await uploadRes.json();
        photoUrl = uploadData?.secure_url;
      }

      const updatedProduct = {
        title: editProductData.title,
        subTitle: editProductData.subTitle,
        photo: photoUrl,
        id: editProductData.id,
      };
      console.log(updatedProduct);

      const res = await fetch(`/api/dashboard/productpol`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProduct),
      });

      const json = await res.json();

      if (json.status === "Success") {
        toast.success("Product updated successfully.");
        setProductData(
          productData.map((product) =>
            product.id === editProductData.id ? json.data : product
          )
        );
        setEditProductData(null); // Reset form after successful update
      } else {
        toast.error("Failed to update product.");
      }
    } catch (error) {
      toast.error("Failed to update product.");
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <PropagateLoader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  const validateNewProductData =
    newProductData.title && newProductData.subTitle && photoFile;

  const validateEditProductData =
    editProductData?.title && editProductData?.subTitle;

  return (
    <div className="p-5 space-y-5">
      <Button onClick={() => setIsModalOpen(true)}>Create New Product</Button>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {productData.length > 0 ? (
          productData.map(({ id, title, subTitle, photo }) => (
            <Card key={id} className="flex flex-col justify-between">
              <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{subTitle}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative w-full h-[200px]">
                  <Image
                    src={photo}
                    alt={title}
                    className="rounded"
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
              </CardContent>
              <CardFooter className="inline-flex items-center gap-5">
                <Dialog
                  open={!!editProductData}
                  onOpenChange={(open) => !open && setEditProductData(null)}
                >
                  <DialogTrigger asChild>
                    <Button
                      onClick={() =>
                        setEditProductData({ id, title, subTitle, photo })
                      }
                    >
                      Edit
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogTitle className="text-lg font-bold">
                      Edit Product
                    </DialogTitle>
                    <DialogDescription>
                      Edit this product here
                    </DialogDescription>
                    <Input
                      name="title"
                      value={editProductData?.title}
                      onChange={(e) =>
                        setEditProductData((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                      placeholder="Title"
                      className="mb-4"
                    />
                    <Input
                      name="subTitle"
                      value={editProductData?.subTitle}
                      onChange={(e) =>
                        setEditProductData((prev) => ({
                          ...prev,
                          subTitle: e.target.value,
                        }))
                      }
                      placeholder="Subtitle"
                      className="mb-4"
                    />
                    <Input
                      type="file"
                      onChange={(e) => setPhotoFile(e.target.files[0])}
                      className="mb-4"
                    />
                    <div className="flex justify-end space-x-2 mt-4">
                      <Button
                        variant={"secondary"}
                        onClick={() => setEditProductData(null)}
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleEditProduct}
                        disabled={!validateEditProductData || creating}
                      >
                        {creating ? (
                          <div className="flex items-center justify-center">
                            <Loader className="animate-spin mr-2 w-5 h-5" />{" "}
                            Updating...
                          </div>
                        ) : (
                          "Save"
                        )}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="destructive"
                      onClick={() => setDeleteProductId(id)}
                    >
                      Delete
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <h1 className="text-lg font-bold">
                      Are you sure you want to delete this product?
                    </h1>
                    <div className="flex justify-end space-x-2 mt-4">
                      <AlertDialogCancel
                        onClick={() => setDeleteProductId(null)}
                      >
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        onClick={handleDeleteProduct}
                        className="bg-red-500 text-white"
                      >
                        Delete
                      </AlertDialogAction>
                    </div>
                  </AlertDialogContent>
                </AlertDialog>
              </CardFooter>
            </Card>
          ))
        ) : (
          <p className="text-center">No products available.</p>
        )}
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-md max-w-lg w-full">
            <h2 className="text-lg font-bold mb-4">Create New Product</h2>
            <Input
              name="title"
              value={newProductData.title}
              onChange={(e) =>
                setNewProductData((prev) => ({
                  ...prev,
                  title: e.target.value,
                }))
              }
              placeholder="Title"
              className="mb-4"
            />
            <Input
              name="subTitle"
              value={newProductData.subTitle}
              onChange={(e) =>
                setNewProductData((prev) => ({
                  ...prev,
                  subTitle: e.target.value,
                }))
              }
              placeholder="Subtitle"
              className="mb-4"
            />
            <Input
              type="file"
              onChange={(e) => setPhotoFile(e.target.files[0])}
              className="mb-4"
            />
            <div className="flex justify-end space-x-2">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleCreateProduct}
                disabled={!validateNewProductData || creating}
              >
                {creating ? (
                  <div className="flex items-center justify-center">
                    <Loader className="animate-spin mr-2 w-5 h-5" /> Creating...
                  </div>
                ) : (
                  "Create"
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
