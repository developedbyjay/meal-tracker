import { getErrorMessage } from "./error-message";
import { isRedirectError } from "next/dist/client/components/redirect-error";

type Options<T> = {
  actions: () => Promise<T>;
};

const executeActions = async <T>({ actions }: Options<T>): Promise<T> => {
  try {
    return await actions();
  } catch (error) {
    const message = getErrorMessage(error);
    if (isRedirectError(error)) {
      throw error;
    }
    throw new Error(message);
  }
};

export { executeActions };
