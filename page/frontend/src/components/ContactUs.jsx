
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
    <div className="bg-[linear-gradient(210deg,#000000,#00c6ff)] py-10 px-4  text-white" >
      <h2 className="text-center text-2xl font-bold mb-6 mt-10">Locate Us</h2>
      <div className="flex justify-center gap-3" id='map'>

        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3748.172663684281!2d77.01465433378!3d11.004225359722506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859ffc10eed07%3A0x256b211ac1da99ce!2sPOPE%20PROFESSIONAL%20ACOUSTICS%20LTD!5e1!3m2!1sen!2sin!4v1751695194410!5m2!1sen!2sin" width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="rounded-lg w-full max-w-4xl"></iframe>
      </div>
      <div className="  h-[190px] p-2 leading-6 m-auto">
        <h2 className='text-center '>Address </h2>
        <p className='text-center'>No. 89, Rajiv Gandhi Nagar, Phase-1, 80 Feet Road, B.R. Layout, Sowri Palayam,Coimbatore</p>
        <p className='text-center'>Tamil Nadu - 641028</p>
        <p className='text-center'>Contact Number - 9342245655</p>
      </div>
      <div className="">
        <div className="">
          <p className='text-center'>Let's get this conversation started.Tell us a bit about yourself,and we'll get in touch as soon as we can.</p>
          <div className=" inset-0 flex items-center justify-center my-3">
            <div className="bg-white w-full max-w-xl rounded-lg shadow-lg p-8 relative">
              <button className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl font-bold">&times;</button>
              <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">Contact Us</h2>
              <p className="text-center text-gray-600 mb-6">
                Let’s get this conversation started. Tell us a bit about yourself, and we’ll get in touch as soon as we can.
              </p>
              <form className="space-y-4 text-black" onSubmit={onsubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">First name</label>
                    <input type="text" name='name' value={name} onChange={handle} className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Last name</label>
                    <input type="text" name='last' value={last} onChange={handle} className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Work email</label>
                  <input type="email" name='email' value={email} onChange={handle} className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" />
                </div>

                <div>
                  <label className="block text-sm font-medium ">Phone Number</label>
                  <input type="number" name='number' value={number} onChange={handle} className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" />
                </div>

                <div>
                  <label className="block text-sm font-medium ">Message</label>
                  <textarea rows="4" type="input" name='mes' value={mes} onChange={handle} className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 "></textarea>
                </div>

                <div>
                  <button type="submit" className="w-full bg-teal-900 text-white py-3 rounded-md font-semibold hover:bg-teal-800 transition">
                    Contact Us
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
