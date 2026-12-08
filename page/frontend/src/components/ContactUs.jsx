import { useState, useEffect } from 'react';
import axios from "axios";
import emailjs from '@emailjs/browser';
import { fetchCsvData } from '../utils/csvLoader';

const Contact = () => {
  const [contactInfo, setContactInfo] = useState({});
  const [status, setStatus] = useState("")
  const [items, setItems] = useState({
    from: "ULTRA Website",
    name: "",
    email: "",
    mes: "",
    last: "",
    number: ""
  })

  useEffect(() => {
    const loadContactData = async () => {
      try {
        const data = await fetchCsvData("ContactUs.csv");
        const info = {};
        data.forEach(row => {
          info[row.Key] = row.Value;
        });
        setContactInfo(info);
      } catch (error) {
        console.error("Error loading contact data:", error);
      }
    };
    loadContactData();
  }, []);


  const { name, email, mes, last, number } = items

  // console.log(items)
  const handle = (e) => {
    let { name, value } = e.target
    console.log(name)
    setItems({ ...items, [name]: value })
  }
  const onsubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting items:", items);

    const templateParams = {
      CompanyName: "ULTRA",
      from_name: `${items.name} ${items.last}`,
      from_email: items.email,
      phone: items.number,
      message: items.mes,
    };

    try {
      await emailjs.send(
        "service_dqvjtle",       // 🔑 Replace with your EmailJS Service ID
        "template_5exmyzg",      // 🔑 Replace with your EmailJS Template ID
        templateParams,
        "0yRRlv7x2k601mtuz"        // 🔑 Replace with your EmailJS Public Key
      );
      setStatus("✅ Message sent successfully! We'll get back to you soon.");
      setItems({ name: "", email: "", mes: "", last: "", number: "" });
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("❌ Failed to send message. Please try again.");
    }
  };
  return (
    <div className="relative min-h-screen py-24 px-4 transition-colors duration-300" >
      <h1 className="page-heading mb-12">Locate Us</h1>
      <div className="flex justify-center gap-3" id='map'>
        <iframe src={contactInfo.Map_Embed_URL} width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="rounded-lg w-full max-w-4xl"></iframe>
      </div>
      <div className="max-w-2xl mx-auto p-8 mt-12 bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 rounded-2xl shadow-xl transition-all duration-300 text-slate-600 dark:text-neutral-400 leading-relaxed text-center mb-16">
        <h2 className='text-2xl font-bold text-slate-800 dark:text-neutral-200 mb-4'>{contactInfo.Address_Title || 'Address'}</h2>
        <p>{contactInfo.Address_Line1}</p>
        <p>{contactInfo.Address_Line2}</p>
        <p className="mt-2 text-amber-600 dark:text-amber-500 font-semibold">
          Contact Number:{" "}
          <a href={`tel:+91${contactInfo.Phone}`} className="hover:underline">
            {contactInfo.Phone}
          </a>
        </p>
        {contactInfo.Email && (
          <p className="mt-1 text-amber-600 dark:text-amber-500 font-semibold">
            Email:{" "}
            <a href={`mailto:${contactInfo.Email}`} className="hover:underline">
              {contactInfo.Email}
            </a>
          </p>
        )}
      </div>
      <div className="max-w-4xl mx-auto scroll-mt-24" id="contact-form">
        <p className='text-center text-slate-600 dark:text-neutral-400 text-lg mb-8'>
          Let's get this conversation started. Tell us a bit about yourself, and we'll get in touch as soon as we can.
        </p>
        <div className="flex items-center justify-center my-3 relative">
          <div className="bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 w-full rounded-2xl shadow-xl p-8 transition-all duration-300">
            <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-neutral-100 mb-2">Contact Us</h2>
            <p className="text-center text-slate-500 dark:text-neutral-400 mb-8">
              We would love to hear from you.
            </p>
            <form className="space-y-6" onSubmit={onsubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-neutral-300">First name</label>
                  <input type="text" name='name' value={name} onChange={handle} className="mt-1 w-full bg-slate-50 dark:bg-neutral-800 border border-slate-300 dark:border-neutral-700 text-slate-900 dark:text-neutral-100 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-neutral-300">Last name</label>
                  <input type="text" name='last' value={last} onChange={handle} className="mt-1 w-full bg-slate-50 dark:bg-neutral-800 border border-slate-300 dark:border-neutral-700 text-slate-900 dark:text-neutral-100 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-neutral-300">Work email</label>
                  <input type="email" name='email' value={email} onChange={handle} className="mt-1 w-full bg-slate-50 dark:bg-neutral-800 border border-slate-300 dark:border-neutral-700 text-slate-900 dark:text-neutral-100 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-neutral-300">Phone Number</label>
                  <input type="number" name='number' value={number} onChange={handle} className="mt-1 w-full bg-slate-50 dark:bg-neutral-800 border border-slate-300 dark:border-neutral-700 text-slate-900 dark:text-neutral-100 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-neutral-300">Message</label>
                <textarea rows="4" name='mes' value={mes} onChange={handle} className="mt-1 w-full bg-slate-50 dark:bg-neutral-800 border border-slate-300 dark:border-neutral-700 text-slate-900 dark:text-neutral-100 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all resize-none"></textarea>
              </div>

              {status && (
                <p className="text-center text-sm font-medium text-amber-500">
                  {status}
                </p>
              )}

              <div>
                <button type="submit" className="w-full bg-amber-500 text-neutral-950 py-3 rounded-lg font-bold shadow-md hover:bg-amber-400 hover:shadow-[0_0_15px_rgba(245,158,11,0.5)] transition-all duration-300">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    // </div>
  )
}

export default Contact
