import express, { type Request, type Response } from 'express';
import { prisma } from '../../../lib/prisma';
const router = express.Router();

router.get('/tasks', async (req: Request, res: Response) => {
   try {
      const posts = await prisma.post.findMany();

      res.status(200).json({
         success: true,
         data: posts,
      });
   } catch (error) {
      console.error('Failed to fetch posts:', error);

      res.status(500).json({
         success: false,
         message: 'Internal server error',
      });
   }
});

router.post('/task', async (req: Request, res: Response) => {
   try {
      const { title } = req.body;

      // Basic validation
      if (!title || typeof title !== 'string') {
         return res.status(400).json({
            success: false,
            message: 'Title is required and must be a string',
         });
      }

      const newPost = await prisma.post.create({
         data: {
            title,
         },
      });

      res.status(201).json({
         success: true,
         data: newPost,
      });
   } catch (error) {
      console.error('Failed to create post:', error);

      res.status(500).json({
         success: false,
         message: 'Internal server error',
      });
   }
});

router.delete('/task/:id', async (req, res) => {
   const id = Number(req.params.id);

   await prisma.post.delete({
      where: { id },
   });

   res.json({ success: true });
});

export default router;
