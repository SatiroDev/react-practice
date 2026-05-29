import Button from "../../components/Button/Button";
import { useState } from "react";



function Home() {
    const [contador, setContador] = useState(0);

    function aumentar() {
        setContador(prev => prev + 1)
    }

    function diminuir () {
        setContador(prev => {
            if (prev > 0) {
                return prev - 1
            }
            return 0
        }
    )
    }

    function resetar() {
        setContador(0)
    }

    return (
        <div>
            <div>
                {contador}
            </div>
            <Button texto={'+'} onClick={aumentar} />
            <Button texto={'-'} onClick={diminuir} />
            <Button texto={'Resetar'} onClick={resetar} />


        </div>
    )
}

export default Home