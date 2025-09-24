import { useEffect } from "react";
import { setTitleHeader } from "../store";
import { useAppDispatch } from "../store/slices/hooks/hookStore";

type Options = {
  enabled?: boolean;
};

export default function useBreadcrumbTitle(title: string, opts: Options = {}) {
  const { enabled = true } = opts;
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!enabled) return;
    dispatch(setTitleHeader(title));
  }, [dispatch, title, enabled]);
}
