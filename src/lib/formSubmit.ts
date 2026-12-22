export const FORM_SUBMIT_ENDPOINT = "https://formsubmit.co/ajax/kyle@brownbootrr.com";

type FormSubmitResponse = {
  success?: boolean | string;
  message?: string;
  error?: string;
};

export async function submitToFormSubmit(
  payload: Record<string, unknown>
): Promise<boolean> {
  const response = await fetch(FORM_SUBMIT_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    return false;
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return false;
  }

  let data: FormSubmitResponse | null = null;
  try {
    data = (await response.json()) as FormSubmitResponse;
  } catch {
    return false;
  }

  if (!data) {
    return false;
  }

  return data.success === true || data.success === "true";
}
