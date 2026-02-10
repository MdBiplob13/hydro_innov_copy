"use client";
import React, { useState, useEffect } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
} from "@tanstack/react-table";
import { ChevronDown, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PropagateLoader } from "react-spinners";

// Import ShadCN Select components
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

// Import ShadCN AlertDialog components
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// Define your columns
const columns = (updateStatus, onDeleteOrder) => [
  {
    accessorKey: "address",
    header: "Home Address",
    cell: ({ row }) => {
      const address = row.getValue("address");
      const maxLength = 50;
      const isTruncated = address.length > maxLength;

      return (
        <Tooltip>
          <TooltipTrigger>
            <span className="whitespace-nowrap overflow-hidden text-ellipsis max-w-[200px]">
              {isTruncated ? `${address.substring(0, maxLength)}...` : address}
            </span>
          </TooltipTrigger>
          {isTruncated && (
            <TooltipContent>
              <p>{address}</p>
            </TooltipContent>
          )}
        </Tooltip>
      );
    },
  },
  {
    accessorKey: "electricBill",
    header: "Electric Bill",
    cell: ({ row }) => row.getValue("electricBill"),
  },
  {
    accessorKey: "roofSize",
    header: "Roof Size",
    cell: ({ row }) => row.getValue("roofSize"),
  },
  {
    accessorKey: "userFirstName",
    header: "First Name",
    cell: ({ row }) => row.getValue("userFirstName"),
  },
  {
    accessorKey: "userLastName",
    header: "Last Name",
    cell: ({ row }) => row.getValue("userLastName"),
  },
  {
    accessorKey: "userEmail",
    header: "Email",
    cell: ({ row }) => row.getValue("userEmail"),
  },
  {
    accessorKey: "userPhone",
    header: "Phone Number",
    cell: ({ row }) => row.getValue("userPhone"),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const user = row.original;
      return (
        <Select
          value={user.status}
          onValueChange={(value) => updateStatus(user.id, value)} // Handle status change here
        >
          <SelectTrigger className="p-2 border rounded">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="onProcess">OnProcess</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
          </SelectContent>
        </Select>
      );
    },
  },
  {
    accessorKey: "delete",
    header: "Delete",
    cell: ({ row }) => {
      return (
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" size="icon">
              <Trash className="w-4 h-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <h3 className="text-xl font-semibold">Delete Order</h3>
            </AlertDialogHeader>
            <AlertDialogDescription>
              Are you sure you want to delete this order? This action cannot be
              undone.
            </AlertDialogDescription>
            <div className="flex justify-end space-x-2">
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => onDeleteOrder(row.original.id)} // Perform deletion
              >
                Confirm
              </AlertDialogAction>
            </div>
          </AlertDialogContent>
        </AlertDialog>
      );
    },
  },
];

export default function DataTable() {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await fetch(`/api/users/order`);
        const jsonData = await res.json();
        if (jsonData.status === "Success") {
          setUserData(jsonData.data); // Set user data if successful
        } else {
          throw new Error("Failed to fetch user data");
        }
      } catch (err) {
        setError("Failed to fetch user data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const updateStatus = async (userId, newStatus) => {
    try {
      // Send the PATCH request to the API to update the status
      const response = await fetch(`/api/users/order?id=${userId}`, {
        method: "PATCH", // Use PATCH method to update
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }), // Pass the new status in the request body
      });

      if (!response.ok) {
        throw new Error("Failed to update the status.");
      }

      // If the update is successful, update the status in the local state
      setUserData((prevData) =>
        prevData.map((user) =>
          user.id === userId ? { ...user, status: newStatus } : user
        )
      );

      toast.success("Status updated successfully!");
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Failed to update status. Please try again.");
    }
  };

  // Function to handle order deletion
  const onDeleteOrder = async (orderId) => {
    try {
      // Send a DELETE request to the API to delete the order
      const response = await fetch(`/api/users/order?id=${orderId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.ok) {
        toast.success("Successfully delete the order.");
      }

      if (!response.ok) {
        throw new Error("Failed to delete the order.");
      }

      // If the deletion is successful, filter the order out from the state
      setUserData((prevData) => prevData.filter((user) => user.id !== orderId));
    } catch (error) {
      console.error("Error deleting order:", error);
      // Optionally, you can show an alert or message to inform the user
      toast.error("Failed to delete order. Please try again.");
    }
  };

  // React Table initialization
  const table = useReactTable({
    data: userData,
    columns: columns(updateStatus, onDeleteOrder), // Pass updateStatus and onDeleteOrder to columns
    pageCount: Math.ceil(userData.length / 5),
    initialState: {
      pagination: {
        pageSize: 5,
        pageIndex: 0,
      },
    },
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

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

  return (
    <div className="p-5">
      <Card>
        <CardHeader>
          <CardTitle>Orders</CardTitle>
          <CardDescription>All Order History</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center py-4">
            <Input
              placeholder="Filter emails..."
              value={table.getColumn("userEmail")?.getFilterValue() ?? ""}
              onChange={(event) =>
                table.getColumn("userEmail")?.setFilterValue(event.target.value)
              }
              className="max-w-sm"
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="ml-auto">
                  Columns <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {table
                  .getAllColumns()
                  .filter((column) => column.getCanHide())
                  .map((column) => (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className="capitalize"
                      checked={column.getIsVisible()}
                      onCheckedChange={(value) =>
                        column.toggleVisibility(!!value)
                      }
                    >
                      {column.id}
                    </DropdownMenuCheckboxItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="overflow-x-auto">
            <Table className="min-w-full">
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead
                        key={header.id}
                        className="text-left text-nowrap"
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} className="text-left">
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      No results.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center justify-end space-x-2 py-4">
            <div className="space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
