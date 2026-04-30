import {
  Mail
  
 } from "lucide-react";

const Contact = ({ onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-50">
      
      <div className="bg-white p-6 rounded-xl shadow-xl w-[340px] relative">
        
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4">Contact Me</h2>

        {/* Contact Links */}
        <div className="space-y-3 mb-4">
          
          <a 
            href="https://github.com/yourusername" 
            target="_blank"
            className="flex items-center gap-3 p-2 border rounded-lg hover:bg-gray-50"
          >
            <Mail size={18} />
            <span>GitHub</span>
          </a>

          <a 
            href="mailto:your@email.com"
            className="flex items-center gap-3 p-2 border rounded-lg hover:bg-gray-50"
          >
            <Mail size={18} />
            <span>Email</span>
          </a>

          <a 
            href="https://facebook.com/yourprofile" 
            target="_blank"
            className="flex items-center gap-3 p-2 border rounded-lg hover:bg-gray-50"
          >
            <Mail size={18} />
            <span>Facebook</span>
          </a>

        </div>

        {/* Divider */}
        <div className="text-center text-xs text-gray-400 mb-3">OR</div>

        {/* Contact Form */}
        <input className="border p-2 w-full mb-3 rounded" placeholder="Your Name" />
        <input className="border p-2 w-full mb-3 rounded" placeholder="Email" />
        <textarea className="border p-2 w-full mb-3 rounded" placeholder="Message" />

        <button className="bg-orange-600 text-white px-4 py-2 rounded w-full">
          Send
        </button>

      </div>
    </div>
  )
}

export default Contact