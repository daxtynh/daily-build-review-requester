"use client";

import { useState } from "react";
import {
  Star,
  Copy,
  Check,
  MessageSquare,
  Mail,
  Smartphone,
  Sparkles,
  ArrowRight,
  Building2,
  Users,
  TrendingUp,
} from "lucide-react";

type MessageTone = "friendly" | "professional" | "casual";
type MessageLength = "short" | "medium" | "long";

interface BusinessInfo {
  businessName: string;
  customerName: string;
  serviceProvided: string;
  reviewLink: string;
}

const messageTemplates = {
  friendly: {
    short: (info: BusinessInfo) =>
      `Hi ${info.customerName}! Thanks for choosing ${info.businessName}. If you have a moment, we'd love a quick Google review: ${info.reviewLink}`,
    medium: (info: BusinessInfo) =>
      `Hi ${info.customerName}! Thank you so much for trusting ${info.businessName} with your ${info.serviceProvided}. Your feedback means the world to us! If you were happy with our service, would you mind leaving us a quick Google review? It really helps other customers find us. ${info.reviewLink} Thanks again!`,
    long: (info: BusinessInfo) =>
      `Hi ${info.customerName}!\n\nThank you so much for choosing ${info.businessName} for your ${info.serviceProvided}! We truly appreciate your trust in us.\n\nWe're always striving to provide the best service possible, and your feedback helps us do just that. If you had a positive experience, we'd be incredibly grateful if you could take a moment to share it on Google.\n\nHere's the link: ${info.reviewLink}\n\nYour review not only helps us grow but also helps other customers discover quality service. Thank you again for your support!\n\nWarm regards,\n${info.businessName}`,
  },
  professional: {
    short: (info: BusinessInfo) =>
      `Dear ${info.customerName}, Thank you for your business. We would appreciate your feedback: ${info.reviewLink} - ${info.businessName}`,
    medium: (info: BusinessInfo) =>
      `Dear ${info.customerName},\n\nThank you for choosing ${info.businessName} for your ${info.serviceProvided}. We value your business and would appreciate it if you could take a moment to share your experience on Google.\n\nReview link: ${info.reviewLink}\n\nThank you for your time.\n\nBest regards,\n${info.businessName}`,
    long: (info: BusinessInfo) =>
      `Dear ${info.customerName},\n\nOn behalf of ${info.businessName}, I wanted to personally thank you for choosing us for your ${info.serviceProvided}.\n\nWe take great pride in delivering quality service, and we hope that your experience with us met your expectations. Customer feedback is invaluable to our continuous improvement efforts.\n\nIf you were satisfied with our service, we would be most grateful if you could share your experience by leaving a review on Google. Your feedback helps potential customers make informed decisions and allows us to maintain our high standards.\n\nPlease use this link to leave your review: ${info.reviewLink}\n\nThank you for your time and for choosing ${info.businessName}. We look forward to serving you again.\n\nWith appreciation,\n${info.businessName}`,
  },
  casual: {
    short: (info: BusinessInfo) =>
      `Hey ${info.customerName}! Loved working with you. Drop us a review if you get a sec? ${info.reviewLink} Cheers!`,
    medium: (info: BusinessInfo) =>
      `Hey ${info.customerName}! Just wanted to say thanks for letting us handle your ${info.serviceProvided}. It was great working with you! If you've got a minute, we'd really appreciate a quick review on Google - it helps more than you know! ${info.reviewLink} Cheers from the ${info.businessName} team!`,
    long: (info: BusinessInfo) =>
      `Hey ${info.customerName}!\n\nHope this message finds you well! Just wanted to reach out and say a huge THANK YOU for trusting us with your ${info.serviceProvided}. It was awesome working with you!\n\nQuick favor - if you've got a spare minute and you're happy with how things went, we'd really appreciate a Google review. It's crazy how much those little stars help small businesses like ours get found by new customers.\n\nHere's the link if you're up for it: ${info.reviewLink}\n\nNo pressure at all though - we're just grateful for your business!\n\nTake care,\nThe ${info.businessName} crew`,
  },
};

