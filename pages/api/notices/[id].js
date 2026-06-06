import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
  const id = Number(req.query.id);

  if (req.method === "GET") {
    const notice = await prisma.notice.findUnique({
      where: { id }
    });

    return res.status(200).json(notice);
  }

  if (req.method === "PUT") {
    const {
      title,
      body,
      category,
      priority,
      publishDate
    } = req.body;

    const notice = await prisma.notice.update({
      where: { id },
      data: {
        title,
        body,
        category,
        priority,
        publishDate: new Date(publishDate)
      }
    });

    return res.status(200).json(notice);
  }

  if (req.method === "DELETE") {
    await prisma.notice.delete({
      where: { id }
    });

    return res.status(200).json({
      message: "Deleted"
    });
  }

  return res.status(405).json({
    message: "Method not allowed"
  });
}