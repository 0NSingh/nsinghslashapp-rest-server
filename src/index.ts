
import express =require("express");
import { swaggerDocs } from './docs/swagger.js';
import router from './app/router.ts';
const app = express();
const port = 8000;



app
.use(express.json())
.use(router)
.listen(port, () => {
    console.log(`REST Server listening at http://localhost:${port}`);
    swaggerDocs(app,port);
})



;