export default function Home() {
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo>({
    businessName: "",
    customerName: "",
    serviceProvided: "",
    reviewLink: "",
  });
  const [tone, setTone] = useState<MessageTone>("friendly");
  const [length, setLength] = useState<MessageLength>("medium");
  const [copied, setCopied] = useState(false);
  const [showEmailSignup, setShowEmailSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const generatedMessage =
    businessInfo.businessName && businessInfo.customerName
      ? messageTemplates[tone][length](businessInfo)
      : "";

  const handleCopy = async () => {
    if (generatedMessage) {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // In production, this would send to an API
      console.log("Email submitted:", email);
      setEmailSubmitted(true);
      setShowEmailSignup(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-xl text-slate-800">
              ReviewFlow
            </span>
          </div>
          <button
            onClick={() => setShowEmailSignup(true)}
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Get Updates
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 pt-16 pb-12 text-center">
        <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          Free forever - no signup required
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">
          Turn Happy Customers Into
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">
            5-Star Google Reviews
          </span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
          Generate personalized review request messages in seconds. Copy, paste,
          and watch your Google reviews grow.
        </p>
      </section>

      {/* Main Tool */}
      <section className="max-w-4xl mx-auto px-4 pb-16">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          {/* Input Section */}
          <div className="p-6 md:p-8 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-800 mb-6">
              Your Business Details
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Business Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Joe's Plumbing"
                  value={businessInfo.businessName}
                  onChange={(e) =>
                    setBusinessInfo({
                      ...businessInfo,
                      businessName: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Customer Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Sarah"
                  value={businessInfo.customerName}
                  onChange={(e) =>
                    setBusinessInfo({
                      ...businessInfo,
                      customerName: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Service Provided
                </label>
                <input
                  type="text"
                  placeholder="e.g., water heater installation"
                  value={businessInfo.serviceProvided}
                  onChange={(e) =>
                    setBusinessInfo({
                      ...businessInfo,
                      serviceProvided: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Google Review Link
                </label>
                <input
                  type="url"
                  placeholder="Your Google Business review URL"
                  value={businessInfo.reviewLink}
                  onChange={(e) =>
                    setBusinessInfo({
                      ...businessInfo,
                      reviewLink: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Tone & Length Selection */}
          <div className="p-6 md:p-8 bg-slate-50 border-b border-slate-200">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  Message Tone
                </label>
                <div className="flex gap-2">
                  {(["friendly", "professional", "casual"] as const).map(
                    (t) => (
                      <button
                        key={t}
                        onClick={() => setTone(t)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          tone === t
                            ? "bg-amber-500 text-white shadow-md"
                            : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                        }`}
                      >
                        {t.charAt(0).toUpperCase() + t.slice(1)}
                      </button>
                    )
                  )}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  Message Length
                </label>
                <div className="flex gap-2">
                  {(["short", "medium", "long"] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => setLength(l)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        length === l
                          ? "bg-amber-500 text-white shadow-md"
                          : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                      }`}
                    >
                      {l.charAt(0).toUpperCase() + l.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Output Section */}
          <div className="p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">
                Your Message
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  disabled={!generatedMessage}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    generatedMessage
                      ? copied
                        ? "bg-green-500 text-white"
                        : "bg-amber-500 hover:bg-amber-600 text-white shadow-md"
                      : "bg-slate-200 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" /> Copy Message
                    </>
                  )}
                </button>
              </div>
            </div>
            <div
              className={`min-h-[200px] p-4 rounded-lg border ${
                generatedMessage
                  ? "bg-white border-slate-200"
                  : "bg-slate-50 border-dashed border-slate-300"
              }`}
            >
              {generatedMessage ? (
                <p className="text-slate-700 whitespace-pre-wrap">
                  {generatedMessage}
                </p>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400">
                  <p>
                    Fill in your business details above to generate a message
                  </p>
                </div>
              )}
            </div>

            {/* Send Options */}
            {generatedMessage && (
              <div className="mt-4 flex flex-wrap gap-3">
                <span className="text-sm text-slate-500">Send via:</span>
                <a
                  href={`sms:?body=${encodeURIComponent(generatedMessage)}`}
                  className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-amber-600 transition-colors"
                >
                  <Smartphone className="w-4 h-4" /> Text
                </a>
                <a
                  href={`mailto:?subject=We'd love your feedback!&body=${encodeURIComponent(generatedMessage)}`}
                  className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-amber-600 transition-colors"
                >
                  <Mail className="w-4 h-4" /> Email
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(generatedMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-amber-600 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-slate-900 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
            Why Google Reviews Matter
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-14 h-14 bg-amber-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Rank Higher on Google
              </h3>
              <p className="text-slate-400">
                More reviews = better local search rankings. Show up when
                customers search for services like yours.
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-amber-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Win More Customers
              </h3>
              <p className="text-slate-400">
                93% of consumers read reviews before buying. Stand out from
                competitors with a strong review profile.
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-amber-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Build Trust Instantly
              </h3>
              <p className="text-slate-400">
                Social proof from real customers builds credibility faster than
                any ad campaign.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative">
              <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">
                Enter Your Details
              </h3>
              <p className="text-slate-600">
                Add your business name, customer name, and Google review link.
              </p>
              <ArrowRight className="hidden md:block absolute top-5 -right-4 w-8 h-8 text-slate-300" />
            </div>
            <div className="relative">
              <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">
                Customize Your Message
              </h3>
              <p className="text-slate-600">
                Choose your preferred tone and length for the perfect message.
              </p>
              <ArrowRight className="hidden md:block absolute top-5 -right-4 w-8 h-8 text-slate-300" />
            </div>
            <div>
              <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">
                Send & Collect Reviews
              </h3>
              <p className="text-slate-600">
                Copy the message or send directly via text, email, or WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-amber-500 to-orange-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Get More Reviews?
          </h2>
          <p className="text-amber-100 mb-8 text-lg">
            Start generating review requests now - it&apos;s completely free.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 bg-white text-amber-600 px-8 py-3 rounded-lg font-semibold hover:bg-amber-50 transition-colors shadow-lg"
          >
            Start Generating Messages
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-amber-400 to-orange-500 rounded flex items-center justify-center">
                <Star className="w-4 h-4 text-white" />
              </div>
              <span className="font-medium text-slate-700">ReviewFlow</span>
            </div>
            <p className="text-sm text-slate-500">
              Free tool for local businesses. No signup required.
            </p>
            <button
              onClick={() => setShowEmailSignup(true)}
              className="text-sm text-amber-600 hover:text-amber-700 font-medium"
            >
              Get notified about new features
            </button>
          </div>
        </div>
      </footer>

      {/* Email Signup Modal */}
      {showEmailSignup && !emailSubmitted && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Get Updates
            </h3>
            <p className="text-slate-600 mb-6">
              Be the first to know when we add new features like bulk messaging,
              QR codes, and analytics.
            </p>
            <form onSubmit={handleEmailSubmit}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all mb-4"
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowEmailSignup(false)}
                  className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg text-slate-600 font-medium hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 bg-amber-500 text-white rounded-lg font-medium hover:bg-amber-600 transition-colors"
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Email Success Toast */}
      {emailSubmitted && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <Check className="w-5 h-5" />
          Thanks! We&apos;ll keep you updated.
        </div>
      )}
    </div>
  );
}
