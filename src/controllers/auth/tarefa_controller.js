const Tarefa = require('../../models/tarefa')
const {Sequelize} = require('sequelize')

class TarefaController{
    static async register(req, res){
        console.log("teste")
        const { nome } = req.body

        let criador = req.user 
        Tarefa.usuarioID = criador.id
        let tarefa = await Tarefa.create({
            nome: nome,
            usuarioID: criador.id

    });
    tarefa.save();
    res.send(JSON.stringify(tarefa));

    }

    static async show(req, res){
    const {id} = req.params;
    let tarefa = await Tarefa.findOne({where: {id, usuarioID: req.user.id}});



        res.send(JSON.stringify(tarefa))
    }
    static async update(req, res){ 
        const {id} = req.params;
        const {nome} = req.body;
        
        
        let tarefa = await Tarefa.findOne({where: {id, usuarioID: req.user.id}});
       
        tarefa.nome = nome;


        await tarefa.save();


        res.send(JSON.stringify({success: true}))



    }
    static async patch(req, res){ 
        const {id} = req.params;
        const {status} = req.body;


        let tarefa = await Tarefa.findOne({where: {id, usuarioID: req.user.id}});

        const statusAntigo = await Tarefa.findByPk(id);

        console.log(statusAntigo)
        let tacerto = false 

        console.log("console 1")


        if(status == "em_desenvolvimento" && statusAntigo.status == "criado"){tacerto = true}
        else if(status == "concluido" && statusAntigo.status == "em_desenvolvimento"){tacerto = true}
        else{
             res.send(JSON.stringify({success: false}))
             return
            }

        console.log("console 2")


        if(tacerto = true){
        tarefa.status = status;}

        console.log("console 3")



        await tarefa.save();

        console.log("console 4")

        res.status(200).json({tarefa})




    }
    static async delete(req, res){
        const { id } = req.params;
        let tarefa = await Tarefa.findByPk(id);
        tarefa.destroy();

        res.send(JSON.stringify({ success : true }));
    }


    

}

module.exports = TarefaController