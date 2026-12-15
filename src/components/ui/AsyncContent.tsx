import React from "react";
import { Loader } from "./Loader";
import { ServerErrorView } from "./ServerErrorView";
import { EmptyState } from "./EmptyState";

export interface AsyncContentProps {
  isLoading: boolean;
  error?: unknown;
  isEmpty?: boolean;
  onRetry?: () => void;
  loadingLabel?: string;
  emptyTitle?: string;
  emptyMessage?: string;
  children: React.ReactNode;
}

/** Enchaînement standard des états : chargement → erreur → vide → succès. */
export const AsyncContent: React.FC<AsyncContentProps> = ({
  isLoading, error, isEmpty = false, onRetry, loadingLabel, emptyTitle = "Aucune donnée",
  emptyMessage = "Rien à afficher pour le moment.", children,
}) => {
  if (isLoading) return <Loader label={loadingLabel} />;
  if (error) return <ServerErrorView error={error} mode="block" onRetry={onRetry} />;
  if (isEmpty) return <EmptyState title={emptyTitle} message={emptyMessage} />;
  return <>{children}</>;
};
