import type { Application } from 'express';
import swaggerJsdoc= require('swagger-jsdoc');
import swaggerUi =require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'External Logger API',
      description: 'CRUD API for External Logger',
      version: '1.0.0',
    },
  },
  apis: ['./src/app/*.ts'], // path to routers
}

const swaggerSpec = swaggerJsdoc(options)

export function swaggerDocs(app:Application, port:number) {
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
  app.get('/docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    res.send(swaggerSpec)
  })
}