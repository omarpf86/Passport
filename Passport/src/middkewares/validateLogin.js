

export const validateLogin = (req, res, next) => {
    const user = req.user;

    if (user?.isGithub) return next();

    if (req.session?.info?.loggedIn) return next();

    return res.status(401).send('No está autorizado');
}

