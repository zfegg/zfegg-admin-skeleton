declare const GIT_BRANCH: string;
declare const GIT_HASH: string;

declare module '*.module.less' {
    const classes: { readonly [key: string]: string };
    export default classes;
}
