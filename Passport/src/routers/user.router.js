import { Router } from "express"
const router = Router()

import { register,login, logout, visit,githubResponse, infoSession } from '../controllers/user.controller.js'
import { validateLogin } from "../middkewares/validateLogin.js"
import passport from "passport"

router.post('/register', passport.authenticate('register'), register)
router.post('/login', passport.authenticate('login'),login)


router.get('/register-github', passport.authenticate('github',{scope:['user:email']}))

router.get('/profile', passport.authenticate('github',{
  failureRedirect:'/login',
  successRedirect:'/profile-github',
  passReqToCallback:true
}))

/*router.get('/profile', passport.authenticate('github', { failureRedirect: '/login' }), (req, res) => {
  // solo una respuesta
  res.redirect('/profile-github');
});*/

router.get('/logout', logout)

router.get('/secret-endpoint',validateLogin, visit)

router.get ('/info',validateLogin, infoSession)


export default router


