export function debounce(func: Function, timeout = 300){
	let timer: number | undefined;
	return (...args: unknown[]) => {
	  if (!timer) {
		func.apply(this, args);
	  }
	  clearTimeout(timer);
	  timer = setTimeout(() => {
		timer = undefined;
	  }, timeout);
	};
  }
  