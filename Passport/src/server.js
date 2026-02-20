import express from 'express'
import session from 'express-session'
import cookieParser from 'cookie-parser'
import handlebars from 'express-handlebars'
import { initMongoDB } from './db/database.js'
import userRouter from './routers/user.router.js'
import viewRouter from  './routers/view.router.js'
import MongoStore from 'connect-mongo'
import {_dirname} from './utils.js'
import 'dotenv/config'
import passport from 'passport'
import './passport/github-strategy.js'
import './passport/local-strategy.js'


const StoreConfig = {
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URL,
        crypto: { secret: process.env.SECRET_KEY },
        ttl:180
    }),
    secret: process.env.SECRET_KEY,
    resave: true,
    saveUninitialized: false,
    cookie: {maxAge:180000}
}

const app= express()

app.use(express.json());
app.use (express.urlencoded({extended:true}))
app.use(cookieParser());
app.use(session(StoreConfig));

app.use(passport.initialize());
app.use(passport.session());

app.engine('handlebars', handlebars.engine())
app.set('views', `${_dirname}/views`)
app.set ('view engine', 'handlebars')

initMongoDB();


app.use('/api',userRouter)
app.use('/',viewRouter) 

app.listen(8080,()=>console.log ("Servidor Ok puerto 8080"))

