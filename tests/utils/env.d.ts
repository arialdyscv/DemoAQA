export { };

declare global {
    namespace NodeJS {
        interface ProcessEnv {
            BROWSER: "chrome" | "firefox" | "Opera"
            BASEURL: string,
            HEAD: "true" | "false"
        }
    }

}