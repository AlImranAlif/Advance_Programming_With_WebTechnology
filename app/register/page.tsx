"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerSchema } from "./schema";

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: "",
    phone: ""
  });

  const [errors, setErrors] = useState<any>({});
  const [success, setSuccess] = useState("");
  //const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const result = registerSchema.safeParse({
      ...form,
      age: Number(form.age)
    });

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      setSuccess("");
      return;
    }
    setErrors({});
    setSuccess("Registration Successful!");

    // ✅ redirect after 2 seconds
    setTimeout(() => {
      router.push("/");
    }, 2000);
  };

  return (
    <div>
      <Link href="/">Home</Link>

      <h2>Registration</h2>

      <form onSubmit={handleSubmit}>

        <div>
          <input
            placeholder="Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <p style={{ color: "red" }}>{errors.name}</p>
        </div>

        <div>
          <input
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <p style={{ color: "red" }}>{errors.email}</p>
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <p style={{ color: "red" }}>{errors.password}</p>
        </div>

        <div>
          <input
            type="password"
            placeholder="Confirm Password"
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
          />
          <p style={{ color: "red" }}>{errors.confirmPassword}</p>
        </div>

        <div>
          <input
            placeholder="Age"
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />
          <p style={{ color: "red" }}>{errors.age}</p>
        </div>

        <div>
          <input
            placeholder="Phone"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <p style={{ color: "red" }}>{errors.phone}</p>
        </div>

        <button type="submit">Submit</button>
      </form>

      {/*  SUCCESS MESSAGE */}
      {success && (
        <p style={{ color: "green", marginTop: "10px" }}>
          {success}
        </p>
      )}
    </div>
  );
}