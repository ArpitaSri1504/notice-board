import { useEffect, useState } from "react";

interface Notice {
  id: number;
  title: string;
  body: string;
  category: string;
  priority: string;
  publishDate: string;
}

export default function Home() {
  const [notices, setNotices] = useState<Notice[]>([]);

  const loadNotices = async () => {
    const res = await fetch("/api/notices");
    const data = await res.json();
    setNotices(data);
  };

  const deleteNotice = async (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this notice?"
    );

    if (!confirmDelete) return;

    await fetch(`/api/notices/${id}`, {
      method: "DELETE",
    });

    loadNotices();
  };

  useEffect(() => {
    loadNotices();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Notice Board</h1>

          <a href="/notice-form">
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              Add Notice
            </button>
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notices.map((notice) => (
            <div
              key={notice.id}
              className="bg-white p-4 rounded shadow"
            >
              {notice.priority === "Urgent" && (
                <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">
                  Urgent
                </span>
              )}

              <h2 className="text-xl font-semibold mt-2">
                {notice.title}
              </h2>

              <p className="mt-2">{notice.body}</p>

              <p className="mt-2 text-sm text-gray-500">
                Category: {notice.category}
              </p>

              <p className="text-sm text-gray-500">
                Date: {new Date(notice.publishDate).toLocaleDateString()}
              </p>

              <div className="flex gap-2 mt-4">
              <a href={`/editnotice?id=${notice.id}`}>
  <button className="bg-yellow-500 text-white px-3 py-1 rounded">
    Edit
  </button>
</a>
                <button
                  onClick={() => deleteNotice(notice.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}