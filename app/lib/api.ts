// menggunakan api dari https://fakeapi.platzi.com/en/rest/products/#_top
export async function loginUser(email: string, password: string) {
  const response = await fetch("https://api.escuelajs.co/api/v1/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  const data = await response.json();
  return data;
}

export async function getProducts() {
  const response = await fetch("https://api.escuelajs.co/api/v1/products", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await response.json();
  return data;
}

export async function createProduct(product: {
  title: string;
  price: number;
  description?: string;
  categoryId: number;
  images?: string[];
}) {
  const response = await fetch("https://fakeapi.platzi.com/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  if (!response.ok) {
    throw new Error("Failed to create product");
  }

  const data = await response.json();
  return data;
}
