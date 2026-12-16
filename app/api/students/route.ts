// Student Hub - API Route

let students = [
  { id: "1", name: "Rashmi Praveena", course: "ICT", age: 21 },
  { id: "2", name: "Chathuka Chamethma", course: "Business", age: 18 },
  { id: "3", name: "Venuri Parindya", course: "ICT", age: 20 },
  { id: "4", name: "Rehan Sathsara", course: "Engineering", age: 20 },
  { id: "5", name: "Kaveesha Amandi", course: "Business", age: 23 },
  { id: "6", name: "Lahiru Akalanka", course: "ICT", age: 27 },
  { id: "7", name: "Medini Baghya", course: "Business", age: 18 },
  { id: "8", name: "Amaya Kavindi", course: "Engineering", age: 20 },
];

// GET - Students la okkoma ganna
export async function GET() {
  return Response.json(students);
}

// POST - Aluth student kenek add karanna
export async function POST(request: Request) {
  const newStudent = await request.json();
  newStudent.id = Date.now().toString();
  students.push(newStudent);
  return Response.json(newStudent);
}