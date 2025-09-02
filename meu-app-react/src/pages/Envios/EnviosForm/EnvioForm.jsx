
import AddBoxIcon from "@mui/icons-material/AddBox";
import { Card } from '@mui/material';

function EnvioForm() {
    return (
        
        <div>
            Tela de formulário
            <Card>
                <CardContent>
                    <Typography>
                        Tela de formulário
                    </Typography>
                    <FormControl>
                        <InputLabel>Nome</InputLabel>
                    </FormControl>
                </CardContent>
            </Card>
            <AddBoxIcon />
        </div>
    )
}

export default EnvioForm


