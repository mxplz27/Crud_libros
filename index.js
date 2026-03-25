import express from 'express';
import fs from "fs";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

// Lee la data del archivo 
function readData() {
    try {
        const data = fs.readFileSync("./db.json");
        return JSON.parse(data);
    } catch (error) {
        console.log(error);
    }
}

// Escribir en el archivo json
const writeData = (data) => {
    try {
        fs.writeFileSync("./db.json", JSON.stringify(data));
    } catch (error) {
        console.log(error);
    }
};

readData();

app.get("/", (req, res) => {
    res.send("Bienvenido a mi primera API con Nodejs");
});

app.get("/books", (req, res) => {
    const data = readData();
    res.json(data.books);
});

app.get("/books/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const book = data.books.find((book) => book.id === id);
    res.json(book);
});

app.post("/books", (req, res) => {
    const data = readData();
    const body = req.body;
    const newBook = {
        id: data.books.length + 1,
        ...body,
    };
    data.books.push(newBook);
    writeData(data);
    res.json(newBook);
});

// Ruta PUT para actualizar un libro existente por su ID
app.put("/books/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const body = req.body;
    const bookIndex = data.books.findIndex((book) => book.id === id);
    data.books[bookIndex] = { ...data.books[bookIndex], ...body };
    writeData(data);
    res.json(data.books[bookIndex]);
});

// Ruta DELETE para eliminar un libro por su ID
app.delete("/books/:id", (req, res) => {
    // Leer los datos actuales
    const data = readData();

    // Obtener el ID del libro a eliminar desde los parámetros de la URL y convertirlo a número
    const id = parseInt(req.params.id);

    // Buscar el índice del libro en el array de libros usando el ID
    const bookIndex = data.books.findIndex((book) => book.id === id);

    // Si el libro existe, lo eliminamos del array usando splice
    data.books.splice(bookIndex, 1);

    // Guardamos los datos actualizados después de la eliminación
    writeData(data);

    // Enviamos una respuesta JSON indicando que el libro fue eliminado con éxito
    res.json({ message: "Book deleted successfully" });
});

app.listen(3000, () => {
    console.log('Servidor en el puerto 3000');
});