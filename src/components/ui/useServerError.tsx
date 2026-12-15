import React, { useCallback, useRef, useState } from "react";
import { ServerErrorView } from "./ServerErrorView";
import { businessError, invalidInputError, readOnlyError } from "../../errors/classifyServerError";

/**
 * Branche le composant d'erreur unique dans un écran.
 *
 *   const { showError, showInvalid, showBusiness, showReadOnly, errorElement } = useServerError();
 *   catch (e) { showError(e, "Paiement impossible", retry); }
 *   return (<View>…{errorElement}</View>);
 */
export function useServerError() {
  const [state, setState] = useState<{ error: unknown; title?: string } | null>(null);
  const retryRef = useRef<(() => void) | undefined>(undefined);

  const open = useCallback((error: unknown, title?: string, retry?: () => void) => {
    retryRef.current = retry;
    setState({ error, title });
  }, []);

  const showError = useCallback((error: unknown, title?: string, retry?: () => void) => open(error, title, retry), [open]);
  const showInvalid = useCallback((message: string, title?: string) => open(invalidInputError(message), title), [open]);
  const showBusiness = useCallback((message: string, title?: string) => open(businessError(message), title), [open]);
  const showReadOnly = useCallback((roleLabel?: string) => open(readOnlyError(roleLabel), "Mode consultation"), [open]);
  const clearError = useCallback(() => setState(null), []);

  const retry = retryRef.current;
  const errorElement = (
    <ServerErrorView
      mode="modal"
      visible={!!state}
      error={state?.error}
      title={state?.title}
      onClose={clearError}
      onRetry={retry ? () => { setState(null); retry(); } : undefined}
    />
  );

  return { showError, showInvalid, showBusiness, showReadOnly, clearError, hasError: !!state, errorElement };
}
