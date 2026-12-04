import { DoubleRightOutlined, PlusOutlined } from '@ant-design/icons';
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

import { BomPageHeader } from '../bom/layout/BomPageHeader';
import { useActionTrailModuleLifecycle } from '../context/ActionTrailContext';
import { useActiveProject } from '../context/ActiveProjectContext';
import { useSubmittalPackages } from '../context/SubmittalPackagesContext';
import { useSeisBrace } from '../seisbrace/context/SeisBraceContext';
import { designSubmittalParts } from '../seisbrace/utils/submittalParts';
import { hydraTextStyleToReactCss, hydraTitleHeading4 } from '../theme/hydraTypography';
import { App, Button, Card, Flex, Space, Typography, theme } from '../ui/antd';
import { EmptyStateBlock } from '../ui/EmptyStateBlock';
import { PackageCard, type PackageSeisBraceLink } from './components/PackageCard';
import { PackageCreateEditModal } from './components/PackageCreateEditModal';
import { PdfPreviewModal } from './components/PdfPreviewModal';
import type { SubmittalPackage } from './types';

/**
 * Submittal Manager for the active construction project, rebuilt after the real app's
 * `ProjectDetailPage` ("Package Manager"): page header with "Browse Product Catalog", then the
 * "Submittal Packages" section with one collapsible card per package.
 */
export function SubmittalPackagesPage() {
  const { token } = theme.useToken();
  const { message } = App.useApp();
  const { projectId = '' } = useParams<{ projectId: string }>();
  const [searchParams] = useSearchParams();
  useActionTrailModuleLifecycle('submittal');
  const { projects } = useActiveProject();
  const { packagesForProject, createPackage, updatePackage, syncSeisBracePackage, clearCart } =
    useSubmittalPackages();
  const { getDesign, bracesForDesign } = useSeisBrace();
  const navigate = useNavigate();
  const packages = packagesForProject(projectId);
  // The project in the URL, which can differ from the top-bar project.
  const projectName = projects.find((p) => p.key === projectId)?.name ?? 'this project';

  // Every package opens and closes on its own. On the first visit the one in `?packageId=` is open,
  // otherwise the first one.
  const focusPackageId = searchParams.get('packageId');
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());
  const initialised = useRef(false);
  useEffect(() => {
    if (initialised.current || packages.length === 0) return;
    initialised.current = true;
    const first = packages.find((p) => p.id === focusPackageId) ?? packages[0];
    setOpenIds(new Set([first.id]));
  }, [packages, focusPackageId]);
  useEffect(() => {
    if (focusPackageId) setOpenIds((prev) => new Set(prev).add(focusPackageId));
  }, [focusPackageId]);
  const openPackage = (id: string) => setOpenIds((prev) => new Set(prev).add(id));
  const togglePackage = (id: string) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  /** Live state of the SeisBrace design behind a linked package (SUBMGR-26 prototype). */
  const seisBraceLink = (pkg: SubmittalPackage): PackageSeisBraceLink | undefined => {
    const source = pkg.source;
    if (!source) return undefined;
    const design = getDesign(source.seismicDesignId);
    const current = designSubmittalParts(bracesForDesign(source.seismicDesignId));
    return {
      designName: design?.displayName ?? source.designName,
      designExists: Boolean(design),
      outOfDate: Boolean(design) && current.signature !== source.signature,
      onOpenDesign: () => navigate(`/seisbrace?design=${source.seismicDesignId}`),
      onUpdate: () => {
        const result = syncSeisBracePackage({
          projectId,
          seismicDesignId: source.seismicDesignId,
          designName: design?.displayName ?? source.designName,
          parts: current.parts,
          signature: current.signature,
        });
        message.success(`Package updated from SeisBrace with ${result.partCount} parts`);
      },
    };
  };

  const [createOpen, setCreateOpen] = useState(false);
  const [editing, setEditing] = useState<SubmittalPackage | null>(null);
  const [previewing, setPreviewing] = useState<SubmittalPackage | null>(null);

  /** Real app clears the session cart before a new catalog session. */
  const browseCatalog = () => {
    clearCart();
    navigate('/search/results?q=all');
  };

  return (
    <Space orientation="vertical" size={token.marginLG} style={{ width: '100%' }}>
      <BomPageHeader
        title="Submittal Manager"
        description="Browse and search our product catalog to build your submittal packages. Select parts to view details and add submittals to your project."
        actions={
          <Button type="primary" size="large" onClick={browseCatalog} iconPlacement="end" icon={<DoubleRightOutlined />}>
            Browse Product Catalog
          </Button>
        }
      />

      <Flex vertical gap={token.margin}>
        <Flex align="center" justify="space-between" gap={token.marginSM} wrap="wrap">
          <Typography.Title level={4} style={{ ...hydraTextStyleToReactCss(hydraTitleHeading4), margin: 0 }}>
            Submittal Packages
          </Typography.Title>
          {packages.length > 0 ? (
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setCreateOpen(true)}>
              Create New Submittal
            </Button>
          ) : null}
        </Flex>

        {packages.length > 0 ? (
          <Flex vertical gap={token.margin}>
            {packages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                open={openIds.has(pkg.id)}
                onOpen={(p) => openPackage(p.id)}
                onToggle={(p) => togglePackage(p.id)}
                onDownload={setPreviewing}
                onEdit={setEditing}
                onAddPart={browseCatalog}
                seisBrace={seisBraceLink(pkg)}
              />
            ))}
          </Flex>
        ) : (
          <Card
            variant="borderless"
            style={{ boxShadow: token.boxShadowTertiary, borderRadius: token.borderRadiusLG }}
            styles={{ body: { padding: 0 } }}
          >
            <EmptyStateBlock
              title="Welcome to your place for managing Submittals"
              description="Start by creating a new package."
              action={{ label: 'Create a Submittal Package', icon: <PlusOutlined />, onClick: () => setCreateOpen(true) }}
            />
          </Card>
        )}
      </Flex>

      <PackageCreateEditModal
        open={createOpen}
        projectName={projectName}
        onSubmit={(name) => {
          openPackage(createPackage(projectId, name));
          setCreateOpen(false);
          message.success('Package created');
        }}
        onCancel={() => setCreateOpen(false)}
      />

      <PackageCreateEditModal
        open={editing !== null}
        projectName={projectName}
        initialName={editing?.name ?? ''}
        onSubmit={(name) => {
          if (editing) updatePackage(editing.id, name);
          setEditing(null);
          message.success('Package saved');
        }}
        onCancel={() => setEditing(null)}
      />

      <PdfPreviewModal open={previewing !== null} pkg={previewing} onCancel={() => setPreviewing(null)} />
    </Space>
  );
}
