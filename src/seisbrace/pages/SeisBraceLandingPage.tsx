import { DownloadOutlined, LayoutOutlined, PlusOutlined, UploadOutlined } from '@ant-design/icons';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import type { Key } from 'react';

import { useActiveProject } from '../../context/ActiveProjectContext';
import { useSubmittalPackages } from '../../context/SubmittalPackagesContext';
import { BomPageHeader } from '../../bom/layout/BomPageHeader';
import { EmptyStateBlock } from '../../ui/EmptyStateBlock';
import {
  Alert,
  App,
  AppSearchInput,
  Button,
  Card,
  Divider,
  Flex,
  Select,
  Space,
  Tooltip,
  Typography,
  theme,
} from '../../ui/antd';
import { BraceTable } from '../components/BraceTable';
import { DesignsList } from '../components/DesignsList';
import { FastenerUploadModal } from '../components/FastenerUploadModal';
import { FileListSection } from '../components/FileListSection';
import { SubmittalManagerLinkSection } from '../components/SubmittalManagerLinkSection';
import { SubmittalOptionsModal, type ReportSubmittalChoice } from '../components/SubmittalOptionsModal';
import { useSeisBrace } from '../context/SeisBraceContext';
import { useSeisBraceWizard } from '../context/SeisBraceWizardContext';
import { seedPartPicksFor } from '../data/seisbraceMockData';
import type { Brace, SeisBraceFile, SeismicDesign } from '../types';
import { designSubmittalParts } from '../utils/submittalParts';

type SortKey = 'date' | 'name';

const SORT_OPTIONS = [
  { value: 'name', label: 'Name' },
  { value: 'date', label: 'Date' },
];

