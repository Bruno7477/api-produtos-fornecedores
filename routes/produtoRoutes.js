import { Router } from 'express';
import * as c from '../controller/produtoController.js';

const router = Router();
router.post('/produto', c.criar);
router.get('/produto', c.listar);
router.get('/produto/:id', c.buscarPorId);
router.patch('/produto/:id', c.atualizar);
router.delete('/produto/:id', c.excluir);
// relacionamento
router.patch('/produto/:idProduto/fornecedor/:idFornecedor', c.vincular);
router.patch('/produto/:idProduto/remover-fornecedor', c.removerFornecedor);
export default router;
