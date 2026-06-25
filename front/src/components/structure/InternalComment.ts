// Components to send the user comments to the backend and display them on the threads page

export type InternalComment = {
    index: string;
    name: string;
    date: string;
    comment: string;
    password: string;
    ipAddress: string;
}