import app from './app';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import cors from 'cors';
import mongoose from 'mongoose';
import router from './router';
dotenv.config();
const MONGO_URL = process.env.MONGO_URL;


app.use(bodyParser.json());
app.use(cookieParser());
app.use(compression());
app.use(cors(
    {   
        //origin: 'http://localhost:5173',
        credentials: true,
    }
));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

mongoose.Promise = global.Promise;
mongoose.connect(MONGO_URL);
mongoose.connection.on('error', (err) => {
    console.error('MongoDB connection error:', err);
});


app.use('/', router());




























