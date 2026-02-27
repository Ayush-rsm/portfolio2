import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
} from "lucide-react";
import { useToast } from "../hooks/use-toast";
import { useState } from "react";
import emailjs from "@emailjs/browser";

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs
      .sendForm(
        "service_vk9vao8",
        "template_c4rw41d",
        e.target,
        "090clGLkmamRengCf"
      )
      .then(
        () => {
          toast({
            title: "Message sent!",
            description:
              "Thank you for your message. I'll get back to you soon.",
          });
          e.target.reset();
          setIsSubmitting(false);
        },
        () => {
          toast({
            title: "Error",
            description: "Something went wrong. Please try again.",
          });
          setIsSubmitting(false);
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 relative bg-[#050A0F] text-[#EAEAEA]  select-none"
    >
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In{" "}
          <span className="text-[#00E6FF] drop-shadow-[0_0_1px_#00E6FF]">
            Touch
          </span>
        </h2>

        <p className="text-center text-[#9CA3AF] mb-12 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach out.
          I'm always open to discussing new opportunities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* LEFT SIDE */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6">
              Contact Information
            </h3>

            <div className="space-y-6">

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-cyan-500/10">
                  <Mail className="h-6 w-6 text-[#00E6FF]" />
                </div>
                <div>
                  <h4 className="font-medium">Email</h4>
                  <a
                    href="mailto:ayush_c@mt.iitr.ac.in"
                    className="text-[#9CA3AF] hover:text-[#00E6FF] transition-colors"
                  >
                    ayush_c@mt.iitr.ac.in
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-cyan-500/10">
                  <Phone className="h-6 w-6 text-[#00E6FF]" />
                </div>
                <div>
                  <h4 className="font-medium">Phone</h4>
                  <a
                    href="tel:7800388590"
                    className="text-[#9CA3AF] hover:text-[#00E6FF] transition-colors"
                  >
                    7800388590
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-cyan-500/10">
                  <MapPin className="h-6 w-6 text-[#00E6FF]" />
                </div>
                <div>
                  <h4 className="font-medium">Location</h4>
                  <p className="text-[#9CA3AF]">
                    Roorkee, Uttarakhand
                  </p>
                </div>
              </div>

            </div>

            {/* Socials */}
            <div className="pt-8">
              <h4 className="font-medium mb-4">Connect With Me</h4>
              <div className="flex space-x-4">

                <a
                  href="https://www.linkedin.com/in/ayushrsm45/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-full bg-cyan-500/10 transition-all duration-300 hover:bg-[#00E6FF] hover:scale-110 hover:shadow-[0_0_20px_rgba(0,230,255,0.3)]"
                >
                  <Linkedin className="h-5 w-5 text-[#00E6FF] group-hover:text-black" />
                </a>

                <a
                  href="https://x.com/Nagraj_Ayush"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-full bg-cyan-500/10 transition-all duration-300 hover:bg-[#00E6FF] hover:scale-110 hover:shadow-[0_0_20px_rgba(0,230,255,0.3)]"
                >
                  <Twitter className="h-5 w-5 text-[#00E6FF] group-hover:text-black" />
                </a>

                <a
                  href="https://www.instagram.com/ayush_rsm/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-full bg-cyan-500/10 transition-all duration-300 hover:bg-[#00E6FF] hover:scale-110 hover:shadow-[0_0_20px_rgba(0,230,255,0.3)]"
                >
                  <Instagram className="h-5 w-5 text-[#00E6FF] group-hover:text-black" />
                </a>

              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white/5 backdrop-blur-md p-8 rounded-lg border border-cyan-500/10">
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

            <form className="space-y-6" onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-md bg-[#0A141C] border border-cyan-500/10 focus:ring-2 focus:ring-[#00E6FF] focus:outline-none"
              />

              <input
                type="email"
                name="email"
                required
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-md bg-[#0A141C] border border-cyan-500/10 focus:ring-2 focus:ring-[#00E6FF] focus:outline-none"
              />

              <textarea
                name="message"
                required
                rows="4"
                placeholder="Hello, I'd like to talk about..."
                className="w-full px-4 py-3 rounded-md bg-[#0A141C] border border-cyan-500/10 focus:ring-2 focus:ring-[#00E6FF] focus:outline-none resize-none"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-[#00E6FF] text-black font-medium transition-all duration-300 hover:bg-[#00F7FF] hover:shadow-[0_0_20px_rgba(0,230,255,0.4)] disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                {!isSubmitting && <Send size={16} />}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};