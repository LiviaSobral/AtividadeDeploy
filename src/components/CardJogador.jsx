import "./CardJogador.css"
import React from "react";
export default function CardJogador({nome, posicao,time, avaliacao, imagem}){
    return(
        <article className="card-jogador">
            <div className="cabecalho">
                <img src={imagem} alt={nome} className="jogadorImg" />
            
                <div className="info">
                    <h3 className="nome">{nome}</h3>
                    <span className="etiqueta">{posicao}</span>  
                </div>
            </div>
            <div className="meta">
                <span><strong>Time:</strong> {time}</span>
                <span><strong>Avaliação:</strong>{avaliacao}</span>
            </div>
        </article>
    )
}