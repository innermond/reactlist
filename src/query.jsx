import { useEffect, useRef} from "react";
import { useTasks } from "./state";

const API = "https://hn.algolia.com/api/v1/search";
const cache = {};

const useQuerry = (q) => {
  const [{listFlag = null}, ops] = useTasks();
  const rid = useRef(0);
  const tid = useRef(0);

  useEffect(() => {
    const x = new AbortController();
    const grab = async () => {
      const s = q?.trim();
      if (!s) return;
      if (s in cache) {
        ops.sync({loading: false, error: false, tasks: cache[s]});
        return;
      }

      const id = ++rid.current;

      try {
        ops.flag("error", false);
        ops.flag("loading", true);
        //await new Promise(r => setTimeout(() => r(), 5000))
        const res = await fetch(`${API}?query=${s}`, {signal: x.signal});
        const data = await res.json();
        
        if (id !== rid.current) return;

        console.log("q2", data);
        const tasks = data.hits.map((a) => ({
          id: a?.objectID,
          text: a?.title,
          url: a?.url,
          done: false,
        }));
        cache[s] = tasks;
        ops.sync({tasks, listFlag});
      } catch (e) {
        if (e.name === 'AbortError' || id !== rid.current) {
          return;
        }
        ops.flag("error", true);
        console.log(e);
      } finally {
        if (!x.signal.aborted && id === rid.current ) {
          ops.flag("loading", false);
        }
      }
    };
    
   tid.current = setTimeout(grab, 300);

    return () => {
      clearTimeout(tid.current);
      x.abort();
      ops.flag("loading", false);
      ops.flag("error", false);
    };
  }, [q]);
};

export default useQuerry;
