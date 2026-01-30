import * as LottiePlayer  from "lottie-web";
LottiePlayer.loadAnimation({//Property 'loadAnimation' does not exist on type 'typeof import("c:/yigal/lottie_web/node_modules/lottie-web/index")'.
  container: document.querySelector('.anim'), // the dom element that will contain the animation
  renderer: 'svg',
  loop: true,
  autoplay: true,
  path: 'data/done.json' // the path to the animation json
});