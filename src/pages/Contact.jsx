import { useState } from 'react';
import Layout from '../components/Layout';
import toast, { Toaster } from 'react-hot-toast';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill all required fields.'); return;
    }
    toast.success('Message sent! We\'ll reply within 24 hours.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <Layout>
      <Toaster />
      <div className="max-w-2xl space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Contact & Support 📞</h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-2">
          {[
            { icon:'📧', label:'Email',    value:'support@airbooking.pk' },
            { icon:'📞', label:'Phone',    value:'+92 300 1234567'        },
            { icon:'🕐', label:'Hours',    value:'24/7 Support'           },
          ].map(c => (
            <div key={c.label} className="bg-teal-50 dark:bg-teal-900 rounded-xl p-4 text-center">
              <div className="text-2xl mb-1">{c.icon}</div>
              <p className="text-xs text-teal-600 dark:text-teal-300 font-medium">{c.label}</p>
              <p className="text-sm text-teal-800 dark:text-teal-100">{c.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <h2 className="font-semibold text-gray-700 dark:text-white mb-4">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Name*</label>
                <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Ahmed Khan"
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white"/>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Email*</label>
                <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@email.com"
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white"/>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Subject</label>
              <input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="Booking issue..."
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white"/>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Message*</label>
              <textarea rows={4} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Describe your issue..."
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white resize-none"/>
            </div>
            <button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg font-semibold transition">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}