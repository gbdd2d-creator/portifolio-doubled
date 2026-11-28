// URL das prévias e arquivos
const A = (p) => import.meta.env.BASE_URL + 'assets/' + p
const DL = (p) => import.meta.env.BASE_URL + 'downloads/' + p

/* Link de download direto do Google Drive (export=download) */
const GD = (id) => 'https://drive.google.com/uc?export=download&id=' + id

/* Site do Financeiro (PWA) — em vez de baixar, o usuário abre o site
   e adiciona à tela inicial do celular (instruções na seção de downloads). */
export const FINANCEIRO_URL = 'https://financeiro-amarelo.vercel.app/'

/* Aplicativos disponíveis.
   - files[]: arquivos hospedados em /public/downloads (baixam direto).
   - external: URL -> card abre o site/app externo em nova aba (sem download).
   - installable: true -> card mostra também o tutorial de "adicionar à tela inicial". */
export const downloadApps = [
  {
    title: 'WinGame Optimizer',
    subtitle: 'Otimizador de Windows para gamers',
    desc: 'Aplicativo desktop que otimiza o Windows para jogos e trabalho: perfis prontos, monitor em tempo real e reversão segura.',
    image: A('code/wingame.webp'),
    version: '1.1.0',
    platform: 'Windows',
    tags: ['Electron', 'React', 'TypeScript'],
    files: [
      {
        label: 'Portátil (.zip)',
        url: DL('WinGame-Optimizer-Portable.zip'),
        size: '66,9 MB',
      },
      {
        label: 'Instalador (.exe)',
        url: GD('1kFLtYugSD-AbgAxIinq5IgaKsrfa9twF'),
        size: '~75 MB',
        external: true,
      },
    ],
  },
  {
    title: 'AutoClick Minecraft',
    subtitle: 'Autoclicker para PvP',
    desc: 'Autoclicker com CPS configurável, modo humanizado e overlay flutuante. Distribuído como executável, sem precisar instalar Python.',
    icon: 'MousePointerClick',
    version: '1.0',
    platform: 'Windows',
    tags: ['Python', 'Tkinter', 'Desktop'],
    files: [{ label: 'AutoClick.exe', url: DL('AutoClick.exe'), size: '11,2 MB' }],
  },
  {
    title: 'Financeiro',
    subtitle: 'App de controle financeiro',
    desc: 'Aplicativo PWA para organizar ganhos e gastos, com login e sincronização na nuvem. Abra o site e adicione à tela inicial do celular para usar como um app.',
    icon: 'Wallet',
    version: '1.0',
    platform: 'Web',
    tags: ['PWA', 'Firebase', 'JavaScript'],
    external: FINANCEIRO_URL,
    installable: true,
  },
]