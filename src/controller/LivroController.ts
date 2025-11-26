import { Request, Response } from "express";
import { LivroRepository } from "../repository/LivroRepository";

export class LivroController {
  static async create(req: Request, res: Response) {
    try {
      const { titulo, autor, isbn, anoPublicacao, disponivel } = req.body;
      if (!titulo || !autor || !isbn)
        return res.status(400).json({ message: "titulo, autor e isbn são obrigatórios." });

      const exists = await LivroRepository.findOneBy({ isbn });
      if (exists) return res.status(409).json({ message: "ISBN já cadastrado." });

      const livro = LivroRepository.create({
        titulo, autor, isbn, anoPublicacao: anoPublicacao ?? null, disponivel: disponivel ?? true
      });

      const saved = await LivroRepository.save(livro);
      return res.status(201).json(saved);
    } catch {
      return res.status(500).json({ message: "Erro ao criar livro." });
    }
  }

  static async getAll(_req: Request, res: Response) {
    try {
      const livros = await LivroRepository.find();
      return res.json(livros);
    } catch {
      return res.status(500).json({ message: "Erro ao buscar livros." });
    }
  }

  static async getById(req: Request, res: Response) {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "ID inválido." });

    const livro = await LivroRepository.findOneBy({ id });
    if (!livro) return res.status(404).json({ message: "Livro não encontrado." });

    return res.json(livro);
  }

  static async update(req: Request, res: Response) {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "ID inválido." });

    const livro = await LivroRepository.findOneBy({ id });
    if (!livro) return res.status(404).json({ message: "Livro não encontrado." });

    const { titulo, autor, isbn, anoPublicacao, disponivel } = req.body;

    if (isbn && isbn !== livro.isbn) {
      const exists = await LivroRepository.findOneBy({ isbn });
      if (exists) return res.status(409).json({ message: "ISBN já cadastrado." });
    }

    livro.titulo = titulo ?? livro.titulo;
    livro.autor = autor ?? livro.autor;
    livro.isbn = isbn ?? livro.isbn;
    livro.anoPublicacao = anoPublicacao ?? livro.anoPublicacao;
    livro.disponivel = disponivel ?? livro.disponivel;

    const saved = await LivroRepository.save(livro);
    return res.json(saved);
  }

  static async remove(req: Request, res: Response) {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "ID inválido." });

    const livro = await LivroRepository.findOneBy({ id });
    if (!livro) return res.status(404).json({ message: "Livro não encontrado." });

    await LivroRepository.remove(livro);
    return res.status(204).send();
  }
}
