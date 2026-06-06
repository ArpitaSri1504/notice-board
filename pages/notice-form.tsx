import { useState } from "react";
import { useRouter } from "next/router";

export default function NoticeForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    body: "",
    category: "",
    priority: "Normal",
    publishDate: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/notices", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      router.push("/");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">
        Add Notice
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          className="border p-2 w-full"
          placeholder="Title"
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
        />

        <textarea
          className="border p-2 w-full"
          placeholder="Body"
          onChange={(e) =>
            setForm({
              ...form,
              body: e.target.value,
            })
          }
        />

        <input
          className="border p-2 w-full"
          placeholder="Category"
          onChange={(e) =>
            setForm({
              ...form,
              category: e.target.value,
            })
          }
        />

        <select
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({
              ...form,
              priority: e.target.value,
            })
          }
        >
          <option>Normal</option>
          <option>Urgent</option>
        </select>

        <input
          type="date"
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({
              ...form,
              publishDate: e.target.value,
            })
          }
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          type="submit"
        >
          Save Notice
        </button>
      </form>
    </div>
  );
}   