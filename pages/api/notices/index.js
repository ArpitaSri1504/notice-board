import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const notices = await prisma.notice.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

      return res.status(200).json(notices);
    }

    if (req.method === "POST") {
      const {
        title,
        body,
        category,
        priority,
        publishDate,
      } = req.body;

      if (!title || !body) {
        return res.status(400).json({
          message: "Title and Body required",
        });
      }

      const notice = await prisma.notice.create({
        data: {
          title,
          body,
          category: category || "",
          priority: priority || "Normal",
          publishDate: publishDate
            ? new Date(publishDate)
            : new Date(),
        },
      });

      return res.status(201).json(notice);
    }

    return res.status(405).json({
      message: "Method not allowed",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: error.message,
    });
  }
}