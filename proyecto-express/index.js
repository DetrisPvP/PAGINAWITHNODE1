import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express();

app.set('views', path.join(__dirname, 'views'))
app.use(express.static(path.join(__dirname, 'Public')));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/about', (req, res) => {
    res.render('about');
});

app.get('/contact', (req, res) => {
    res.render('contact');
});

app.get('/service', (req, res) => {
    res.render('service');
});

app.get('/team', (req, res) => {
    res.render('team');
});

app.get('/testimonial', (req, res) => {
    res.render('testimonial');
});

app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});