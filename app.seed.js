import connectDB from "./src/db/database.js";
import userRepository from "./src/repositories/userRepository.js";
import postRepository from "./src/repositories/postRepository.js";

await connectDB();

const { default: User } = await import("./src/models/User.js");
const { default: Post } = await import("./src/models/Post.js");
await User.deleteMany({});
await Post.deleteMany({});
console.log("✅ Base de datos limpiada");

const gerardo = await userRepository.create({
    name: "Gerardo",
    lastName: "Perez",
    email: "gerardo.perez@tecsup.edu.pe",
    age: 20,
    phoneNumber: "+51 987 654 321",
    password: "Tecsup2024"
});

const maria = await userRepository.create({
    name: "Maria",
    lastName: "Lopez",
    email: "maria.lopez@tecsup.edu.pe",
    age: 21,
    phoneNumber: "+51 912 345 678",
    password: "Maria2024!"
});

const carlos = await userRepository.create({
    name: "Carlos",
    lastName: "Ramirez",
    email: "carlos.ramirez@tecsup.edu.pe",
    age: 22,
    phoneNumber: "+51 945 678 123",
    password: "Carlos2024"
});

console.log("✅ Usuarios creados:", [gerardo.name, maria.name, carlos.name]);

await postRepository.create({
    title: "Hello World",
    content: "Este es mi primer post en Social Media. Bienvenidos a todos!",
    user: gerardo._id,
    hashtags: ["nodejs", "mongodb", "tecsup"],
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80"
});

await postRepository.create({
    title: "Aprendiendo MongoDB",
    content: "MongoDB es una base de datos NoSQL muy potente para aplicaciones modernas.",
    user: maria._id,
    hashtags: ["mongodb", "nosql", "databases"],
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80"
});

await postRepository.create({
    title: "Express y Node.js",
    content: "Express facilita la creación de APIs RESTful. Es el framework más popular de Node.",
    user: carlos._id,
    hashtags: ["express", "api", "backend"],
    imageUrl: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&q=80"
});

console.log("✅ Posts creados");
console.log("🚀 Seed completado!");
process.exit(0);
