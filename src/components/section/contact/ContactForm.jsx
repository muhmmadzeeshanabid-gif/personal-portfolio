import { gmailDraft, composeLink, recipient, endpoint, accessKey } from "./delivery";
import React from "react";
import Button from "../../common/Button";
import SocialLinks from "./SocialLinks";

const ContactForm = ({
  slow,
  failed,
  formData,
  errors,
  loading,
  onChange,
  onSubmit,
}) => {
  const embedded = window.top !== window.self;
  const failureText = {
    offline: "You’re offline. Reconnect before sending.",
    blocked: "This page blocked the connection to Web3Forms.",
    limited: "Too many requests. Please wait before trying again.",
    timeout: "The mail service didn’t reply within 20 seconds.",
    rejected: "Web3Forms declined the submission.",
    network: "The browser couldn’t get a response from Web3Forms.",
    unconfirmed: "The mail service returned an unexpected response.",
  };
  const canRetry = ["network","blocked","timeout","unconfirmed"].includes(failed);
  const inputBaseClass =
    "w-full p-4 border-2 rounded-btn bg-white text-black font-normal outline-none focus:bg-white focus:border-black transition-all placeholder:text-zinc-400";

  const getFieldClasses = (fieldName) => {
    const isError = errors[fieldName];
    const value = formData[fieldName] || "";
    const isFilled = value.trim() !== "";

    let classes = isError
      ? "border-[#ef4444]"
      : isFilled
        ? "border-zinc-400"
        : "border-black";

    if (!isFilled && !isError) {
      classes += " hover:bg-zinc-100 hover:border-zinc-500";
    }

    return classes;
  };

  return (
    <div className="flex-1">
      <form action={endpoint} method="post" target="_blank" rel="noopener noreferrer" noValidate aria-busy={loading} onSubmit={onSubmit}
        onKeyDown={e => {
          if (e.key === "Enter" && e.target.tagName === "INPUT" && !e.nativeEvent.isComposing) onSubmit(e);
        }} className="flex flex-col gap-5">
        <input type="hidden" name="access_key" value={accessKey} />
        <input type="hidden" name="subject" value={"New portfolio enquiry from " + formData.name} />
        <input type="hidden" name="from_name" value="Zeeshan Portfolio" />
        <input
          type="text"
          name="name" maxLength={100}
          aria-label="Your name"
          aria-required="true"
          aria-invalid={!!errors.name}
          placeholder="Your name"
          value={formData.name}
          readOnly={loading}
          onChange={onChange}
          required
          aria-describedby={errors.name ? "name-error" : undefined}
          className={`${inputBaseClass} ${getFieldClasses("name")}`}
        />
        {errors.name && <p id="name-error" className="-mt-3 text-sm font-medium text-red-700">Enter your name.</p>}

        <input
          type="email"
          name="email" maxLength={254}
          aria-label="Email"
          aria-required="true"
          aria-invalid={!!errors.email}
          placeholder="Email"
          value={formData.email}
          readOnly={loading}
          onChange={onChange}
          required
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`${inputBaseClass} ${getFieldClasses("email")}`}
        />
        {errors.email && <p id="email-error" className="-mt-3 text-sm font-medium text-red-700">Enter a valid email address.</p>}

        <input
          type="text"
          name="website" maxLength={300}
          aria-label="Website (optional)"
          placeholder="Your website (If exists)"
          value={formData.website}
          readOnly={loading}
          onChange={onChange}
          className={`${inputBaseClass} ${getFieldClasses("website")}`}
        />

        <textarea
          name="message" maxLength={4000}
          aria-label="Message"
          aria-required="true"
          aria-invalid={!!errors.message}
          placeholder="How can I help?*"
          rows="5"
          value={formData.message}
          readOnly={loading}
          onChange={onChange}
          required
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${inputBaseClass} ${getFieldClasses("message")} resize-none`}
        ></textarea>
        {errors.message && <p id="message-error" className="-mt-3 text-sm font-medium text-red-700">Enter a message.</p>}

        {Object.values(errors).some(Boolean) && (
          <p role="alert" className="sr-only">Check the highlighted fields.
          </p>
        )}
        <div className="flex flex-wrap items-center gap-5 pt-2">
          <Button
            type="button"
            onClick={onSubmit}
            aria-live="polite"
            className="contact-submit"
            aria-busy={loading}
            text={loading ? <><span className="send-spinner" aria-hidden="true" />Sending...</> : "Send Message"}
            disabled={loading}
          />
          <SocialLinks />
        </div>
        {slow && <p role="status" className="text-sm">Still sending. Please keep this page open.</p>}
        {failed === "blocked" && (
          <div role="alert" className="border-l-2 border-black pl-4 text-sm leading-relaxed">
            <p className="font-semibold">This preview can’t send email directly.</p>
            <p className="mt-1">Your message hasn’t been sent. Open the filled draft and press Send in Gmail.</p>
            <a href={gmailDraft(formData)} target="_blank" rel="noopener noreferrer"
              className="action mt-3">Open Gmail draft ↗</a>
            <p className="mt-2"><a className="underline" href={composeLink(formData)}>Use another email app</a></p>
            <p className="mt-1 break-all">{recipient}</p>
          </div>
        )}
        {failed && failed !== "blocked" && (
          <div role="alert" className="border-l-2 border-black pl-4 text-sm leading-relaxed">
            <p className="font-semibold">{failureText[failed] || "Submission failed (" + failed + ")."}</p>
            <p>Your message is still here.</p>
            {canRetry && embedded && <p className="mt-2">This preview may restrict email. Open the downloaded HTML in Chrome or use the local server.</p>}
            {canRetry && !embedded && <>
              <p className="mt-2">Delivery is unconfirmed. A retry may send a duplicate.</p>
              <button type="submit" data-direct="yes" className="my-2 underline font-semibold" formNoValidate>
                Retry in a new tab ↗
              </button>
            </>}
            <p className="mt-2"><a className="underline font-semibold" href={composeLink(formData)}>Open your email app</a> or email <span className="break-all">{recipient}</span>.</p>
          </div>
        )}
      </form>
    </div>
  );
};

export default ContactForm;
