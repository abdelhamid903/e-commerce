"use server";

export async function loginapi(data: { email: string; password: string }) {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) throw new Error("API_BASE_URL is missing.");

  const response = await fetch(`${baseUrl}/api/v1/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const responseData = await response.json().catch(() => null);
  if (!response.ok) throw new Error(responseData?.message ?? "Could not sign in.");
  return responseData;
}
