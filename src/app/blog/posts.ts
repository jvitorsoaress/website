import { Language } from '../language.service';

export type CodeLanguage = 'csharp' | 'json' | 'sql';

/**
 * Article body blocks. Paragraph-like text supports `inline code` and **bold**.
 */
export type PostBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'code'; lang: CodeLanguage; code: string; caption?: string };

export interface PostContent {
  title: string;
  excerpt: string;
  blocks: PostBlock[];
}

export interface Post {
  slug: string;
  /** ISO date (yyyy-mm-dd) */
  date: string;
  tags: string[];
  content: Record<Language, PostContent>;
}

const yarpProgram = `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services
    .AddReverseProxy()
    .LoadFromConfig(builder.Configuration.GetSection("ReverseProxy"));

var app = builder.Build();

// Endpoints already migrated are served by the new app...
app.MapControllers();

// ...everything else falls through to the legacy WebForms site.
app.MapReverseProxy();

app.Run();`;

const yarpConfig = `{
  "ReverseProxy": {
    "Routes": {
      "legacy": {
        "ClusterId": "legacy",
        "Match": { "Path": "{**catch-all}" }
      }
    },
    "Clusters": {
      "legacy": {
        "Destinations": {
          "webforms": { "Address": "https://legacy.internal/" }
        }
      }
    }
  }
}`;

const typedResults = `app.MapGet("/orders/{id:int}",
    async Task<Results<Ok<OrderDto>, NotFound>> (int id, AppDbContext db) =>
    {
        var order = await db.Orders
            .Where(o => o.Id == id)
            .Select(o => new OrderDto(o.Id, o.CustomerId, o.Total))
            .FirstOrDefaultAsync();

        return order is null
            ? TypedResults.NotFound()
            : TypedResults.Ok(order);
    });`;

const routeGroup = `var orders = app.MapGroup("/orders")
    .WithTags("Orders")
    .RequireAuthorization();

orders.MapGet("/{id:int}", GetOrderById);
orders.MapPost("/", CreateOrder);`;

const efQuery = `var recentOrders = await db.Orders
    .AsNoTracking()
    .Where(o => o.CustomerId == customerId)
    .OrderByDescending(o => o.CreatedAt)
    .Take(20)
    .ToListAsync(cancellationToken);`;

const dapperQuery = `await using var connection = new SqlConnection(connectionString);

var summary = await connection.QueryAsync<SalesSummary>(
    """
    SELECT CustomerId, SUM(Total) AS Total, COUNT(*) AS Orders
    FROM Orders
    WHERE CreatedAt >= @since
    GROUP BY CustomerId
    """,
    new { since });`;

