"use client";

import { useState } from "react";
import Link from "next/link";
import { registerSchema } from "./schema";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: "",
    phone: ""
  });

  const [errors, setErrors] = useState<any>({});
  const [submittedData, setSubmittedData] = useState<any>(null);

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const result = registerSchema.safeParse({
      ...form,
      age: Number(form.age)
    });

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      setSubmittedData(null);
      return;
    }

    setErrors({});
    setSubmittedData(form);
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
          <p>{errors.name}</p>
        </div>

        <div>
          <input
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <p>{errors.email}</p>
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <p>{errors.password}</p>
        </div>

        <div>
          <input
            type="password"
            placeholder="Confirm Password"
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
          />
          <p>{errors.confirmPassword}</p>
        </div>

        <div>
          <input
            placeholder="Age"
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />
          <p>{errors.age}</p>
        </div>

        <div>
          <input
            placeholder="Phone"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <p>{errors.phone}</p>
        </div>

        <button type="submit">Submit</button>
      </form>

      {/* SHOW ONLY AFTER VALIDATION SUCCESS */}
      {submittedData && (
        <div>
          <h3>Submitted Information</h3>

          <p>Name: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
          <p>Password: {submittedData.password}</p>
          <p>Age: {submittedData.age}</p>
          <p>Phone: {submittedData.phone}</p>
        </div>
      )}
    </div>
  );
}