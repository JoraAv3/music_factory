export type AgentRunStatus =
  | "PENDING"
  | "RUNNING"
  | "AWAITING_APPROVAL"
  | "NEEDS_REVIEW"
  | "APPROVED"
  | "REJECTED"
  | "FAILED"
  | "CANCELLED";

export type AgentStatus = "enabled" | "disabled";

export type AgentInputFieldType = "text" | "textarea" | "select" | "number";

export type AgentInputField = {
  name: string;
  type: AgentInputFieldType;
  label?: string;
  required?: boolean;
  options?: string[];
  placeholder?: string;
};

export type AgentConfig = {
  id: string;
  version?: string;
  name: string;
  description: string;
  role: string;
  readPaths: string[];
  writePaths: string[];
  inputFields: AgentInputField[];
  outputSchema: Record<string, unknown>;
  status: AgentStatus;
  specPath?: string;
  sortOrder?: number;
};

export type FileChange = {
  id?: string;
  path: string;
  action: "create" | "update";
  previousContent?: string;
  newContent: string;
  diff?: string;
  status?: "PENDING" | "APPROVED" | "REJECTED";
  commitSha?: string | null;
  commitUrl?: string | null;
  commitError?: string | null;
};

export type ContentDraftRecord = {
  id: string;
  agentRunId: string;
  projectId: string | null;
  path: string;
  action: "create" | "update";
  previousContent: string | null;
  newContent: string;
  diff: string | null;
  status: "PENDING" | "APPROVED" | "REJECTED";
  commitSha: string | null;
  commitUrl: string | null;
  commitError: string | null;
  createdAt: string;
  updatedAt: string;
};

export type RunLogEntry = {
  ts: string;
  level: "info" | "warn" | "error";
  message: string;
};

export type AgentRunOutput = {
  summary: string;
  proposedChanges: FileChange[];
  [key: string]: unknown;
};

export type AgentRunRecord = {
  id: string;
  agentId: string;
  agentName: string;
  projectId: string | null;
  projectSlug: string | null;
  projectName: string | null;
  status: AgentRunStatus;
  input: Record<string, unknown>;
  output: AgentRunOutput | null;
  logs: RunLogEntry[];
  contentDrafts: ContentDraftRecord[];
  proposedChanges: FileChange[];
  approvedChanges: FileChange[] | null;
  errorMessage: string | null;
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AgentRunListItem = Pick<
  AgentRunRecord,
  | "id"
  | "agentId"
  | "agentName"
  | "projectSlug"
  | "projectName"
  | "status"
  | "startedAt"
  | "completedAt"
  | "createdAt"
> & {
  summary: string;
  durationSec: number | null;
};

export type StartRunInput = {
  projectSlug?: string;
  input: Record<string, unknown>;
};

export type ApproveRunInput = {
  changePaths?: string[];
};
