import { useEffect } from 'react';
import { Outlet, useParams } from 'react-router-dom';

import { setLastScopedProjectId } from './lastProjectScope';

/**
 * Project scope for in-project modules (Submittal manager, Content). It only remembers the project;
 * the app sidebar already links Spec, Submittal Manager and Content, so there is no extra module rail.
 */
export function ProjectWorkspaceLayout() {
  const { projectId = '' } = useParams<{ projectId: string }>();

  useEffect(() => {
    if (projectId) setLastScopedProjectId(projectId);
  }, [projectId]);

  return <Outlet />;
}
