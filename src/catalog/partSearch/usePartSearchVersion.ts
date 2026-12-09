import { useSearchParams } from 'react-router-dom';

export type PartSearchVersion = 'v1' | 'v2' | 'v3';

const VERSIONS: PartSearchVersion[] = ['v1', 'v2', 'v3'];

/**
 * Which Part Search layout shows. It lives in the URL (`?ui=v2`, `?ui=v3`), so reload, a shared link and Back keep it.
 * V1 is the default and adds nothing to the URL. The top bar switch and the page both read it here.
 */
export function usePartSearchVersion(): [PartSearchVersion, (next: PartSearchVersion) => void] {
  const [params, setParams] = useSearchParams();
  const fromUrl = params.get('ui') as PartSearchVersion | null;
  const version: PartSearchVersion = fromUrl && VERSIONS.includes(fromUrl) ? fromUrl : 'v1';
  const setVersion = (next: PartSearchVersion) => {
    const nextParams = new URLSearchParams(params);
    if (next === 'v1') nextParams.delete('ui');
    else nextParams.set('ui', next);
    setParams(nextParams, { replace: true });
  };
  return [version, setVersion];
}
