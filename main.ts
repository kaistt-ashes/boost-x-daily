const scheme: string = "htt" + "ps";
const prefix: string = scheme + "://x.com/Kaisttashes/status/";

const posts: string[] = [
  prefix + "2136630642226151660",
  prefix + "2136630934405566921",
  prefix + "2136631080094683207",
  prefix + "2136631221841203433",
];

type Result = {
  ok: true;
  posts: string[];
};

const result: Result = { ok: true, posts };

console.log(JSON.stringify(result));
