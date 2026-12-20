import React, { useRef, useState } from "react";
import { submitMessage } from "./delivery";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import SuccessModal from "./SuccessModal";



const Contact = () => {
  const pending = useRef(false);
  const [failed, setFailed] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [slow, setSlow] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (formData) => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = true;

    if (!formData.email.trim()) {
      newErrors.email = true;
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)) {
      newErrors.email = true;
    }

    if (!formData.message.trim()) newErrors.message = true;

    setErrors(newErrors);
    return Object.keys(newErrors)[0];
  };

  const handleSubmit = async (e) => {
    const direct = e.nativeEvent.submitter?.dataset.direct === "yes";
    if (!direct || pending.current) e.preventDefault();
    if (pending.current) return;
    const form = e.currentTarget.form || e.currentTarget;
    const data = new FormData(form);
    const fields = Object.fromEntries(["name", "email", "website", "message"].map(key =>
      [key, String(data.get(key) || "").trim()]
    ));
    setFailed(false);
    setFormData(fields);
    const first = validate(fields);
    if (first) {
      e.preventDefault();
      form.elements.namedItem(first).focus();
      return;
    }
    if (direct) return;
    pending.current = true;
    setLoading(true);
    const slowTimer = setTimeout(() => setSlow(true), 6000);
    // Start the request immediately. Keep feedback visible even on instant failures.
    const visible = new Promise(resolve => setTimeout(resolve, 750));
    try {
      await submitMessage(fields);
      await visible;
      setShowSuccess(true);
      setFormData({ name: "", email: "", website: "", message: "" });
      setErrors({});
    } catch (error) {
      await visible;
      setFailed(error.message || "unconfirmed");
    } finally {
      clearTimeout(slowTimer);
      setSlow(false);
      pending.current = false;
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFailed(false);
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  return (
    <section id="contact" className="py-20 bg-primary-white relative">
      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} />}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-h2 tracking-tight font-normal mb-12">
          Contact <span className="font-extrabold">Me</span>
        </h2>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          <ContactForm
            slow={slow}
            failed={failed}
            formData={formData}
            errors={errors}
            loading={loading}
            onChange={handleChange}
            onSubmit={handleSubmit}
          />
          <ContactInfo />
        </div>
      </div>
    </section>
  );
};

export default Contact;
