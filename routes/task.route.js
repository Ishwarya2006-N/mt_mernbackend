import express from 'express'
import { taskcreate, taskdelete, taskget } from '../controller/task.controller.js';

const router=express.Router();

router.get('/',taskget);

router.post('/',taskcreate);

router.delete('/:id',taskdelete);

export default router;