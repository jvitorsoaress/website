import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { map } from 'rxjs';
import { LanguageService } from '../language.service';
import { CodeLanguage, PostBlock, findPost, formatPostDate, readingMinutes, sortedPosts } from './posts';
import { highlight, renderInline } from './rich-text';

const codeLabels: Record<CodeLanguage, string> = { csharp: 'C#', json: 'JSON', sql: 'SQL' };

@Component({
  selector: 'app-post',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './post.html',
  styleUrl: './post.css'
})
export class PostPage {
  readonly languageService = inject(LanguageService);
  private readonly slug = toSignal(inject(ActivatedRoute).paramMap.pipe(map(params => params.get('slug') ?? '')), { initialValue: '' });

  readonly post = computed(() => findPost(this.slug()));
  readonly content = computed(() => {
    const post = this.post();
    return post ? post.content[this.languageService.language()] : undefined;
  });
  readonly minutes = computed(() => {
    const content = this.content();
    return content ? readingMinutes(content) : 0;
  });
  readonly date = computed(() => {
    const post = this.post();
    return post ? formatPostDate(post.date, this.languageService.language()) : '';
  });

  /** Newer and older neighbours in the chronological list. */
  readonly neighbours = computed(() => {
    const index = sortedPosts.findIndex(post => post.slug === this.slug());
    return { newer: sortedPosts[index - 1], older: index >= 0 ? sortedPosts[index + 1] : undefined };
  });

  copiedIndex: number | null = null;
  readonly renderInline = renderInline;

  titleOf(slug: string) {
    return findPost(slug)?.content[this.languageService.language()].title ?? '';
  }

  codeHtml(block: PostBlock) {
    return block.type === 'code' ? highlight(block.code, block.lang) : '';
  }

  codeLabel(lang: CodeLanguage) {
    return codeLabels[lang];
  }

  async copy(code: string, index: number) {
    try {
      await navigator.clipboard.writeText(code);
      this.copiedIndex = index;
      setTimeout(() => (this.copiedIndex = null), 1800);
    } catch {
      this.copiedIndex = null;
    }
  }
}