export const posts: Post[] = [
  {
    slug: 'modernizing-webforms-strangler-fig',
    date: '2026-11-10',
    tags: ['modernization', 'aspnet-core', 'yarp'],
    content: {
      en: {
        title: 'Modernizing a WebForms app without a big-bang rewrite',
        excerpt: 'How the strangler fig pattern and YARP let a legacy ASP.NET site move to ASP.NET Core one route at a time, while production keeps running.',
        blocks: [
          { type: 'p', text: 'Most legacy systems I have worked on share the same story: a WebForms or MVC 5 application that still pays the bills, a team that knows it by heart, and a backlog that keeps growing. A full rewrite sounds tempting, but it freezes delivery for months and rarely survives contact with the real business rules.' },
          { type: 'p', text: 'The alternative I keep coming back to is the **strangler fig pattern**: put a new ASP.NET Core application in front of the old one and move functionality over gradually. Users never notice the boundary.' },
          { type: 'h2', text: 'The proxy is the seam' },
          { type: 'p', text: 'YARP (Yet Another Reverse Proxy) turns the new app into the single entry point. Anything that has already been migrated is handled by regular endpoints; everything else is forwarded untouched to the legacy site.' },
          { type: 'code', lang: 'csharp', code: yarpProgram, caption: 'Program.cs' },
          { type: 'p', text: 'The catch-all route has the lowest precedence, so any controller or minimal API endpoint you map wins automatically. Migrating a page becomes a normal pull request instead of a release event.' },
          { type: 'code', lang: 'json', code: yarpConfig, caption: 'appsettings.json' },
          { type: 'h2', text: 'What to migrate first' },
          { type: 'list', items: [
            'Read-only pages with clear inputs and outputs, such as reports and lookups.',
            'Endpoints with the most production incidents, where tests pay off immediately.',
            'Shared concerns like authentication, so both apps trust the same cookie or token.'
          ] },
          { type: 'quote', text: 'A modernization is successful when nobody outside the team can tell exactly when it happened.' },
          { type: 'p', text: 'The legacy app shrinks a little with every sprint. When the last route is gone, you delete the cluster from configuration and the migration is over, without a single cutover weekend.' }
        ]
      },
      'pt-BR': {
        title: 'Modernizando uma aplicação WebForms sem reescrever tudo de uma vez',
        excerpt: 'Como o padrão strangler fig e o YARP permitem levar um site ASP.NET legado para o ASP.NET Core uma rota por vez, com a produção funcionando.',
        blocks: [
          { type: 'p', text: 'A maioria dos sistemas legados em que trabalhei tem a mesma história: uma aplicação WebForms ou MVC 5 que ainda sustenta o negócio, um time que conhece cada detalhe dela e um backlog que só cresce. Reescrever tudo parece atraente, mas congela as entregas por meses e raramente sobrevive às regras de negócio reais.' },
          { type: 'p', text: 'A alternativa à qual sempre volto é o **padrão strangler fig**: colocar uma nova aplicação ASP.NET Core na frente da antiga e migrar as funcionalidades aos poucos. O usuário nunca percebe a fronteira.' },
          { type: 'h2', text: 'O proxy é a costura' },
          { type: 'p', text: 'O YARP (Yet Another Reverse Proxy) transforma a nova aplicação no ponto único de entrada. O que já foi migrado é atendido por endpoints comuns; todo o resto é encaminhado sem alterações para o site legado.' },
          { type: 'code', lang: 'csharp', code: yarpProgram, caption: 'Program.cs' },
          { type: 'p', text: 'A rota catch-all tem a menor precedência, então qualquer controller ou minimal API mapeada vence automaticamente. Migrar uma página vira um pull request comum, e não um evento de release.' },
          { type: 'code', lang: 'json', code: yarpConfig, caption: 'appsettings.json' },
          { type: 'h2', text: 'O que migrar primeiro' },
          { type: 'list', items: [
            'Páginas somente leitura com entradas e saídas claras, como relatórios e consultas.',
            'Endpoints com mais incidentes em produção, onde testes trazem retorno imediato.',
            'Responsabilidades compartilhadas, como autenticação, para que as duas aplicações confiem no mesmo cookie ou token.'
          ] },
          { type: 'quote', text: 'Uma modernização é bem-sucedida quando ninguém de fora do time consegue dizer exatamente quando ela aconteceu.' },
          { type: 'p', text: 'A aplicação legada encolhe um pouco a cada sprint. Quando a última rota sai, basta remover o cluster da configuração e a migração termina, sem nenhum fim de semana de virada.' }
        ]
      }
    }
  },
  {
    slug: 'minimal-apis-typed-results',
    date: '2026-10-02',
    tags: ['aspnet-core', 'apis', 'csharp'],
    content: {
      en: {
        title: 'Minimal APIs that document themselves with TypedResults',
        excerpt: 'Returning Results<T1, T2> instead of IResult keeps handlers honest, makes unit tests simpler and gives OpenAPI accurate response metadata for free.',
        blocks: [
          { type: 'p', text: 'Minimal APIs are often introduced as the "small" option, but with a few conventions they scale well for real services. The one I rely on most is returning `TypedResults` with an explicit `Results<...>` union.' },
          { type: 'h2', text: 'Make every outcome part of the signature' },
          { type: 'code', lang: 'csharp', code: typedResults, caption: 'OrdersEndpoints.cs' },
          { type: 'p', text: 'The return type now states that this endpoint can only answer `200 OK` with an `OrderDto` or `404 Not Found`. The compiler enforces it, and the OpenAPI document picks up both responses without any `Produces` attributes.' },
          { type: 'h2', text: 'Why it matters' },
          { type: 'list', items: [
            'Unit tests can assert on `Ok<OrderDto>` directly instead of executing an `IResult`.',
            'Adding a new status code is a visible, reviewable change to the signature.',
            'Projection with `Select` keeps the query lean and the DTO decoupled from the entity.'
          ] },
          { type: 'p', text: 'Route groups complete the picture by sharing prefixes, tags and authorization policies across related endpoints:' },
          { type: 'code', lang: 'csharp', code: routeGroup },
          { type: 'p', text: 'The result reads like a table of contents for the API, and the handlers stay small, testable functions.' }
        ]
      },
      'pt-BR': {
        title: 'Minimal APIs que se documentam sozinhas com TypedResults',
        excerpt: 'Retornar Results<T1, T2> em vez de IResult deixa os handlers explícitos, simplifica os testes de unidade e entrega metadados precisos para o OpenAPI.',
        blocks: [
          { type: 'p', text: 'Minimal APIs costumam ser apresentadas como a opção "pequena", mas com algumas convenções elas escalam bem para serviços reais. A que mais uso é retornar `TypedResults` com uma união `Results<...>` explícita.' },
          { type: 'h2', text: 'Todo resultado faz parte da assinatura' },
          { type: 'code', lang: 'csharp', code: typedResults, caption: 'OrdersEndpoints.cs' },
          { type: 'p', text: 'O tipo de retorno agora declara que o endpoint só pode responder `200 OK` com um `OrderDto` ou `404 Not Found`. O compilador garante isso, e o documento OpenAPI reconhece as duas respostas sem nenhum atributo `Produces`.' },
          { type: 'h2', text: 'Por que isso importa' },
          { type: 'list', items: [
            'Os testes de unidade verificam `Ok<OrderDto>` diretamente, sem executar um `IResult`.',
            'Adicionar um novo status code vira uma mudança visível e revisável na assinatura.',
            'A projeção com `Select` mantém a query enxuta e o DTO desacoplado da entidade.'
          ] },
          { type: 'p', text: 'Os route groups completam o quadro, compartilhando prefixos, tags e políticas de autorização entre endpoints relacionados:' },
          { type: 'code', lang: 'csharp', code: routeGroup },
          { type: 'p', text: 'O resultado funciona como um sumário da API, e os handlers continuam sendo funções pequenas e testáveis.' }
        ]
      }
    }
  },
  {
    slug: 'ef-core-or-dapper',
    date: '2026-08-21',
    tags: ['data-access', 'ef-core', 'dapper'],
    content: {
      en: {
        title: 'EF Core or Dapper? How I decide in real projects',
        excerpt: 'It is rarely an either-or choice. A practical rule of thumb for when each tool fits, based on years of maintaining SQL Server-backed systems.',
        blocks: [
          { type: 'p', text: 'The EF Core versus Dapper debate usually starts with benchmarks. In the systems I maintain, the deciding factor is almost never raw speed, but **who owns the shape of the query**.' },
          { type: 'h2', text: 'EF Core for the domain' },
          { type: 'p', text: 'When the code is working with aggregates, enforcing rules and saving changes, EF Core earns its place. Change tracking, migrations and LINQ composition remove a lot of repetitive code.' },
          { type: 'code', lang: 'csharp', code: efQuery },
          { type: 'p', text: '`AsNoTracking` is the first thing I check in read paths: it avoids tracking overhead when entities are not going to be updated.' },
          { type: 'h2', text: 'Dapper for the reports' },
          { type: 'p', text: 'Reports, dashboards and integrations often need SQL that a DBA can read, tune and index for. There, Dapper keeps the query explicit and the mapping trivial.' },
          { type: 'code', lang: 'csharp', code: dapperQuery },
          { type: 'h2', text: 'My rule of thumb' },
          { type: 'list', items: [
            'Writes and business rules go through EF Core.',
            'Heavy reads, aggregations and reporting go through Dapper.',
            'Both share the same connection string and are hidden behind small, focused interfaces.'
          ] },
          { type: 'p', text: 'That last point is what eventually became Persisto, my open source library for keeping these data-access patterns consistent across projects.' }
        ]
      },
      'pt-BR': {
        title: 'EF Core ou Dapper? Como eu decido em projetos reais',
        excerpt: 'Raramente é uma escolha excludente. Uma regra prática de quando cada ferramenta faz sentido, baseada em anos mantendo sistemas com SQL Server.',
        blocks: [
          { type: 'p', text: 'O debate EF Core versus Dapper geralmente começa com benchmarks. Nos sistemas que mantenho, o fator decisivo quase nunca é velocidade bruta, mas sim **quem é dono do formato da query**.' },
          { type: 'h2', text: 'EF Core para o domínio' },
          { type: 'p', text: 'Quando o código trabalha com agregados, aplica regras e salva alterações, o EF Core justifica seu lugar. Change tracking, migrations e composição com LINQ eliminam muito código repetitivo.' },
          { type: 'code', lang: 'csharp', code: efQuery },
          { type: 'p', text: '`AsNoTracking` é a primeira coisa que verifico em caminhos de leitura: evita o custo de rastreamento quando as entidades não serão alteradas.' },
          { type: 'h2', text: 'Dapper para os relatórios' },
          { type: 'p', text: 'Relatórios, dashboards e integrações costumam precisar de SQL que um DBA consiga ler, ajustar e indexar. Nesses casos, o Dapper mantém a query explícita e o mapeamento trivial.' },
          { type: 'code', lang: 'csharp', code: dapperQuery },
          { type: 'h2', text: 'Minha regra prática' },
          { type: 'list', items: [
            'Escritas e regras de negócio passam pelo EF Core.',
            'Leituras pesadas, agregações e relatórios passam pelo Dapper.',
            'Os dois compartilham a mesma connection string e ficam atrás de interfaces pequenas e focadas.'
          ] },
          { type: 'p', text: 'Esse último ponto foi o que acabou dando origem ao Persisto, minha biblioteca open source para manter esses padrões de acesso a dados consistentes entre projetos.' }
        ]
      }
    }
  }
];

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function findPost(slug: string): Post | undefined {
  return posts.find(post => post.slug === slug);
}

const WORDS_PER_MINUTE = 220;

export function readingMinutes(content: PostContent): number {
  const words = content.blocks
    .map(block => {
      switch (block.type) {
        case 'list': return block.items.join(' ');
        case 'code': return block.code;
        default: return block.text;
      }
    })
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function formatPostDate(isoDate: string, language: Language, month: 'short' | 'long' = 'long'): string {
  const [year, monthIndex, day] = isoDate.split('-').map(Number);
  return new Intl.DateTimeFormat(language, { year: 'numeric', month, day: 'numeric' })
    .format(new Date(year, monthIndex - 1, day));
}
