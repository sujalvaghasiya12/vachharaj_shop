import * as React from "react";

import type { ToastActionElement, ToastProps } from "@/components/ui/toast";

const TOAST_LIMIT = 5;
const TOAST_REMOVE_DELAY = 5000; // Reduced to 5 seconds for better UX
const TOAST_DURATION = 4000; // Default auto-dismiss duration

type ToastType = "default" | "success" | "error" | "warning" | "info";

type ToasterToast = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
  type?: ToastType;
  duration?: number;
  icon?: React.ReactNode;
  createdAt?: number;
};

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
  CLEAR_TOASTS: "CLEAR_TOASTS",
} as const;

let count = 0;

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return `toast-${count}`;
}

type ActionType = typeof actionTypes;

type Action =
  | {
      type: ActionType["ADD_TOAST"];
      toast: ToasterToast;
    }
  | {
      type: ActionType["UPDATE_TOAST"];
      toast: Partial<ToasterToast>;
    }
  | {
      type: ActionType["DISMISS_TOAST"];
      toastId?: ToasterToast["id"];
    }
  | {
      type: ActionType["REMOVE_TOAST"];
      toastId?: ToasterToast["id"];
    }
  | {
      type: ActionType["CLEAR_TOASTS"];
    };

interface State {
  toasts: ToasterToast[];
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>();

const addToRemoveQueue = (toastId: string, duration: number = TOAST_REMOVE_DELAY) => {
  if (toastTimeouts.has(toastId)) {
    return;
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId);
    dispatch({
      type: "REMOVE_TOAST",
      toastId: toastId,
    });
  }, duration);

  toastTimeouts.set(toastId, timeout);
};

const clearToastTimeout = (toastId: string) => {
  const timeout = toastTimeouts.get(toastId);
  if (timeout) {
    clearTimeout(timeout);
    toastTimeouts.delete(toastId);
  }
};

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      };

    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t
        ),
      };

    case "DISMISS_TOAST": {
      const { toastId } = action;

      if (toastId) {
        clearToastTimeout(toastId);
        addToRemoveQueue(toastId, 300); // Faster removal when manually dismissed
      } else {
        state.toasts.forEach((toast) => {
          clearToastTimeout(toast.id);
          addToRemoveQueue(toast.id, 300);
        });
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? {
                ...t,
                open: false,
              }
            : t
        ),
      };
    }
    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        };
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      };

    case "CLEAR_TOASTS":
      state.toasts.forEach((toast) => {
        clearToastTimeout(toast.id);
      });
      toastTimeouts.clear();
      return {
        ...state,
        toasts: [],
      };
  }
};

const listeners: Array<(state: State) => void> = [];

let memoryState: State = { toasts: [] };

function dispatch(action: Action) {
  memoryState = reducer(memoryState, action);
  listeners.forEach((listener) => {
    listener(memoryState);
  });
}

type ToastOptions = Omit<ToasterToast, "id" | "open" | "onOpenChange" | "createdAt">;

// Toast creation functions
function toast(props: ToastOptions) {
  const id = genId();
  const duration = props.duration || TOAST_DURATION;

  const update = (props: Partial<ToasterToast>) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    });

  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id });

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      duration,
      createdAt: Date.now(),
      onOpenChange: (open) => {
        if (!open) dismiss();
      },
    },
  });

  // Auto-dismiss if duration is set
  if (duration > 0) {
    addToRemoveQueue(id, duration);
  }

  return {
    id: id,
    dismiss,
    update,
  };
}

// Convenience methods for different toast types
toast.success = (props: Omit<ToastOptions, "type">) =>
  toast({ ...props, type: "success" });

toast.error = (props: Omit<ToastOptions, "type">) =>
  toast({ ...props, type: "error" });

toast.warning = (props: Omit<ToastOptions, "type">) =>
  toast({ ...props, type: "warning" });

toast.info = (props: Omit<ToastOptions, "type">) =>
  toast({ ...props, type: "info" });

toast.loading = (props: Omit<ToastOptions, "type" | "duration">) =>
  toast({ ...props, type: "info", duration: 0 }); // Loading toasts don't auto-dismiss

toast.promise = async <T,>(
  promise: Promise<T>,
  options: {
    loading: Omit<ToastOptions, "type" | "duration">;
    success: Omit<ToastOptions, "type">;
    error: Omit<ToastOptions, "type">;
  }
) => {
  const loadingToast = toast.loading(options.loading);

  try {
    const result = await promise;
    loadingToast.update({
      ...options.success,
      type: "success",
      duration: TOAST_DURATION,
    });
    return result;
  } catch (error) {
    loadingToast.update({
      ...options.error,
      type: "error",
      duration: TOAST_DURATION,
    });
    throw error;
  }
};

function useToast() {
  const [state, setState] = React.useState<State>(memoryState);

  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, []);

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: "DISMISS_TOAST", toastId }),
    clear: () => dispatch({ type: "CLEAR_TOASTS" }),
    remove: (toastId: string) => dispatch({ type: "REMOVE_TOAST", toastId }),
  };
}

export { useToast, toast };