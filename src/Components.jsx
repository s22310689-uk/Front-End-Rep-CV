
export function Icon({ img_src, properties }) {
  return (
    <img
      src={img_src}
      class={properties}
      alt=""
    />
  );
}


export function Heading_1({properties, text}) {
    return (
        <h1 class={properties}>{text}</h1>
    )
}

export function paragraph({properties, text}) {
    return (
    <p class={properties}>{text}</p>
    )
}

export function Profile_heading() {
    return (<>
    <div class="mt-9 ml-14 flex items-center gap-x-4"><img src="myphoto.jpg" alt="" class="size-40 -ml-7 rounded-full outline-1 -outline-offset-1 outline-white/10" /></div>
    <div class="ml-12">
        <h2 class="-ml-1 mt-7  text-xl/7 font-semibold tracking-tight text-white">Joshua Tulangi</h2>
        <p class="ml-4 text-2sm/6 font-semibold text-indigo-400">Progammer</p>
    </div>
    </>
    )
}



