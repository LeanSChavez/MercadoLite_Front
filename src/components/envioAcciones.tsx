import { Button, Flex } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import type { EnvioPageDTO } from "@/dtos/envioPageDTO";

export const EnvioAcciones = ({ envio }: { envio: EnvioPageDTO }) => {
    const navigate = useNavigate();

    return (
        <Flex>
            <Button
                variant="plain"
                color="blue.600"
                onClick={() => navigate(`/envios/${envio.id}?modo=ver`)}
            >
                Ver
            </Button>
            <Button
                variant="plain"
                color="blue.600"
                onClick={() => navigate(`/envios/${envio.id}`)}
            >
                Editar
            </Button>
        </Flex>
    );
};
