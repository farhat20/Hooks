import React from 'react'
import { useRef, useState } from 'react';

function Compteur() {
    const compteur = useRef(0);
    const [affichage, setAffichage] = useState(0);
    const inputRef = useRef(null);
    function incrementer() {
        compteur.current++;
        console.log(compteur.current);
    }
    return (
        <div>
            <input id="input" ref={inputRef} type="text" placeholder="Entrez un texte" />
            <button onClick={() => console.log(document.getElementById('input').value)}>Log Input</button>
            <br />
            <br />
            <h2>{affichage}</h2>
            <button onClick={incrementer}>+</button>
            <button onClick={() => setAffichage(compteur.current)}>
                Actualiser l'affichage
            </button>
        </div>
    );
}

export default Compteur