export function SeisBraceLandingPage() {
  const { token } = theme.useToken();
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { projectId, project } = useActiveProject();
  const { designsForProject, bracesForDesign, filesForProject, copyDesign, deleteDesign, addFile, deleteFile } =
    useSeisBrace();
  const { resetDraft } = useSeisBraceWizard();
  const { packageForSeisBraceDesign, syncSeisBracePackage } = useSubmittalPackages();
  const [searchParams, setSearchParams] = useSearchParams();

  const designs = useMemo(() => (projectId ? designsForProject(projectId) : []), [projectId, designsForProject]);

  const [selectedDesignId, setSelectedDesignId] = useState<string | null>(null);
  const [selectedBraceKeys, setSelectedBraceKeys] = useState<Key[]>([]);
  /** Typed text, applied with the "Search" button or Enter (UX-005). */
  const [searchText, setSearchText] = useState('');
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [submittalOpen, setSubmittalOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);

  // Reset module UI state when switching construction project (BOM pattern).
  useEffect(() => {
    setSelectedDesignId(null);
    setSelectedBraceKeys([]);
    setSearchText('');
    setQuery('');
    setSortKey('name');
  }, [projectId]);

  // Deep link from Submittal Manager: `/seisbrace?design=<id>` opens that design (SUBMGR-26).
  const pendingDesignIdRef = useRef<string | null>(searchParams.get('design'));
  useEffect(() => {
    if (searchParams.has('design')) setSearchParams({}, { replace: true });
  }, [searchParams, setSearchParams]);

  // Drop the deep link once it is applied (kept until then so StrictMode re-runs do not lose it).
  useEffect(() => {
    if (pendingDesignIdRef.current && selectedDesignId === pendingDesignIdRef.current) {
      pendingDesignIdRef.current = null;
    }
  }, [selectedDesignId]);

  const q = query.trim().toLowerCase();

  // Real app: a design matches by name or notes, or when one of its braces matches by name.
  const sortedDesigns = useMemo(() => {
    const list = q
      ? designs.filter(
          (d) =>
            d.displayName.toLowerCase().includes(q) ||
            (d.notes ?? '').toLowerCase().includes(q) ||
            bracesForDesign(d.id).some((b) => b.displayName.toLowerCase().includes(q)),
        )
      : [...designs];
    list.sort((a, b) =>
      sortKey === 'name'
        ? a.displayName.localeCompare(b.displayName)
        : new Date(a.projectDate).getTime() - new Date(b.projectDate).getTime(),
    );
    return list;
  }, [designs, q, sortKey, bracesForDesign]);

  // Keep a valid design selected as the list changes.
  useEffect(() => {
    if (designs.length === 0) {
      setSelectedDesignId(null);
      return;
    }
    const pending = pendingDesignIdRef.current;
    if (pending && designs.some((d) => d.id === pending)) {
      setSelectedDesignId(pending);
      return;
    }
    if (!selectedDesignId || !designs.some((d) => d.id === selectedDesignId)) {
      setSelectedDesignId(sortedDesigns[0]?.id ?? designs[0].id);
    }
  }, [designs, sortedDesigns, selectedDesignId]);

  const selectedDesign = designs.find((d) => d.id === selectedDesignId);
  const braces = useMemo(() => bracesForDesign(selectedDesignId ?? undefined), [selectedDesignId, bracesForDesign]);
  const designParts = useMemo(() => designSubmittalParts(braces), [braces]);
  const visibleBraces = useMemo(() => {
    if (!q || !selectedDesign) return braces;
    // The design itself matches: show all its braces. Otherwise only the matching braces.
    if (selectedDesign.displayName.toLowerCase().includes(q)) return braces;
    return braces.filter((b) => b.displayName.toLowerCase().includes(q));
  }, [braces, q, selectedDesign]);
  const linkedPackage = packageForSeisBraceDesign(selectedDesignId ?? undefined);
  const linkedPackageOutOfDate = Boolean(
    linkedPackage?.source && linkedPackage.source.signature !== designParts.signature,
  );
  const projectFiles = projectId ? filesForProject(projectId) : [];
  const submittalFiles = projectFiles.filter((f) => f.kind === 'submittal');
  const userFiles = projectFiles.filter((f) => f.kind === 'user');

  // Reset brace selection when the active design changes.
  useEffect(() => {
    setSelectedBraceKeys([]);
  }, [selectedDesignId]);

  const startNewDesign = () => {
    resetDraft({});
    navigate('/seisbrace/wizard/seismic-design');
  };

  const startEditDesign = (design: SeismicDesign) => {
    resetDraft({
      seismicDesignId: design.id,
      designName: design.name,
      projectDate: design.projectDate,
      codeRequirement: design.codeRequirement,
      loadType: design.loadType,
      unit: design.unit,
      notes: design.notes ?? '',
    });
    navigate('/seisbrace/wizard/seismic-design');
  };

  const startNewBrace = () => {
    if (!selectedDesign) return;
    resetDraft({
      seismicDesignId: selectedDesign.id,
      codeRequirement: selectedDesign.codeRequirement,
      unit: selectedDesign.unit,
      loadType: selectedDesign.loadType,
    });
    navigate('/seisbrace/wizard/seismic-coefficient');
  };

  const startEditBrace = (brace: Brace) => {
    const cfg = brace.config;
    // Seed braces keep their step 5 picks outside `config`; preselect them so editing keeps the parts.
    const seedPicks = seedPartPicksFor(brace);
    resetDraft({
      seismicDesignId: brace.seismicDesignId,
      braceId: brace.id,
      codeRequirement: selectedDesign?.codeRequirement ?? 'NFPA_13_2022',
      unit: selectedDesign?.unit ?? 'IMPERIAL',
      loadType: selectedDesign?.loadType ?? 'UL',
      braceName: brace.name,
      drawingRef: brace.drawingRef ?? '',
      qty: brace.qty,
      cpValue: brace.cpValue,
      cpMethod: cfg?.cpMethod ?? 'A',
      cpInputs: cfg?.cpInputs ?? { ss: 1 },
      orientation: cfg?.orientation ?? brace.braceDescription,
      segments: cfg?.segments ?? [
        {
          id: 'seg-1',
          pipeSize: '2 NPS',
          pipeType: 'Steel Sch 40',
          pipeLength: 20,
          pipeWeight: 5,
        },
      ],
      structure: cfg?.structure ?? brace.structure,
      isStructureUserDefined: cfg?.isStructureUserDefined ?? brace.isStructureUserDefined,
      substrate: cfg?.substrate ?? 'Normal weight concrete',
      fastener: cfg?.fastener ?? brace.fastener,
      isFastenerUserDefined: cfg?.isFastenerUserDefined ?? brace.isFastenerUserDefined,
      fastenerOrientation: cfg?.fastenerOrientation ?? 'ABC',
      fastenerSize: cfg?.fastenerSize ?? '1/2"',
      braceAngleMin: cfg?.braceAngleMin ?? 30,
      braceAngleMax: cfg?.braceAngleMax ?? 59,
      lrMax: cfg?.lrMax ?? 200,
      braceMember: cfg?.braceMember ?? '1 NPS Sch 40',
      swivelTypeId: cfg?.swivelTypeId ?? seedPicks?.swivelTypeId ?? null,
      pipeAttachmentId: cfg?.pipeAttachmentId ?? seedPicks?.pipeAttachmentId ?? null,
      structuralAttachmentId: cfg?.structuralAttachmentId ?? seedPicks?.structuralAttachmentId ?? null,
    });
    navigate('/seisbrace/wizard/seismic-coefficient');
  };

  const submittalManagerPath = projectId ? `/projects/${projectId}/submittal` : '/dashboard';

  const sendDesignToSubmittalManager = () => {
    if (!projectId || !selectedDesign) return;
    const result = syncSeisBracePackage({
      projectId,
      seismicDesignId: selectedDesign.id,
      designName: selectedDesign.displayName,
      parts: designParts.parts,
      signature: designParts.signature,
    });
    const key = `submittal-sync-${result.packageId}`;
    message.success({
      key,
      duration: 6,
      content: (
        <span>
          {result.created ? 'Package created in Submittal Manager' : 'Submittal Manager package updated'} with{' '}
          {result.partCount} part{result.partCount === 1 ? '' : 's'}.{' '}
          <Button
            type="link"
            size="small"
            style={{ padding: 0, height: 'auto' }}
            onClick={() => {
              message.destroy(key);
              navigate(`${submittalManagerPath}?packageId=${result.packageId}`);
            }}
          >
            View package
          </Button>
        </span>
      ),
    });
  };

  const handleGenerate = (choice: ReportSubmittalChoice) => {
    setSubmittalOpen(false);
    if (choice.report && projectId && selectedDesign) {
      // Stub of the real app's generated PDF: it shows up in "Submittals and Reports".
      const slug = selectedDesign.displayName.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
      addFile(projectId, `${slug}-${choice.includeSubmittal ? 'report-and-submittal' : 'report'}.pdf`, {
        title: `${selectedDesign.displayName}: ${choice.includeSubmittal ? 'report and submittal' : 'calculations report'}`,
        kind: 'submittal',
      });
      message.success(
        choice.includeSubmittal
          ? 'Report with submittal generated successfully and is being downloaded.'
          : 'Report generated successfully and is being downloaded.',
      );
    }
    if (choice.sendToSubmittalManager) sendDesignToSubmittalManager();
  };

  const handleDownloadFile = (file: SeisBraceFile) => {
    message.success(`Download started for ${file.filename} (stub).`);
  };

  const cardShellStyle = {
    background: token.colorBgContainer,
    borderRadius: token.borderRadiusLG,
    border: 'none' as const,
    boxShadow: token.boxShadowTertiary,
    overflow: 'hidden' as const,
  };

  const hasDesigns = designs.length > 0;

  /**
   * "Report & Submittal" works as in the real app: on only when at least one brace is selected.
   * Incomplete braces cannot be selected, so a selection always has calculations.
   */
  const canOpenReportSubmittal = selectedBraceKeys.length > 0;
  const reportSubmittalDisabledReason =
    braces.length === 0
      ? 'Add a brace to this design first'
      : !canOpenReportSubmittal
        ? 'Select at least one brace to create a Submittal'
        : undefined;

  return (
    <>
      <Space orientation="vertical" size={token.marginLG} style={{ width: '100%' }}>
        {!project ? (
          <Alert
            type="info"
            showIcon
            title="Select a construction project"
            description="Pick a project from the top bar to see its seismic designs."
          />
        ) : null}

        <BomPageHeader
          title="SeisBrace"
          description="Seismic designs and brace configurations for this construction project."
          actions={
            hasDesigns ? (
              <Space size={token.marginSM}>
                <Button
                  size="large"
                  icon={<LayoutOutlined />}
                  onClick={() => message.success('DWG file downloaded successfully')}
                >
                  Get DWG file
                </Button>
                <Tooltip title={reportSubmittalDisabledReason}>
                  <Button
                    type="primary"
                    size="large"
                    icon={<DownloadOutlined />}
                    disabled={!canOpenReportSubmittal}
                    onClick={() => setSubmittalOpen(true)}
                  >
                    Report &amp; Submittal
                  </Button>
                </Tooltip>
              </Space>
            ) : null
          }
        />

        <Card variant="borderless" styles={{ body: { padding: 0 } }} style={cardShellStyle}>
          {!hasDesigns ? (
            <EmptyStateBlock
              title="You have no Seismic Designs."
              description="Start designing by creating a new one."
              action={{
                label: 'Create a Seismic Design',
                icon: <PlusOutlined />,
                onClick: startNewDesign,
              }}
            />
          ) : (
            <>
              <Flex
                align="center"
                justify="space-between"
                gap={token.marginMD}
                wrap="wrap"
                style={{
                  padding: `${token.padding}px ${token.paddingMD}px`,
                  borderBottom: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
                }}
              >
                <Flex align="center" gap={token.marginMD} wrap="wrap">
                  <Flex align="center" gap={token.paddingXS}>
                    <AppSearchInput
                      placeholder="Search designs and brace configurations"
                      value={searchText}
                      onChange={(e) => {
                        setSearchText(e.target.value);
                        if (!e.target.value) setQuery('');
                      }}
                      onPressEnter={() => setQuery(searchText)}
                      allowClear
                      style={{ width: 360 }}
                    />
                    <Button type="primary" onClick={() => setQuery(searchText)}>
                      Search
                    </Button>
                  </Flex>
                  <Flex align="center" gap={token.marginXS}>
                    <Typography.Text type="secondary">Sort designs by</Typography.Text>
                    <Select
                      value={sortKey}
                      onChange={(v) => setSortKey(v as SortKey)}
                      options={SORT_OPTIONS}
                      style={{ width: 120 }}
                      aria-label="Sort designs by"
                    />
                  </Flex>
                </Flex>
                <Typography.Text type="secondary">
                  {designs.length} design{designs.length === 1 ? '' : 's'}
                </Typography.Text>
              </Flex>

              <Flex align="stretch" style={{ width: '100%', overflow: 'hidden' }}>
                <Flex
                  vertical
                  style={{
                    flex: '0 0 240px',
                    maxWidth: 240,
                    minWidth: 240,
                    background: token.colorFillQuaternary,
                    borderInlineEnd: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
                  }}
                >
                  {sortedDesigns.length > 0 ? (
                    <DesignsList
                      designs={sortedDesigns}
                      selectedId={selectedDesignId}
                      onSelect={setSelectedDesignId}
                      onEdit={startEditDesign}
                      onCopy={(d) => {
                        const newId = copyDesign(d.id);
                        if (newId) {
                          setSelectedDesignId(newId);
                          message.success('Seismic design copied successfully');
                        }
                      }}
                      onDelete={(d) => {
                        deleteDesign(d.id);
                        message.success('Seismic design deleted');
                      }}
                    />
                  ) : (
                    <Typography.Text type="secondary" style={{ padding: token.padding }}>
                      No designs found for &ldquo;{query}&rdquo;
                    </Typography.Text>
                  )}
                  <Flex
                    justify="center"
                    style={{
                      marginTop: 'auto',
                      padding: token.paddingSM,
                      borderTop: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
                    }}
                  >
                    <Button icon={<PlusOutlined />} onClick={startNewDesign}>
                      New Design
                    </Button>
                  </Flex>
                </Flex>
                <div style={{ flex: 1, minWidth: 0 }}>
                  {q && braces.length > 0 && visibleBraces.length === 0 ? (
                    <Typography.Text
                      type="secondary"
                      style={{
                        display: 'block',
                        margin: token.padding,
                        padding: token.paddingSM,
                        background: token.colorFillQuaternary,
                        borderRadius: token.borderRadius,
                      }}
                    >
                      No brace configurations found for &ldquo;{query}&rdquo;
                    </Typography.Text>
                  ) : null}
                  <BraceTable
                    design={selectedDesign}
                    designs={designs}
                    braces={visibleBraces}
                    selectedKeys={selectedBraceKeys}
                    onSelectionChange={setSelectedBraceKeys}
                    onEditBrace={startEditBrace}
                    onNewBrace={startNewBrace}
                    onBraceCopied={(designId) => {
                      setSelectedDesignId(designId);
                      message.success('Brace copied successfully');
                    }}
                  />

                  <div
                    style={{
                      padding: `${token.paddingLG}px`,
                      borderTop: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
                    }}
                  >
                    <Space orientation="vertical" size={token.marginLG} style={{ width: '100%' }}>
                      {linkedPackage?.source ? (
                        <SubmittalManagerLinkSection
                          packageName={linkedPackage.name}
                          syncedAt={linkedPackage.source.syncedAt}
                          outOfDate={linkedPackageOutOfDate}
                          onView={() => navigate(`${submittalManagerPath}?packageId=${linkedPackage.id}`)}
                          onUpdate={sendDesignToSubmittalManager}
                        />
                      ) : null}
                      <FileListSection
                        title="Submittals and Reports"
                        files={submittalFiles}
                        onDownload={handleDownloadFile}
                      />
                      <FileListSection
                        title="User Uploaded Files"
                        files={userFiles}
                        onDownload={handleDownloadFile}
                        onDelete={(f) => {
                          deleteFile(f.id);
                          message.success('File deleted');
                        }}
                      />
                    </Space>

                    <Divider style={{ margin: `${token.marginLG}px 0` }} />

                    <Flex justify="center">
                      <Button type="link" icon={<UploadOutlined />} onClick={() => setUploadOpen(true)}>
                        Upload Fastener Calculations
                      </Button>
                    </Flex>
                  </div>
                </div>
              </Flex>
            </>
          )}
        </Card>
      </Space>

      <SubmittalOptionsModal
        open={submittalOpen}
        selectedBraceCount={selectedBraceKeys.length}
        designPartCount={designParts.parts.length}
        skippedBraceCount={designParts.skippedBraceCount}
        linkedPackageName={linkedPackage?.name}
        attachmentFiles={userFiles}
        onGenerate={handleGenerate}
        onCancel={() => setSubmittalOpen(false)}
      />

      <FastenerUploadModal
        open={uploadOpen}
        onUpload={(filenames) => {
          if (projectId) filenames.forEach((name) => addFile(projectId, name));
          setUploadOpen(false);
        }}
        onCancel={() => setUploadOpen(false)}
      />
    </>
  );
}
