import type { SpriteName } from '../pixel/sprites'

export const profile = {
  name: 'German Viter',
  handle: 'GermanViter',
  location: 'Montréal, QC',
  school: 'Cégep Marie-Victorin',
  program: 'DEC in IT',
  semester: 3,
  seeking: 'summer 2027 internship',
  email: 'viter.german@gmail.com',
  github: 'https://github.com/GermanViter',
  /** Typed one after the other after "I am" on the home page. */
  roles: ['an IT student', 'a Linux ricer', 'a terminal dweller'],
} as const

export interface Social {
  id: string
  label: string
  handle: string
  href: string
  sprite: SpriteName
}

export const socials: Social[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@GermanViter',
    href: 'https://github.com/GermanViter',
    sprite: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'German Viter',
    href: 'https://www.linkedin.com/in/german-viter-32b0b6388',
    sprite: 'linkedin',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@germanovitchh',
    href: 'https://www.instagram.com/germanovitchh',
    sprite: 'instagram',
  },
  {
    id: 'gmail',
    label: 'Gmail',
    handle: 'viter.german@gmail.com',
    href: 'mailto:viter.german@gmail.com',
    sprite: 'mail',
  },
]

/** The G from the fastfetch card on my GitHub profile. */
export const fetchLogo = [
  '      #######     ',
  '    ###     ###   ',
  '   ##         ##  ',
  '  ##              ',
  '  ##              ',
  '  ##    ######    ',
  '  ##     ##  ##   ',
  '  ##      #  ##   ',
  '   ##       ###   ',
  '    ###    ###    ',
  '      #######     ',
]

export interface FetchRow {
  key: string
  value: string
}

export const fetchGroups: FetchRow[][] = [
  [
    { key: 'OS', value: 'Omarchy 4.5' },
    { key: 'Uptime', value: '18 yrs' },
    { key: 'Kernel', value: 'IT student' },
    { key: 'IDE', value: 'neovim, intellij and vscode' },
  ],
  [
    { key: 'Languages.Programming', value: 'Python, Java, Lua, QML' },
    { key: 'Languages.Computer', value: 'HTML, CSS, JSON, YAML, Bash, TOML' },
    { key: 'Languages.Real', value: 'English, French, Russian, Spanish' },
  ],
  [
    { key: 'Hobbies.Software', value: 'homelabbing, linux ricing, working with agents' },
    { key: 'Hobbies.Real', value: 'hiking, skiing, heavy metal, chess' },
  ],
]

export interface Trait {
  sprite: SpriteName
  title: string
  body: string
}

export const traits: Trait[] = [
  {
    sprite: 'terminal',
    title: 'I live in the terminal',
    body: 'Zsh, tmux, Kitty and a Starship prompt. If a job can be done from a shell, that is where I do it.',
  },
  {
    sprite: 'tiles',
    title: 'I rice Linux for fun',
    body: 'Hyprland, tiled windows, matching colors down to the fetch output. Omarchy and CachyOS are my favorite distros, and I keep a dotfiles repo for every system I use.',
  },
  {
    sprite: 'editor',
    title: 'Neovim is home',
    body: 'My favorite editor by a wide margin. My dotfiles ship a LazyVim setup, and I also keep a config written from scratch in init.lua. IntelliJ and VS Code are in the rotation too.',
  },
  {
    sprite: 'mountain',
    title: 'Away from the keyboard',
    body: 'Hiking, skiing, chess and heavy metal. I also run a small homelab, which technically still counts as being near a keyboard.',
  },
]

export interface ToolGroup {
  dir: string
  items: string[]
}

export const toolbox: ToolGroup[] = [
  { dir: 'languages', items: ['Python', 'Java', 'JavaScript', 'Rust', 'Lua', 'Bash'] },
  { dir: 'web', items: ['React', 'Vite', 'Node.js'] },
  { dir: 'systems', items: ['Linux', 'Docker', 'MySQL'] },
  { dir: 'hardware', items: ['Arduino', 'Raspberry Pi', 'ESP32'] },
  { dir: 'editors', items: ['Neovim', 'IntelliJ', 'VS Code'] },
]
