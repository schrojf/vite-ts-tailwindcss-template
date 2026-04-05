import './style.css';
import typescriptLogo from './assets/typescript.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import { setupCounter } from './counter.ts';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section id="center" class="flex flex-col gap-[18px] lg:gap-[25px] place-content-center place-items-center grow pt-8 px-5 pb-6 lg:p-0">
  <div class="relative">
    <img src="${heroImg}" class="w-[170px] relative z-0 mx-auto" width="170" height="179">
    <img src="${typescriptLogo}" class="absolute inset-x-0 mx-auto z-10 top-[34px] h-7 [transform:perspective(2000px)_rotateZ(300deg)_rotateX(44deg)_rotateY(39deg)_scale(1.4)]" alt="TypeScript logo"/>
    <img src=${viteLogo} class="absolute inset-x-0 mx-auto z-0 top-[107px] h-[26px] w-auto [transform:perspective(2000px)_rotateZ(300deg)_rotateX(40deg)_rotateY(39deg)_scale(0.8)]" alt="Vite logo" />
  </div>
  <div>
    <h1 class="font-medium text-gray-950 dark:text-gray-100 text-[36px] lg:text-[56px] tracking-[-1.68px] my-5 lg:my-8">Get started</h1>
    <p>Edit <code class="font-mono inline-flex rounded text-gray-950 dark:text-gray-100 text-[15px]/[135%] py-1 px-2 bg-stone-100 dark:bg-zinc-800">src/main.ts</code> and save to test <code class="font-mono inline-flex rounded text-gray-950 dark:text-gray-100 text-[15px]/[135%] py-1 px-2 bg-stone-100 dark:bg-zinc-800">HMR</code></p>
  </div>
  <button id="counter" type="button" class="cursor-pointer font-mono inline-flex rounded-[5px] text-purple-500 dark:text-purple-400 text-base py-[5px] px-[10px] bg-purple-500/10 dark:bg-purple-400/15 border-2 border-transparent transition-colors duration-300 mb-6 hover:border-purple-500/50 dark:hover:border-purple-400/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 dark:focus-visible:outline-purple-400"></button>
</section>

<div class="relative w-full before:content-[''] before:absolute before:-top-[4.5px] before:left-0 before:border-[5px] before:border-transparent before:border-l-zinc-200 dark:before:border-l-zinc-800 after:content-[''] after:absolute after:-top-[4.5px] after:right-0 after:border-[5px] after:border-transparent after:border-r-zinc-200 dark:after:border-r-zinc-800"></div>

<section id="next-steps" class="flex flex-col lg:flex-row border-t border-zinc-200 dark:border-zinc-800 text-center lg:text-left">
  <div id="docs" class="flex-1 py-6 px-5 lg:p-8 border-b border-zinc-200 dark:border-zinc-800 lg:border-b-0 lg:border-r">
    <svg class="mb-4 w-[22px] h-[22px]" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
    <h2 class="font-medium text-gray-950 dark:text-gray-100 text-[20px]/[118%] lg:text-[24px]/[118%] tracking-[-0.24px] mb-2">Documentation</h2>
    <p>Your questions, answered</p>
    <ul class="flex flex-wrap justify-center gap-2 mt-5 lg:flex-nowrap lg:justify-start lg:mt-8">
      <li class="flex-[1_1_calc(50%-8px)] lg:flex-initial">
        <a href="https://vite.dev/" target="_blank" class="text-gray-950 dark:text-gray-100 text-base rounded-md bg-stone-100/50 dark:bg-zinc-800/50 flex w-full justify-center lg:w-auto lg:justify-start py-1.5 px-3 items-center gap-2 transition-shadow duration-300 hover:shadow-lg dark:hover:shadow-xl">
          <img class="h-[18px]" src=${viteLogo} alt="" />
          Explore Vite
        </a>
      </li>
      <li class="flex-[1_1_calc(50%-8px)] lg:flex-initial">
        <a href="https://www.typescriptlang.org" target="_blank" class="text-gray-950 dark:text-gray-100 text-base rounded-md bg-stone-100/50 dark:bg-zinc-800/50 flex w-full justify-center lg:w-auto lg:justify-start py-1.5 px-3 items-center gap-2 transition-shadow duration-300 hover:shadow-lg dark:hover:shadow-xl">
          <img class="h-[18px] w-[18px]" src="${typescriptLogo}" alt="">
          Learn more
        </a>
      </li>
    </ul>
  </div>
  <div id="social" class="flex-1 py-6 px-5 lg:p-8">
    <svg class="mb-4 w-[22px] h-[22px]" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
    <h2 class="font-medium text-gray-950 dark:text-gray-100 text-[20px]/[118%] lg:text-[24px]/[118%] tracking-[-0.24px] mb-2">Connect with us</h2>
    <p>Join the Vite community</p>
    <ul class="flex flex-wrap justify-center gap-2 mt-5 lg:flex-nowrap lg:justify-start lg:mt-8">
      <li class="flex-[1_1_calc(50%-8px)] lg:flex-initial"><a href="https://github.com/vitejs/vite" target="_blank" class="text-gray-950 dark:text-gray-100 text-base rounded-md bg-stone-100/50 dark:bg-zinc-800/50 flex w-full justify-center lg:w-auto lg:justify-start py-1.5 px-3 items-center gap-2 transition-shadow duration-300 hover:shadow-lg dark:hover:shadow-xl"><svg class="h-[18px] w-[18px] dark:invert dark:brightness-200" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
      <li class="flex-[1_1_calc(50%-8px)] lg:flex-initial"><a href="https://chat.vite.dev/" target="_blank" class="text-gray-950 dark:text-gray-100 text-base rounded-md bg-stone-100/50 dark:bg-zinc-800/50 flex w-full justify-center lg:w-auto lg:justify-start py-1.5 px-3 items-center gap-2 transition-shadow duration-300 hover:shadow-lg dark:hover:shadow-xl"><svg class="h-[18px] w-[18px] dark:invert dark:brightness-200" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
      <li class="flex-[1_1_calc(50%-8px)] lg:flex-initial"><a href="https://x.com/vite_js" target="_blank" class="text-gray-950 dark:text-gray-100 text-base rounded-md bg-stone-100/50 dark:bg-zinc-800/50 flex w-full justify-center lg:w-auto lg:justify-start py-1.5 px-3 items-center gap-2 transition-shadow duration-300 hover:shadow-lg dark:hover:shadow-xl"><svg class="h-[18px] w-[18px] dark:invert dark:brightness-200" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
      <li class="flex-[1_1_calc(50%-8px)] lg:flex-initial"><a href="https://bsky.app/profile/vite.dev" target="_blank" class="text-gray-950 dark:text-gray-100 text-base rounded-md bg-stone-100/50 dark:bg-zinc-800/50 flex w-full justify-center lg:w-auto lg:justify-start py-1.5 px-3 items-center gap-2 transition-shadow duration-300 hover:shadow-lg dark:hover:shadow-xl"><svg class="h-[18px] w-[18px] dark:invert dark:brightness-200" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
    </ul>
  </div>
</section>

<div class="relative w-full before:content-[''] before:absolute before:-top-[4.5px] before:left-0 before:border-[5px] before:border-transparent before:border-l-zinc-200 dark:before:border-l-zinc-800 after:content-[''] after:absolute after:-top-[4.5px] after:right-0 after:border-[5px] after:border-transparent after:border-r-zinc-200 dark:after:border-r-zinc-800"></div>
<section id="spacer" class="h-[48px] lg:h-[88px] border-t border-zinc-200 dark:border-zinc-800"></section>
`;

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!);
