import { useState } from "react";
import "./App.css";
import Banner from "./components/Banner";
import { CardEvento } from "./components/CardEvento/CardEvento";
import FormularioDeEvento from "./components/FormularioDeEvento";
import Tema from "./components/Tema";

function App() {

  const temas = [
    {
      id: 1,
      nome: "Front-end"
    },
    {
      id: 2,
      nome: "Back-end"
    },
    {
      id: 3,
      nome: "Devops"
    },
    {
      id: 4,
      nome: "Inteligência Artificial"
    },
    {
      id: 5,
      nome: "Data Science"
    },
    {
      id: 6,
      nome: "Cloud"
    } 
  ]

  /* const eventos = [
    {
      capa: "https://br.web.img3.acsta.net/r_654_368/img/cf/61/cf61e8704539fbe8fed4deb72b060ffd.jpg",
      tema: temas[0],
      data: new Date(),
      titulo: "Mulheres no Front"
    }
  ] */

  const [eventos, setEventos] = useState([
    {
      capa: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlOZVyRCXsG74S75d6xTCUkAlhinUhkuzkdg&s",
      tema: temas[0],
      data: new Date(),
      titulo: "Mulheres no Front"
    }
  ]);

  function adicionarEvento(evento) {
    /* eventos.push(evento);
    console.log("eventos => ", eventos); */
    setEventos([...eventos, evento])
  }

  return (
    <main>
      <header>
        <img src="/logo.png" alt="" />
      </header>
      <Banner/>

      <FormularioDeEvento 
        temas={temas} 
        submeterEvento={adicionarEvento} //recomendado uso de useState
      />

      <section className="container">
        {temas.map(function (tema) {
          if (!eventos.some(function (evento) {
            return evento.tema.id ==  tema.id;
          })) {
            return null;
          }
          return (
            <section key={tema.id}>
              <Tema tema={tema}/>
              <div className="eventos">
                {eventos
                .filter(function (evento) {
                  return evento.tema.id == tema.id;
                })
                .map(function (evento, index) {
                  return <CardEvento evento={evento} key={index}/>
                })}
              </div>
            </section>
          )
        })}
      </section>

    </main>
  );
}

export default App;
