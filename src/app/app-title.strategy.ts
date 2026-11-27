import { Injectable, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { LanguageService } from './language.service';
import { findPost } from './blog/posts';

const SITE_NAME = 'João Vitor Soares';

/**
 * Sets the document title for every route. Route `title` values are translation keys;
 * blog posts use their own title. Re-applies when the language changes.
 */
@Injectable({ providedIn: 'root' })
export class AppTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly languageService = inject(LanguageService);
  private snapshot?: RouterStateSnapshot;

  constructor() {
    super();
    effect(() => {
      this.languageService.language();
      if (this.snapshot) this.apply(this.snapshot);
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.snapshot = snapshot;
    this.apply(snapshot);
  }

  private apply(snapshot: RouterStateSnapshot): void {
    const page = this.pageTitle(snapshot);
    this.title.setTitle(page ? `${page} · ${SITE_NAME}` : SITE_NAME);
  }

  private pageTitle(snapshot: RouterStateSnapshot): string | undefined {
    let route: ActivatedRouteSnapshot = snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const slug = route.paramMap.get('slug');
    if (slug) {
      const post = findPost(slug);
      return post ? post.content[this.languageService.language()].title : this.languageService.t('nav.blog');
    }

    const key = this.buildTitle(snapshot);
    return key ? this.languageService.t(key) : undefined;
  }
}
