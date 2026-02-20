import * as services from '../service/user.service.js';
import passport from "passport";
import { Strategy as GithubStrategy } from 'passport-github2';
import 'dotenv/config'

const strategyConfig = {
    clientID: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    callbackURL: process.env.CALLBACK_URL
 }

const registerOrLogin = async (accessToken, refreshToken, profile, done) => {
    try {
        console.log ("en github-strategy-registerOrLogin", profile)
        const email=profile._json.email ?? ''
        const completeName=profile._json.name ?? ''
        const completeNamePart= completeName.split(' ')
        const nombre = completeNamePart[0] || 'GitHubUser';
        const apellido = completeNamePart.slice(1).join(' ') || 'isGithubUser'; //La explicacion esta abajo
        const user = await services.getUser(email)
        if (user) return done(null, user);// si existe el usuario en nuestra base de datos, con esta liena se ejecuta el callback url
        const newUser = await services.register({
          nombre,
          apellido,
          email,
          password:' ',
          isGithub:true  
        }); // si el usuario no esta en nuestra base de datos entonces se lo registra..ya no guardamos password pero por el modelo ponemos un string vacio
        return done(null, newUser);
    } catch (error) {
        console.log(error);
        return done(error);
    }
};


passport.use('github', new GithubStrategy(strategyConfig,registerOrLogin));


passport.serializeUser((user, done) => {
    done(null, user._id)
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await services.getUserById(id);
        return done(null, user);
    } catch (error) {
        done(error)
    }
});



