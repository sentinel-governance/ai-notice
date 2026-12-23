import type { ReactElement } from "react";
import type { AiNoticeOptions } from "./index.js";
export interface AiNoticeProps extends Omit<AiNoticeOptions, "target"> {
  /** Sits where you put it instead of floating in the corner. */
  inline?: boolean;
}
export function AiNotice(props: AiNoticeProps): ReactElement | null;
