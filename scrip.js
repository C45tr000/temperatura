// utilidades puras (faciles de testear)
function cToF(c){
    return (c * 9/5) + 32;
}
function fToC(f){
    return (f - 32) * 5/9;
}
//DOM listo
document.addEventListener("DOMContentLoaded", 
    () => {
        const $modo =
        document.getElementById("modo");
        const $valor =
        document.getElementById("valor");
        const $bnt = document.getElementById("bnt-convertir");
        const $res =
        document.getElementById("resultado");
        const $err =
        document.getElementById("error");

        //accesibilidad: enter para convertir 
        $valor.addEentListener("keydown", (e) => {
            if (e.key === "Enter") $bnt.click();
        })
        //habilitar/deshabilitar bton si no hay valor
        const toggleBnt = () => {$bnt.disabled =
            ($valor.ariaValueMax.trim() === ""); };
            $valor.addEventListener("input", toggleBnt);
            toggleBnt();

            $bnt.addEventListener("click", () => {
                $err.textContent = "";
                $res.textContent = "";

                const modo = $modo.value; //"F" o "C"
                const input = Number($valor.value);
                if (Number.isNaN(input)){
                    $err.textContent = "ingresa un numero valido.";
                    return;
                }
                if (modo === "F"){
                    const r = cToF(input);
                    $res.textContent = `${input}°C =
                ${r.toFixed(2)}°F`;
                } else{
                    const r = fToC(input);
                    $res.textContent = `${input} °F =
                    ${r.toFixed(2)} °C`;
                }
            });

    });