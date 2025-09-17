import toast from "react-hot-toast";

export const showToastPromise = (promise: Promise<any>, pendingMessage:string, succesMessage:string, errorMessage:string) => {
    return toast.promise(
        promise,
        {
            loading: pendingMessage,
            success: succesMessage,
            error: <b>{errorMessage}</b>,
        }
    );
}