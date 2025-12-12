import CampoDeEntrada from "../CampoDeEntrada";
import CampoDeFormulario from "../CampoDeFormulario";
import "./FormularioDeEvento.css";
import Label from "../Label";
import TituloFormulario from "../TituloFormulario";
import { Botao } from "../Botao/Botao";
import ListaSuspensa from "../ListaSuspensa";


export function FormularioDeEvento({ temas, submeterEvento }) {

  function handleSubmit(formData) {
    const dataString = formData.get("dataEvento") + "T00:00:00";
    // console.log("Enviei", formData)
    const evento = {
      capa: formData.get("capa"),
      tema: temas.find(function (item) {
        return item.id == formData.get("tema")
      }),
      data: new Date(dataString),
      titulo: formData.get("nomeEvento")
      
    }
    submeterEvento(evento)
  }

  return (
    <form className="form-evento" action={handleSubmit}>
      <TituloFormulario>Preencha para criar um evento:</TituloFormulario>
      <div className="campos">

        <CampoDeFormulario>
          <Label htmlFor="nome">Qual o nome do evento?</Label>
          <CampoDeEntrada
            type="text"
            id="eventName"
            placeholder="Summer dev hits"
            name="nomeEvento"
            required
            />
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="eventDate">Qual é a data do evento?</Label>
          <CampoDeEntrada
            type="date"
            id="eventDate"
            name="dataEvento"
            required
          />
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="capa">Qual é o endereço da imagem da capa?</Label>
          <CampoDeEntrada
            type="text"
            id="capa"
            placeholder="http://..."
            name="capa"
            required
            />
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="tema">Tema do evento</Label>
          <ListaSuspensa 
            id="tema" 
            name="tema"
            itens={temas}
            required
          />
            
        </CampoDeFormulario>
      </div>
      <div className="acoes">
        <Botao>Criar evento</Botao>
      </div>
    </form>
  );
}
