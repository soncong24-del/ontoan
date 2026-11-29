/** Gửi form tĩnh để Netlify Forms ghi nhận. File phát hiện form là /netlify-forms.html (bản sao /__forms.html). */
export async function submitNetlifyForm(formName: string, fields: Record<string, string>): Promise<boolean> {
  const body = new URLSearchParams({ "form-name": formName, "bot-field": "", ...fields });
  try {
    const response = await fetch("/netlify-forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    return response.ok;
  } catch {
    return false;
  }
}
