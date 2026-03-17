import express =require('express');
import  externalLoggerHandler  from './handler.ts';
const router = express.Router()


/**
 * @openapi
 * '/api/v1/chat/logger':
 *  post:
 *     tags:
 *     - External Logger
 *     summary: Create a Chat log
 *     requestBody:
 *      required: true
 *      content:
 *        application/json:
 *           schema:
 *            type: object
 *            required:
 *              - userid
 *              - message
 *            properties:
 *              userid:
 *                type: number
 *              message:
 *                type: string
 *     responses:
 *      201:
 *        description: Created
 *      409:
 *        description: Conflict
 *      404:
 *        description: Not Found
 */
router.post('/api/v1/chat/logger', externalLoggerHandler)
export default router