import { Router, Request, Response } from 'express';

const router = Router();

// Aquí irán las rutas por entidad, ej:
// router.use('/auth', authRoutes);
// router.use('/expenses', expenseRoutes);
// router.use('/categories', categoryRoutes);

router.get('/health', (req: Request, res: Response) => {
    res.json({ success: true, message: 'ExpensaFlow API operando correctamente' });
});

export default router;
