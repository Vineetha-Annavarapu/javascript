async function asyncPool(limit, tasks, worker) {
  const ret = [];
  const executing = new Set();

  for (const t of tasks) {
    const p = (async () => worker(t))().then(res => {
      executing.delete(p);
      return res;
    });
    ret.push(p);
    executing.add(p);
    if (executing.size >= limit) await Promise.race(executing);
  }
  return Promise.all(ret);
}

// usage
const urls = [
  "https://jsonplaceholder.typicode.com/todos/1",
  "https://jsonplaceholder.typicode.com/todos/2"
];
const results = await asyncPool(5, urls, async (u) => (await fetch(u)).json());
console.log(results);