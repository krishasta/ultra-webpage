
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleUser } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';
import axios from "axios";
const Contact = () => {
  const [status, setStatus] = useState("")
  const [items, setItems] = useState({
    name: "",
    email: "",
    mes: "",
    last: "",
    phone: ""
  })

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

    try {
      const formData = new URLSearchParams();
      for (let key in items) formData.append(key, items[key]);
      const res = await axios.post("http://127.0.0.1:8000/contact/", formData, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      setStatus(res.data.message);
      setItems({ name: "", email: "", mes: "", last: "", number: "" });
    } catch {
      setStatus("Failed to send message");
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-screen py-24 px-4 transition-colors duration-300" >
      <h2 className="text-center font-bold tracking-tight text-4xl bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent mb-12">Locate Us</h2>
      <div className="flex justify-center gap-3" id='map'>

        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3748.172663684281!2d77.01465433378!3d11.004225359722506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859ffc10eed07%3A0x256b211ac1da99ce!2sPOPE%20PROFESSIONAL%20ACOUSTICS%20LTD!5e1!3m2!1sen!2sin!4v1751695194410!5m2!1sen!2sin" width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="rounded-lg w-full max-w-4xl"></iframe>
      </div>
      <div className="max-w-2xl mx-auto p-8 mt-12 bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 rounded-2xl shadow-xl transition-all duration-300 text-slate-600 dark:text-neutral-400 leading-relaxed text-center mb-16">
        <h2 className='text-2xl font-bold text-slate-800 dark:text-neutral-200 mb-4'>Address</h2>
        <p>No. 89, Rajiv Gandhi Nagar, Phase-1, 80 Feet Road, B.R. Layout, Sowri Palayam, Coimbatore</p>
        <p>Tamil Nadu - 641028</p>
        <p className="mt-2 text-amber-600 dark:text-amber-500 font-semibold cursor-pointer hover:underline">Contact Number: 9342245655</p>
      </div>

      <div className="max-w-4xl mx-auto">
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
