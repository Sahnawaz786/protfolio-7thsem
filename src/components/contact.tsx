import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { contactSubmit } from "../api";

type FormData = {
  name: string;
  email: string;
  message: string;
};

const ContactForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const [dark, setDark] = useState(true);

  // Detect dark or light by checking body background
  useEffect(() => {
    const bg = window.getComputedStyle(document.body).backgroundColor;
    // Light mode body background ≈ rgb(250, 245, 255)
    setDark(!bg.includes("rgb(250"));
  }, []);

  const onSubmit = async (data: FormData) => {
    console.log("Form Submitted:", data);
    try {
      const response = await contactSubmit(data);
      console.log("API Response:", response);
      reset();
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Something went wrong. Please try again later.");
    }
  };

  // Dynamic colors
  const BG = dark ? "#1a0b2e" : "#faf5ff";
  const CARD = dark ? "linear-gradient(135deg, rgba(45,27,78,0.95), rgba(26,11,46,0.95))" : "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(250,245,255,0.95))";
  const TEXT = dark ? "#f0f9ff" : "#1a0b2e";
  const BORDER = dark ? "rgba(245,158,11,0.2)" : "rgba(139,92,246,0.2)";
  const INPUT_BG = dark ? "rgba(15,23,42,0.5)" : "rgba(255,255,255,0.8)";

  // Styles
  const wrapperStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: BG,
    padding: "40px 20px",
  };

  const containerStyle: React.CSSProperties = {
    width: "100%",
    maxWidth: "600px",
    padding: "48px",
    borderRadius: "24px",
    background: CARD,
    boxShadow: dark
      ? "0 20px 60px rgba(0,0,0,0.4)"
      : "0 20px 60px rgba(139,92,246,0.15)",
    backdropFilter: "blur(20px)",
    border: dark ? "1px solid rgba(148,163,184,0.1)" : "1px solid rgba(139,92,246,0.1)",
    color: TEXT,
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  };

  const labelStyle: React.CSSProperties = {
    fontWeight: 700,
    marginBottom: "10px",
    display: "block",
    fontSize: "15px",
    color: dark ? "#94a3b8" : "#6b7280",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  };

  const fieldStyle: React.CSSProperties = {
    display: "block",
    width: "100%",
    padding: "16px 18px",
    marginBottom: "24px",
    borderRadius: "12px",
    border: `1px solid ${BORDER}`,
    fontSize: "16px",
    backgroundColor: INPUT_BG,
    color: TEXT,
    transition: "all 0.2s ease",
    fontFamily: "inherit",
  };

  const errorStyle: React.CSSProperties = {
    color: dark ? "#fca5a5" : "#ef4444",
    fontSize: "14px",
    marginTop: "-18px",
    marginBottom: "16px",
    fontWeight: 600,
  };

  const buttonStyle: React.CSSProperties = {
    background: "linear-gradient(135deg, #f59e0b, #ec4899)",
    color: "#ffffff",
    padding: "16px 32px",
    border: "none",
    borderRadius: "12px",
    fontSize: "17px",
    fontWeight: 700,
    cursor: "pointer",
    width: "100%",
    transition: "all 0.3s ease",
    boxShadow: dark 
      ? "0 10px 30px rgba(245,158,11,0.3)"
      : "0 10px 30px rgba(139,92,246,0.2)",
    letterSpacing: "0.02em",
  };

  return (
    <div style={wrapperStyle}>
      <form style={containerStyle} onSubmit={handleSubmit(onSubmit)}>
        <h2 style={{ 
          textAlign: "center", 
          marginBottom: "40px",
          marginTop: 0,
          fontSize: 42,
          fontWeight: 900,
          letterSpacing: "-0.02em",
          background: "linear-gradient(135deg, #f59e0b, #ec4899)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text"
        }}>
          Get In Touch
        </h2>

        <label style={labelStyle}>Name</label>
        <input
          style={fieldStyle}
          {...register("name", { required: "Name is required" })}
          placeholder="Enter your name"
          onFocus={(e) => {
            e.currentTarget.style.borderColor = dark ? "#fbbf24" : "#8b5cf6";
            e.currentTarget.style.boxShadow = dark 
              ? "0 0 0 3px rgba(251,191,36,0.1)"
              : "0 0 0 3px rgba(139,92,246,0.1)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = BORDER;
            e.currentTarget.style.boxShadow = "none";
          }}
        />
        {errors.name && <p style={errorStyle}>{errors.name.message}</p>}

        <label style={labelStyle}>Email</label>
        <input
          style={fieldStyle}
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Invalid email format",
            },
          })}
          placeholder="Enter your email"
          onFocus={(e) => {
            e.currentTarget.style.borderColor = dark ? "#fbbf24" : "#8b5cf6";
            e.currentTarget.style.boxShadow = dark 
              ? "0 0 0 3px rgba(251,191,36,0.1)"
              : "0 0 0 3px rgba(139,92,246,0.1)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = BORDER;
            e.currentTarget.style.boxShadow = "none";
          }}
        />
        {errors.email && <p style={errorStyle}>{errors.email.message}</p>}

        <label style={labelStyle}>Message</label>
        <textarea
          style={{ ...fieldStyle, height: "140px", resize: "vertical" }}
          {...register("message", { required: "Message is required" })}
          placeholder="Write your message"
          onFocus={(e) => {
            e.currentTarget.style.borderColor = dark ? "#fbbf24" : "#8b5cf6";
            e.currentTarget.style.boxShadow = dark 
              ? "0 0 0 3px rgba(251,191,36,0.1)"
              : "0 0 0 3px rgba(139,92,246,0.1)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = BORDER;
            e.currentTarget.style.boxShadow = "none";
          }}
        />
        {errors.message && <p style={errorStyle}>{errors.message.message}</p>}

        <button 
          type="submit" 
          style={buttonStyle} 
          disabled={isSubmitting}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = dark
              ? "0 14px 40px rgba(245,158,11,0.4)"
              : "0 14px 40px rgba(139,92,246,0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = dark 
              ? "0 10px 30px rgba(245,158,11,0.3)"
              : "0 10px 30px rgba(139,92,246,0.2)";
          }}
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;