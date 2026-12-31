import { PrismaClient } from "@prisma/client"; // import Prisma

const prisma = new PrismaClient(); // create a connection to the database

// GET /api/users -> return all users
export async function GET() {
  const users = await prisma.user.findMany(); // read all users
  return Response.json(users); // send them back as JSON
}

// POST /api/users -> create a new user
export async function POST(req: Request) {
  const { name, dob } = await req.json(); // read data sent from the page
  const user = await prisma.user.create({ data: { name, dob } }); // save it
  return Response.json(user); // send back the saved user
}

// PUT /api/users -> update a user
export async function PUT(req: Request) {
  const { id, name, dob } = await req.json(); // read id and new values
  const user = await prisma.user.update({ where: { id }, data: { name, dob } }); // update it
  return Response.json(user); // send back the updated user
}

// DELETE /api/users -> delete a user
export async function DELETE(req: Request) {
  const { id } = await req.json(); // read the id to delete
  await prisma.user.delete({ where: { id } }); // delete it
  return Response.json({ ok: true }); // tell the page it worked
}
