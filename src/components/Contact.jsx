import React, { useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    location: "",
    work_type: "",
    message: "",
  });

  const [submitState, setSubmitState] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitState({ type: "", message: "" });

    const composedMessage = [
      "Hello Hafeez,",
      "",
      "I would like to discuss an opportunity with you.",
      "",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Company: ${form.company || "Not provided"}`,
      `Role: ${form.role || "Not provided"}`,
      `Location: ${form.location || "Not provided"}`,
      `Work Type: ${form.work_type || "Not provided"}`,
      `Details: ${form.message}`,
    ].join("\n");

    const whatsappSubmitUrl = `https://wa.me/919353391301?text=${encodeURIComponent(
      composedMessage
    )}`;

    const popup = window.open(
      whatsappSubmitUrl,
      "_blank",
      "noopener,noreferrer"
    );

    if (!popup) {
      setSubmitState({
        type: "error",
        message:
          "WhatsApp could not open automatically. Please allow popups and try again.",
      });
      return;
    }

    setSubmitState({
      type: "success",
      message:
        "Thanks for sharing your details. WhatsApp has opened with your pre-filled message.",
    });
  };

  return (
    <div className='xl:mt-1 flex xl:flex-row flex-col-reverse gap-8'>
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.8] bg-black-100 p-8 rounded-2xl'
      >
        <p className='text-secondary text-[14px] sm:text-[18px] tracking-wider'>Open for global opportunities</p>
        <h3 className={styles.sectionHeadText}>Let&apos;s Connect.</h3>
        <p className='mt-2 text-secondary text-[15px] leading-7'>
          If you are hiring for full-time, contract, or freelance work, please
          share a few details below.
        </p>

        <form onSubmit={handleSubmit} className='mt-10 flex flex-col gap-6'>
          <div className='grid md:grid-cols-2 gap-6'>
            <label className='flex flex-col'>
              <span className='text-white font-medium mb-3'>Your Name</span>
              <input
                type='text'
                name='name'
                value={form.name}
                onChange={handleChange}
                placeholder='John Doe'
                required
                className='bg-tertiary py-3 px-5 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
              />
            </label>

            <label className='flex flex-col'>
              <span className='text-white font-medium mb-3'>Your Email</span>
              <input
                type='email'
                name='email'
                value={form.email}
                onChange={handleChange}
                placeholder='you@company.com'
                required
                className='bg-tertiary py-3 px-5 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
              />
            </label>

            <label className='flex flex-col'>
              <span className='text-white font-medium mb-3'>Company</span>
              <input
                type='text'
                name='company'
                value={form.company}
                onChange={handleChange}
                placeholder='Company name'
                className='bg-tertiary py-3 px-5 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
              />
            </label>

            <label className='flex flex-col'>
              <span className='text-white font-medium mb-3'>Role</span>
              <input
                type='text'
                name='role'
                value={form.role}
                onChange={handleChange}
                placeholder='e.g. Full Stack Engineer'
                className='bg-tertiary py-3 px-5 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
              />
            </label>

            <label className='flex flex-col'>
              <span className='text-white font-medium mb-3'>Location</span>
              <input
                type='text'
                name='location'
                value={form.location}
                onChange={handleChange}
                placeholder='Country / Remote'
                className='bg-tertiary py-3 px-5 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
              />
            </label>

            <label className='flex flex-col'>
              <span className='text-white font-medium mb-3'>Work Type</span>
              <select
                name='work_type'
                value={form.work_type}
                onChange={handleChange}
                className='bg-tertiary py-3 px-5 text-white rounded-lg outline-none border-none font-medium'
              >
                <option value=''>Select work type</option>
                <option value='Full-time'>Full-time</option>
                <option value='Contract'>Contract</option>
                <option value='Freelance'>Freelance</option>
                <option value='Part-time'>Part-time</option>
              </select>
            </label>
          </div>

          <label className='flex flex-col'>
            <span className='text-white font-medium mb-3'>Message</span>
            <textarea
              rows={6}
              name='message'
              value={form.message}
              onChange={handleChange}
              placeholder='Please share your requirements and timeline.'
              required
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>

          <div className='flex flex-wrap gap-4'>
            <button
              type='submit'
              className='bg-tertiary py-3 px-8 rounded-xl outline-none text-white font-bold shadow-md shadow-primary'
            >
              Submit on WhatsApp
            </button>
          </div>

          {submitState.message && (
            <div
              className={`rounded-xl px-5 py-4 text-[14px] sm:text-[15px] ${
                submitState.type === "success"
                  ? "bg-[#1f3d2a] text-[#b7ffcf]"
                  : "bg-[#3f1f1f] text-[#ffc8c8]"
              }`}
            >
              {submitState.message}
            </div>
          )}
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className='xl:flex-1 xl:h-auto md:h-[560px] h-[430px]'
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");

