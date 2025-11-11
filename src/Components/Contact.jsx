import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();
  const [success, setSuccess] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID", // Replace with your EmailJS service ID
        "YOUR_TEMPLATE_ID", // Replace with your EmailJS template ID
        form.current,
        "YOUR_PUBLIC_KEY" // Replace with your EmailJS public key
      )
      .then(
        (result) => {
          console.log(result.text);
          setSuccess(true);
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-20 px-8 md:px-20 bg-gray-100 dark:bg-gray-900 transition-colors duration-500"
    >
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
          Contact <span className="text-blue-600 dark:text-yellow-400">Me</span>
        </h2>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Contact Form */}
          <form
            ref={form}
            onSubmit={sendEmail}
            className="flex-1 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md transition-all"
          >
            <div className="flex flex-col gap-4">
              <input
                type="text"
                name="from_name"
                placeholder="Your Name"
                required
                className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none"
              />
              <input
                type="email"
                name="from_email"
                placeholder="Your Email"
                required
                className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none"
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                required
                className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none"
              ></textarea>
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 dark:bg-yellow-400 dark:text-black dark:hover:bg-yellow-300 transition-all"
              >
                Send Message
              </button>
            </div>
          </form>

          {/* Contact Info */}
          <div className="flex-1 flex flex-col justify-center gap-6 text-gray-700 dark:text-gray-300">
            <p className="text-lg">
              📧 Email:{" "}
              <a href="mailto:shafiniazi554@gmail.com" className="underline">
                shafiniazi554@gmail.com
              </a>
            </p>
            <p className="text-lg">📞 Phone: +92-322-5039069</p>
            <p className="text-lg">
              🔗 LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/muhammad-shafiullah-khan-9b9b69347/"
                className="underline"
              >
                Muhammad Shafiullah Khan
              </a>
            </p>
            <p className="text-lg">
              💻 GitHub:{" "}
              <a href="https://github.com/shafiullah2002" className="underline">
                Shafiullah Khan
              </a>
            </p>
          </div>
        </div>

        {/* Success message */}
        {success && (
          <p className="mt-6 text-green-500">
            ✅ Message sent successfully! I will contact you soon.
          </p>
        )}

        {/* Footer */}
        <footer className="mt-12 text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} Muhammad Shafiullah Khan. All rights
          reserved.
        </footer>
      </div>
    </section>
  );
}

export default Contact;
