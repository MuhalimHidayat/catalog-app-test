"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ProductProvider, useProductContext } from "@/context/ProductContext";

export default function Page() {
  return (
    <ProductProvider>
      <CreateProductForm />
    </ProductProvider>
  );
}
export function CreateProductForm() {
  const { addProducts } = useProductContext();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMessage("");

    if (!title) {
      setError("Title is required");
      setLoading(false);
      return;
    }
    if (!price) {
      setError("Price is required");
      setLoading(false);
      return;
    }
    if (!description) {
      setError("Description is required");
      setLoading(false);
      return;
    }
    if (!categoryId) {
      setError("Category ID is required");
      setLoading(false);
      return;
    }
    if (!imageUrl) {
      setError("Image URL is required");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        "https://api.escuelajs.co/api/v1/products/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            price: parseFloat(price),
            description,
            categoryId: parseInt(categoryId),
            images: [imageUrl],
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to create product");
      }

      const newProduct = await response.json();
      addProducts([newProduct]);
      setSuccessMessage("Product created successfully!");
      setTitle("");
      setPrice("");
      setDescription("");
      setCategoryId("");
      setImageUrl("");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-2xl font-bold mb-4">Create Product</h1>
      {error && (
        <div className="mb-4 rounded bg-red-100 p-3 text-sm text-red-600">
          {error}
        </div>
      )}
      {successMessage && (
        <div className="mb-4 rounded bg-green-100 p-3 text-sm text-green-600">
          {successMessage}
        </div>
      )}
      <form
        className="flex flex-col gap-4 w-full max-w-sm"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Title"
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <textarea
          placeholder="Description"
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Category ID"
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL"
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          {loading ? "Loading..." : "Create Product"}
        </button>
      </form>
    </div>
  );
}
