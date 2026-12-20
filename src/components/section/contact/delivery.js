

export const recipient = "muhmmadzeeshanabid@gmail.com";

export function composeLink({ name, email, website, message }) {
  const body = [message, "", name, email, website].join("\r\n").trim();
  return "mailto:" + recipient + "?subject=" + encodeURIComponent("Portfolio message from " + name.trim()) + "&body=" + encodeURIComponent(body);
}

export const endpoint = "https://api.web3forms.com/submit";
export const accessKey = "de6bb862-95d0-4260-9841-05574f19b203";

export async function submitMessage(fields) {
  const body = new FormData();
  body.set("access_key", accessKey);
  body.set("subject", "New portfolio enquiry from " + fields.name);
  body.set("from_name", "Zeeshan Portfolio");
  for (const [key, value] of Object.entries(fields)) if (value) body.set(key, value);
  if (!navigator.onLine) throw new Error("offline");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  let blocked = false;
  function onViolation(event) {
    if (event.effectiveDirective === "connect-src" && event.disposition === "enforce" &&
        event.blockedURI.startsWith("https://api.web3forms.com")) blocked = true;
  }
  document.addEventListener("securitypolicyviolation", onViolation);
  try {
    let response;
    try {
      response = await fetch(endpoint, {method:"POST", headers:{Accept:"application/json"}, body, signal:controller.signal});
    } catch {
      await new Promise(resolve => setTimeout(resolve, 50));
      throw new Error(controller.signal.aborted ? "timeout" : blocked ? "blocked" : "network");
    }
    if (response.status === 429) throw new Error("limited");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const result = await response.json().catch(() => null);
    if (!result) throw new Error("unconfirmed");
    if (result.success !== true) throw new Error("rejected");
  } finally {
    clearTimeout(timer);
    document.removeEventListener("securitypolicyviolation", onViolation);
  }
}

export function gmailDraft(fields) {
  const draft = new URL(composeLink(fields));
  const params = new URLSearchParams({
    view: "cm", fs: "1", to: recipient,
    su: draft.searchParams.get("subject"), body: draft.searchParams.get("body"),
  });
  return "https://mail.google.com/mail/?" + params;
}
