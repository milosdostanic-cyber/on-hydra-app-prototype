import { useSearchParams } from 'react-router-dom';

export type PartSearchVersion = 'v1' | 'v2';

/**
 * Which Part Search layout shows. It lives in the URL (`?ui=v2`), so reload, a shared link and Back keep it. V1 is the
 * default and adds nothing to the URL. The top bar switch and the page both read it here.
 */
export function usePartSearchVersion(): [PartSearchVersion, (next: PartSearchVersion) => void] {
  const [params, setParams] = useSearchParams();
  const version: PartSearchVersion = params.get('ui') === 'v2' ? 'v2' : 'v1';
  const setVersion = (next: PartSearchVersion) => {
    const nextParams = new URLSearchParams(params);
    if (next === 'v2') nextParams.set('ui', 'v2');
    else nextParams.delete('ui');
    setParams(nextParams, { replace: true });
  };
  return [version, setVersion];
}
