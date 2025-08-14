const fastify = require("fastify");
const crypto = require("crypto");

const server = fastify();

const courses = [
  { id: "1", title: "Course 1" },
  { id: "2", title: "Course 2" },
  { id: "3", title: "Course 3" },
];

server.get("/courses", () => {
  return { courses };
});

server.post("/courses", (request, reply) => {
  const courseId = crypto.randomUUID();

  courses.push({ id: courseId, title: "New Course" });

  return reply.status(201).send({ courseId });
});

server.listen({ port: 3333 }).then(() => {
  console.log("🚀 HTTP server is running!");
});
