import * as service from "../service/user.service.js"


export const getUser = async (req, res) => {
    try {
    const {email}= req.body         
        const user = await service.getUser(email)
        if (user) return user
        else res.json({ msg: 'Usuario no encontrado' })
    }
    catch (error) {
        throw new Error(error.message)                                                 
    }
}

export const githubResponse=async(req,res)=> {
    try{
        console.log(req.user)
        const {nombre,apellido,email,edad, password,isGithub}=req.user
        res.json({
            msg:"Usuario Logueado",
            user:{
            nombre,
            apellido,
            email,
            edad,
            //password, no deberia esta porque se viola el principio de minima exposicion
            isGithub
            }
        })

    }
    catch(error){
        throw new Error(error.message)
    }
}

export const register = async (req, res) => {
    try {
        const iduser = req.session.passport.user
        console.log ("en suer.controller-register",iduser)
        if(!iduser) res.status(401).json({ msg: 'user exist' })
        else res.redirect('/login')     
    }
    catch (error){ throw new Error (error.message)}
}

export const login = async (req, res) => {
    try {
        const userLogin=req.user //lo que estoy aprovechar que la seserialización ya cargo los datos en req.user entonces no es necesario hacer estas lineas 
                                 //const {email,password}=req.body    
                                 //const userLogin = await service.login(email, password) porque eso ya lo hizo passport
        console.log ("en user.controller-login",userLogin)   
        if (userLogin) { 
            const nombre=userLogin.nombre
            req.session.info = {
                loggedIn: true,
                contador: 1,
                username: nombre,
                admin: "userSession"
            }
            //res.json({ msg: 'Bienvenidos' })
            return res.redirect(`/profile-github?message=Bienvenido`)
        }
        else  return res.redirect('/login?message=Correo o contraseña incorrecta')
        
    }
    catch(error){throw new Error (error.message)}
}

 export const infoSession = async (req,res)=> {
     try {
        const cookies = req.cookies
        res.json({
            session: req.session,
            sessionid: req.sessionID,
            //n:console.log(req.cookies),
            cookies: req.cookies
        })
    }
    catch (error) {
        throw new Error (error.message)
    }
}

 export const visit= async (req,res)=> {
    try {
        if (req.session.info.loggedIn && req.session.info.contador++) {
            res.json({msg:`${req.session.info.username} ha visitado el sitio ${req.session.info.contador} veces`})
        }
        else return null
    }
    catch (error) {
        throw new Error(error.message)
     }
       
}

/*export const logout = async (req, res) => {
    try {
        req.session.destroy()
        res.json({ msg:'sesion cerrada'})
    }
    catch (error) {
        throw new Error(error.message)
    }
}*/

export const logout = async (req, res) => {
    try {
        req.session.destroy(err => {
            if (err) return res.status(500).json({ msg: 'Error al cerrar sesión' });

            // Eliminar la cookie del navegador
            res.clearCookie('connect.sid');

            //res.json({ msg: 'Sesión cerrada correctamente' });
            return res.redirect('/login?message=Sesion cerrada correctamente')
        });
    }
    catch (error) {
        throw new Error(error.message);
    }
}


