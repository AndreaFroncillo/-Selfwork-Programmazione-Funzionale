const creaConvertitoreValuta = (tassoDiCambio) => {
    return (importo) => {
        return importo * tassoDiCambio;
    };
};

const euroDollaro = creaConvertitoreValuta(1.17);

console.log(euroDollaro(100));
console.log(euroDollaro(50)); 