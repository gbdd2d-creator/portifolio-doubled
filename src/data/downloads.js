// URL das prévias e arquivos
const A = (p) => import.meta.env.BASE_URL + 'assets/' + p
const DL = (p) => import.meta.env.BASE_URL + 'downloads/' + p

/* Link de download direto do Google Drive (export=download) */
const GD = (id) => 'https://drive.google.com/uc?export=download&id=' + id

/* Aplicativos disponíveis para download.
   - files[]: arquivos hospedados em /public/downloads (baixam direto).
   - request: true -> arquivo grande demais para hospedar no site; pedir via WhatsApp. */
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
    desc: 'Aplicativo PWA para organizar ganhos e gastos, instalável no Android. Login com Google e sincronização na nuvem.',
    icon: 'Wallet',
    version: '1.0',
    platform: 'Android',
    tags: ['PWA', 'Firebase', 'JavaScript'],
    files: [{ label: 'Financeiro.apk', url: DL('Financeiro.apk'), size: '1 MB' }],
  },
  {
    title: 'Otimizador Windows',
    subtitle: 'Sistema de otimização',
    desc: 'Aplicação com interface gráfica (PowerShell + WPF) para otimizar Windows 10/11 com segurança e reversibilidade.',
    icon: 'Gauge',
    version: '1.0',
    platform: 'Windows',
    tags: ['PowerShell', 'WPF', 'Windows'],
    files: [{ label: 'OtimizadorWindows.exe', url: DL('OtimizadorWindows.exe'), size: '0,1 MB' }],
  },
]