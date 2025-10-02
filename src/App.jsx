import React from "react";
import CardJogador from '../src/components/CardJogador';
import Titulo from '../src/components/Titulo';
import lagostaJpeg from '../src/assets/lagostaJpeg.jpg'
import IchooseViolence from '../src/assets/IchooseViolence.png'
import lagostaComGarfo from '../src/assets/lagostaComGarfo.jpg'
import perfection from '../src/assets/perfection.webp'
import GetROTATED from '../src/assets/GetROTATED.jpg'
import Default from '../src/assets/Default.jpg'
import Cavalo from '../src/assets/Cavalo.webp'
import SkyrimBucket from '../src/assets/SkyrimBucket.jpg'

export default function App(){
  const jogadores = [
    {
      id:1,
      nome: "Lagosta",
      posicao: "IDK",
      time:"Crustacean",
      avaliacao:6,
      imagem: lagostaJpeg
    },
    {
      id:2,
      nome: "Carangueijo com Faca",
      posicao: "IDK",
      time:"Crustacean",
      avaliacao:7,
      imagem: IchooseViolence
    },
    {
      id:3,
      nome: "Lagosta com garfo",
      posicao: "IDK",
      time:"Crustacean",
      avaliacao:7,
      imagem: lagostaComGarfo
    },
    {
      id:4,
      nome: "Horseshoe crab",
      posicao: "GOD",
      time:"ancient bullshit",
      avaliacao:10000000000000,
      imagem: perfection
    },
    {
      id:5,
      nome: "Man that rotates Sharks",
      posicao: "IDK",
      time:"FishHandler",
      avaliacao:9,
      imagem: GetROTATED
    },
    {
      id:6,
      nome: "default",
      posicao: "ALL",
      time:"Noble team",
      avaliacao:10,
      imagem: Default
    },
    {
      id:7,
      nome: "Cavalo",
      posicao: "CAV",
      time:"CAVALO",
      avaliacao:5,
      imagem: Cavalo
    },
    {
      id:8,
      nome: "Flying Bucket",
      posicao: "SKY",
      time:"Skyrim",
      avaliacao:10,
      imagem: SkyrimBucket
    }
  ]
  return(
    <main
      style={{
        display: "flex",
        gap: "20px",
        justifyContent: "center",
        marginTop: "50px",
        flexWrap: "wrap"
      }}
      >
        <div style={{width: "100%"}}>
          <Titulo texto="Lista de lutadores"/>
        </div>
        {jogadores.map((j) => (
          <CardJogador key={j.id}{...j}/>
        ))
        }
    </main>
  )
}