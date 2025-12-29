import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
import { Article } from '../models/article.model';
import { marked } from 'marked';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

@Injectable({ providedIn: 'root' })
export class ArticleService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private isServer = isPlatformServer(this.platformId);

  private getAssetsPath(fileName: string): string {
    // Try production path first (dist/browser/assets)
    const prodPath = join(process.cwd(), 'browser', 'assets', 'articles', fileName);
    if (existsSync(prodPath)) {
      return prodPath;
    }
    // Fall back to development path (src/assets)
    return join(process.cwd(), 'src', 'assets', 'articles', fileName);
  }

  getArticles(): Observable<Article[]> {
    if (this.isServer) {
      try {
        // During SSR, read from file system
        const assetsPath = this.getAssetsPath('articles.json');
        const fileContent = readFileSync(assetsPath, 'utf-8');
        const articles = JSON.parse(fileContent) as Article[];
        return of(articles.sort((a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime()
        ));
      } catch (error) {
        console.error('Error reading articles.json during SSR:', error);
        return of([]);
      }
    }
    
    // On client, use HTTP
    return this.http.get<Article[]>('/assets/articles/articles.json')
      .pipe(map(articles => articles.sort((a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
      )));
  }

  getArticleContent(slug: string): Observable<string> {
    if (this.isServer) {
      try {
        // During SSR, read from file system
        const assetsPath = this.getAssetsPath(`${slug}.md`);
        const markdown = readFileSync(assetsPath, 'utf-8');
        return of(marked.parse(markdown) as string);
      } catch (error) {
        console.error(`Error reading ${slug}.md during SSR:`, error);
        return of('');
      }
    }
    
    // On client, use HTTP
    return this.http.get(`/assets/articles/${slug}.md`, { responseType: 'text' })
      .pipe(map(markdown => marked.parse(markdown) as string));
  }
}
