import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

interface ProdutoItem {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
  emEstoque: boolean;
}

@Component({
  selector: 'app-produto-detalhe',
  standalone: false,
  templateUrl: './produto-detalhe.html',
  styleUrls: ['./produto-detalhe.css']
})
export class ProdutoDetalhe implements OnInit {

  produto?: ProdutoItem;
  id?: number;

  produtos: ProdutoItem[] = [
    { id: 1, nome: 'Mouse Gamer',    preco: 89.9,  descricao: 'RGB, 7200 DPI',          emEstoque: true  },
    { id: 2, nome: 'Teclado Mecânico', preco: 289.9, descricao: 'Switch Red, ABNT2',     emEstoque: false },
    { id: 3, nome: 'Headset',        preco: 199.0, descricao: '7.1 Virtual, Leve',       emEstoque: true  },
    { id: 4, nome: 'Webcam',   preco: 149.5, descricao: 'Full HD, Autofoco',       emEstoque: true  }
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.produto = this.produtos.find(p => p.id === this.id);

    if (!this.produto) {
      this.router.navigate(['/produtos']);
    }
  }
}
