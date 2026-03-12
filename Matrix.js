function matrix(num){
    for (let i = 0; i < num; i++){
        let fila = "";

        for (let j = 0; j< num; j++){
            fila += "[" + i + "," + j + "]";
    }

    console.log(fila);
    }
}
matrix(2);

