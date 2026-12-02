import { Router } from 'express';
import * as c from '../controller/fornecedorController.js';

const router = Router();
router.post('/fornecedor', c.criar);
router.get('/fornecedor', c.listar);
router.get('/fornecedor/:id', c.buscarPorId);
router.patch('/fornecedor/:id', c.atualizar);
router.delete('/fornecedor/:id', c.excluir);
export default router;
