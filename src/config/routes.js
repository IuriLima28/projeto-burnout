const express = require("express")


const UsuarioController = require("../controllers/usuario_controller")
const AuthTarefaController = require("../controllers/auth/tarefa_controller")

function Routes(app) {
    app.get("/", (req, res) => { res.status(200).json({success: true})})

    app.post("/register", (req, res) => { UsuarioController.register(req, res)})
    app.post("/authenticate", (req, res) => { UsuarioController.authenticate(req, res)})

    

    /* Rotas Autenticadas */
    let authRoutes = express.Router()
    authRoutes.use( async (req, res, next) => { await UsuarioController.ValidateToken(req, res, next)})
    authRoutes.get("/", (req, res) => { AuthTarefaController.index(req, res)})
    app.use("/auth", authRoutes)

    
    authRoutes.get('/tarefa/:id', (req, res) => { AuthTarefaController.show(req, res)})
    authRoutes.post('/tarefa', (req, res) => { AuthTarefaController.register(req, res)})
    authRoutes.put('/tarefa/:id', (req, res) => { AuthTarefaController.update(req, res)})
    authRoutes.put('/tarefa/:id/status', (req, res) => { AuthTarefaController.patch(req, res)})
    authRoutes.delete('/tarefa/:id', (req, res) => { AuthTarefaController.delete(req, res)})
}



module.exports = Routes