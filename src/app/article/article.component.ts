import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ArticleService } from '../services/article.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <a routerLink="/" class="back-link">← Retour</a>
      <article [innerHTML]="content"></article>
    </div>
  `,
  styles: [`
    .container { max-width: 800px; margin: 0 auto; padding: 2rem; }
    .back-link { color: #007bff; text-decoration: none; margin-bottom: 2rem; display: inline-block; }
    article { line-height: 1.8; }
    article :deep(h1) { font-size: 2rem; margin-bottom: 1rem; }
    article :deep(p) { margin-bottom: 1rem; }
    article :deep(code) { background: #f5f5f5; padding: 2px 6px; border-radius: 3px; }
  `]
})
export class ArticleComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private articleService = inject(ArticleService);
  private sanitizer = inject(DomSanitizer);
  content: SafeHtml = '';
  private meta = inject(Meta);
  private title = inject(Title);

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug')!;

    // Charger les métadonnées depuis articles.json
    this.articleService.getArticles().subscribe(articles => {
      const article = articles.find(a => a.slug === slug);
      if (article) {
        this.title.setTitle(article.title);
        this.meta.updateTag({ name: 'description', content: article.description });
      }
    });

    this.articleService.getArticleContent(slug).subscribe(html => {
      this.content = this.sanitizer.bypassSecurityTrustHtml(html);
    });
  }
}
