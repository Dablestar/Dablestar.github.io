import { getCommentList, uploadComment, getIpAddress, checkPassword, deleteComment } from "./FirebaseConfigure"
import { useEffect, useState } from "react"
import type { UserComment } from "./structure/UserComment"
import type { InternalComment } from "./structure/InternalComment"
import { useTranslation } from "react-i18next"

type Notification = { type: "success" | "error"; message: string };

function LoadingModal() {
    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-10 flex flex-col items-center gap-5 shadow-2xl">
                <div className="w-14 h-14 border-4 border-gray-200 border-t-gray-700 rounded-full animate-spin" />
                <p className="text-lg text-gray-600 font-light">Loading...</p>
            </div>
        </div>
    );
}

function Threads(){
    const { t } = useTranslation();
    const [comments, setComments] = useState<UserComment[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [notification, setNotification] = useState<Notification | null>(null);

    const showNotification = (type: Notification["type"], message: string) => {
        setNotification({ type, message });
        setTimeout(() => setNotification(null), 4000);
    };

    useEffect(() => {
        setIsLoading(true);
        getCommentList()
            .then(setComments)
            .catch(() => showNotification("error", "Failed to load comments. Please refresh."))
            .finally(() => setIsLoading(false));
    }, []);

    const [name, setName] = useState("");
    const [comment, setComment] = useState("");
    const [password, setPassword] = useState("");

    const createRandomIndex = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        return `${year}${month}${day}${Math.random().toString(36).substring(2, 8)}`;
    }

    const handleSubmit = async () => {
        if (!name.trim() || !comment.trim()) {
            showNotification("error", "Name and comment are required.");
            return;
        }
        setIsLoading(true);
        try {
            const ip = await getIpAddress();
            const date = new Date().toISOString().slice(0, 10);
            const index = createRandomIndex();
            await uploadComment({ index, name, date, comment, password, ipAddress: ip } as InternalComment);
            // Optimistic update — no need to refetch the whole list
            setComments(prev => [...prev, { index, name, date, comment }]);
            setName("");
            setComment("");
            setPassword("");
            showNotification("success", "Comment submitted successfully!");
        } catch {
            showNotification("error", "Failed to submit comment. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return(
        <div className="w-full">
            {isLoading && <LoadingModal />}

            {notification && (
                <div className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-xl shadow-lg text-white text-lg font-light transition-all duration-500 ${notification.type === "success" ? "bg-green-600" : "bg-red-600"}`}>
                    {notification.message}
                </div>
            )}

            <header className="w-full max-w-6xl pt-6 pb-2 lg:pt-5 text-center lg:text-left">
                <h1 className="mt-2 text-5xl md:text-6xl font-black tracking-tight text-gray-900">{t("threads_title")}</h1>
                <p className="mt-3 mx-auto lg:mx-0 text-base md:text-lg font-light text-gray-600 max-w-prose">
                    {t("threads_desc")}
                </p>
            </header>

            <div className="commentForm w-9/10 mt-5 ml-10">
                <form action="" className="mt-5 grid gap-2">
                    <div className="grid grid-cols-4 gap-2">
                        <input type="text" placeholder={t("threads_name_placeholder")} value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border-b text-2xl focus:outline-hidden col-span-1" />
                        <input type="password" placeholder={t("threads_passwords_placeholder")} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 border-b text-2xl focus:outline-hidden col-span-3" />
                        <input type="text" placeholder={t("threads_comment_placeholder")} value={comment} onChange={(e) => setComment(e.target.value)} className="w-full p-2 border-b text-2xl focus:outline-hidden col-span-4" />
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-l font-bold col-span-3 text-right">{t("threads_announcement")}</span>
                        <button className="p-2 text-xl border rounded col-span-1" type="button" onClick={handleSubmit} disabled={isLoading}>{t("threads_comment_submit")}</button>
                    </div>
                </form>
            </div>

            <div className="commentsTitle text-4xl mt-10">{t("threads_comments_title")}</div>
            <table className="w-9/10 mt-5 ml-10 border-collapse border border-gray-300">
                <thead>
                    <tr>
                        <th className="border-b p-2 text-2xl font-light">{t("threads_comments_header_name")}</th>
                        <th className="border-b p-2 text-2xl font-light">{t("threads_comments_header_date")}</th>
                        <th className="border-b p-2 text-2xl font-light">{t("threads_comments_header_comment")}</th>
                        <th className="border-b p-2 text-2xl font-light">{t("threads_comments_delete")}</th>
                    </tr>
                </thead>
                <tbody>

                    {comments.length > 0 ? (
                        comments.map((comment, index) => (
                            (comment.name !== "" && comment.date !== "" && comment.comment !== "") && (
                                <tr key={index} className="hover:bg-gray-100 text-center">
                                <td className="border-b p-2 text-xl">{comment.name}</td>
                                <td className="border-b p-2 text-xl">{comment.date}</td>
                                <td className="border-b p-2 text-xl">{comment.comment}</td>
                                <td className="border-b p-2 text-xl">
                                    <button
                                        className="p-1 text-white bg-red-600 rounded hover:bg-red-700"
                                        onClick={async () => {
                                            const password = prompt(t("threads_comments_delete_popup") || "");
                                            if(password === null) {
                                                return;
                                            }
                                            if (await checkPassword(comment, password)) {
                                                // Implement delete logic here
                                                deleteComment(comment as InternalComment);
                                                setComments(prev => prev.filter(c => c.index !== comment.index));
                                                showNotification("success", t("threads_comments_delete_success"));
                                            }
                                            else {
                                                showNotification("error", t("threads_comments_delete_error"));
                                            }
                                        }}
                                    >
                                        X
                                    </button>
                                </td>
                            </tr>
                            ) 
                        ))
                    ) : (
                        <tr>
                            <td colSpan={4} className="border-b p-2 text-xl text-center">
                                {t("threads_comments_empty")}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}
export default Threads
