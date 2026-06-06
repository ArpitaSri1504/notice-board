import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function EditNotice() {
  const router = useRouter();
  const { id } = router.query;

  const [form, setForm] = useState({
    title: "",
    body: "",
    category: "",
    priority: "Normal",
    publishDate: "",
  });

  useEffect(() => {
    if (!id) return;

    fetch(`/api/notices/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setForm({
          title: data.title || "",
          body: data.body || "",
          category: data.category || "",
          priority: data.priority || "Normal",
          publishDate: data.publishDate
            ? data.publishDate.split("T")[0]
            : "",
        });
      });
  }, [id]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch(`/api/notices/${id}`, {
      method: "PUT",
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
        Edit Notice
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          className="border p-2 w-full"
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
          placeholder="Title"
        />

        <textarea
          className="border p-2 w-full"
          value={form.body}
          onChange={(e) =>
            setForm({
              ...form,
              body: e.target.value,
            })
          }
          placeholder="Body"
        />

        <input
          className="border p-2 w-full"
          value={form.category}
          onChange={(e) =>
            setForm({
              ...form,
              category: e.target.value,
            })
          }
          placeholder="Category"
        />

        <select
          className="border p-2 w-full"
          value={form.priority}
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
          value={form.publishDate}
          onChange={(e) =>
            setForm({
              ...form,
              publishDate: e.target.value,
            })
          }
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Update Notice
        </button>
      </form>
    </div>
  );
}