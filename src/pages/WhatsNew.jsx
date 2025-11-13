import { useActivityTracker } from "../hooks/useActivityTracker";

export default function WhatsNew({ currentUser }) {
    useActivityTracker(currentUser?.id);

    return (
        <div>WhatsNew</div>
    );
};
