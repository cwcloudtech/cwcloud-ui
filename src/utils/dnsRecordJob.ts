import { toast, type TypeOptions } from "react-toastify";
import axiosInstance from "./axios";

// Told to the list of the records when one which was being created is ready.
export const DNS_RECORD_CREATED = "dns-record-created";

const PERIOD = 3000;
// the API keeps the state of a creation during one hour, and gives up after 15 minutes
const MAX_CHECKS = (16 * 60 * 1000) / PERIOD;

/**
 * Follows the creation of a DNS record which goes on after the answer of the API, with a
 * notification which stays whatever the page.
 */
export const followDnsRecordJob = (provider: string, job: any, counterpart: any) => {
    const text = (key: string) => counterpart(`dashboard.dnsRecordsPage.message.${key}`, { name: `${job.record}.${job.zone}` });
    const id = toast.loading(text("creating"));
    const end = (type: TypeOptions, render: string) => toast.update(id, { type, render, isLoading: false, autoClose: 5000, closeButton: true });

    const again = (remaining: number) => remaining > 0
        ? setTimeout(() => check(remaining - 1), PERIOD)
        : end("warning", text("unknownCreate"));

    const check = (remaining: number) => {
        axiosInstance.get(`/admin/dns/${provider}/create/${job.job_id}`).then(({ data }: any) => {
            if (data.state === "complete") {
                end("success", text("successCreate"));
                window.dispatchEvent(new CustomEvent(DNS_RECORD_CREATED, { detail: { provider } }));
            } else if (data.state === "error") {
                end("error", `${text("errorCreate")}: ${data.message}`);
            } else {
                again(remaining);
            }
        // the network or the API may come back, an unknown job doesn't
        }).catch((e: any) => again(e.response?.status < 500 ? 0 : remaining));
    };
    setTimeout(() => check(MAX_CHECKS), PERIOD);
};
